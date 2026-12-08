"use client";

import SubsTableItem from "@/Components/AdminComponents/SubsTableItem";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const page = () => {
  const [emails, setEmails] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchEmails = async () => {
    try {
      const response = await axios.get("/api/email");
      setEmails(response.data.emails || []);
    } catch (error) {
      toast.error(error.response?.data?.msg || "Unable to load subscriptions");
    } finally {
      setIsLoading(false);
    }
  };

  const deleteEmail = async (mongoId) => {
    if (deletingId) return;

    setDeletingId(mongoId);
    try {
      const response = await axios.delete("/api/email", {
        params: { id: mongoId },
      });
      if (!response.data.success) throw new Error(response.data.msg);
      toast.success(response.data.msg);
      await fetchEmails();
    } catch (error) {
      toast.error(error.response?.data?.msg || "Unable to delete subscription");
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    fetchEmails();
  }, []);

  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-8 sm:py-10">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            Audience
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-slate-950">
            Subscriptions
          </h1>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          {emails.length} {emails.length === 1 ? "email" : "emails"}
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="overflow-x-auto scrollbar-hide">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-medium uppercase tracking-wide text-slate-500">
              <tr>
                <th scope="col" className="px-5 py-3.5 sm:px-6">
                  Email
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
                  <td colSpan={3} className="px-6 py-12 text-center text-sm text-slate-500">
                    Loading subscriptions...
                  </td>
                </tr>
              ) : emails.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center text-sm text-slate-500">
                    No email subscriptions yet.
                  </td>
                </tr>
              ) : (
                emails.map((item) => (
                  <SubsTableItem
                    key={item._id}
                    mongoId={item._id}
                    email={item.email}
                    date={item.date}
                    isDeleting={deletingId === item._id}
                    deleteEmail={deleteEmail}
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
