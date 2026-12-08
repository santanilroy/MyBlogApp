"use client";

import axios from "axios";
import React, { useRef, useState } from "react";
import { LuHardDriveUpload } from "react-icons/lu";
import { toast } from "react-toastify";

const initialData = {
  title: "",
  description: "",
  category: "Technology",
  author: "Alex",
  authorImg: "/alex.jpg",
};

const fieldClassName =
  "mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-slate-200";

const AddBlogPage = () => {
  const [image, setImage] = useState(null);
  const [data, setData] = useState(initialData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const imageInputRef = useRef(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setData((currentData) => ({ ...currentData, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    if (!image) {
      toast.error("Please choose an image");
      return;
    }

    setIsSubmitting(true);
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("description", data.description);
    formData.append("category", data.category);
    formData.append("author", data.author);
    formData.append("authorImg", data.authorImg);
    formData.append("image", image);

    try {
      const response = await axios.post("/api/blog", formData);
      if (response.data.success) {
        toast.success(response.data.msg || "Blog added");
        setImage(null);
        setData(initialData);
        if (imageInputRef.current) imageInputRef.current.value = "";
      } else {
        toast.error(response.data.msg || "Unable to add blog");
      }
    } catch (error) {
      toast.error(error.response?.data?.msg || "Unable to add blog");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="px-4 py-6 sm:px-8 sm:py-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-slate-900">Add a blog</h2>
          <p className="mt-1 text-sm text-slate-500">
            Share a new article with your readers.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
        >
          <div>
            <label
              htmlFor="image"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Thumbnail
            </label>
            <label
              htmlFor="image"
              className="flex min-h-24 cursor-pointer items-center gap-4 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-4 transition hover:border-slate-400 hover:bg-slate-100"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-white text-slate-600 shadow-sm">
                <LuHardDriveUpload size={21} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-slate-800">
                  {image ? image.name : "Choose an image"}
                </span>
                <span className="mt-1 block text-xs text-slate-500">
                  {image ? "Click to choose a different file" : "PNG, JPG or WebP"}
                </span>
              </span>
            </label>
            <input
              ref={imageInputRef}
              id="image"
              type="file"
              accept="image/*"
              onChange={(event) => setImage(event.target.files?.[0] || null)}
              className="sr-only"
              required={!image}
            />
          </div>

          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-slate-700"
            >
              Title
            </label>
            <input
              id="title"
              type="text"
              name="title"
              value={data.title}
              onChange={handleChange}
              placeholder="Enter your blog title"
              className={fieldClassName}
              required
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-slate-700"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={data.description}
              onChange={handleChange}
              placeholder="Write your article content"
              rows={8}
              className={`${fieldClassName} resize-y`}
              required
            />
          </div>

          <div className="max-w-sm">
            <label
              htmlFor="category"
              className="block text-sm font-medium text-slate-700"
            >
              Category
            </label>
            <select
              id="category"
              name="category"
              value={data.category}
              onChange={handleChange}
              className={fieldClassName}
            >
              <option value="Technology">Technology</option>
              <option value="Science">Science</option>
              <option value="Sports">Sports</option>
            </select>
          </div>

          <div className="flex justify-end border-t border-slate-100 pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Publishing..." : "Publish blog"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default AddBlogPage;
