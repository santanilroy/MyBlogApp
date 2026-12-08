import Image from "next/image";
import React from "react";
import { MdDeleteOutline } from "react-icons/md";

const BlogTableItem = ({
  authorImg,
  title,
  author,
  date,
  deleteBlogs,
  mongoId,
  isDeleting,
}) => {
  const blogDate = date ? new Date(date) : null;
  const formattedDate =
    blogDate && !Number.isNaN(blogDate.getTime())
      ? blogDate.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : "Unknown";
  const authorName = author || "Unknown author";
  const initials = authorName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <tr className="text-slate-700 transition-colors hover:bg-slate-50/70">
      <th
        scope="row"
        className="px-5 py-4 font-medium text-slate-900 sm:px-6"
      >
        <div className="flex items-center gap-3 whitespace-nowrap">
          {authorImg ? (
            <Image
              src={authorImg}
              alt=""
              width={36}
              height={36}
              className="size-9 rounded-full object-cover"
            />
          ) : (
            <span className="grid size-9 place-items-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600">
              {initials}
            </span>
          )}
          <span>{authorName}</span>
        </div>
      </th>
      <td className="max-w-xs px-5 py-4 sm:px-6">
        <p className="truncate font-medium text-slate-900">{title || "Untitled"}</p>
      </td>
      <td className="hidden whitespace-nowrap px-5 py-4 text-slate-500 sm:table-cell sm:px-6">
        {formattedDate}
      </td>
      <td className="px-5 py-4 text-right sm:px-6">
        <button
          type="button"
          onClick={() => deleteBlogs(mongoId)}
          disabled={isDeleting}
          aria-label={`Delete ${title || "blog"}`}
          className="inline-grid size-9 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <MdDeleteOutline size={18} />
        </button>
      </td>
    </tr>
  );
};

export default BlogTableItem;
