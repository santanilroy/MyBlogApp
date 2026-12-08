"use client";

import BlogTableItem from "@/Components/AdminComponents/BlogTableItem";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const page = () => {
  const [blogs, setBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchBlogs = async () => {
    try {
      const response = await axios.get("/api/blog");
      setBlogs(response.data.blogs || []);
    } catch (error) {
      toast.error(error.response?.data?.msg || "Unable to load blogs");
    } finally {
      setIsLoading(false);
    }
  };

  const deleteBlogs = async (mongoId) => {
    if (deletingId) return;

    setDeletingId(mongoId);
    try {
      const response = await axios.delete("/api/blog", {
        params: { id: mongoId },
      });
      toast.success(response.data.msg);
      await fetchBlogs();
    } catch (error) {
      toast.error(error.response?.data?.msg || "Unable to delete blog");
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-8 sm:py-10">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            Content
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-slate-950">All blogs</h1>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          {blogs.length} {blogs.length === 1 ? "post" : "posts"}
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="overflow-x-auto scrollbar-hide">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-medium uppercase tracking-wide text-slate-500">
              <tr>
                <th scope="col" className="px-5 py-3.5 sm:px-6">
                  Author
                </th>
                <th scope="col" className="px-5 py-3.5 sm:px-6">
                  Blog title
                </th>
                <th scope="col" className="hidden px-5 py-3.5 sm:table-cell sm:px-6">
                  Date
                </th>
                <th scope="col" className="w-16 px-5 py-3.5 text-right sm:px-6">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-sm text-slate-500">
                    Loading blogs...
                  </td>
                </tr>
              ) : blogs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-sm text-slate-500">
                    No blogs have been added yet.
                  </td>
                </tr>
              ) : (
                blogs.map((item) => (
                  <BlogTableItem
                    key={item._id}
                    mongoId={item._id}
                    title={item.title}
                    author={item.author}
                    authorImg={item.authorImg}
                    date={item.Date || item.date}
                    isDeleting={deletingId === item._id}
                    deleteBlogs={deleteBlogs}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default page;
