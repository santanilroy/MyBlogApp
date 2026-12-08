import React from "react";
import { MdDeleteOutline } from "react-icons/md";

const SubsTableItem = ({ email, mongoId, date, deleteEmail, isDeleting }) => {
  const emailDate = date ? new Date(date) : null;
  const formattedDate =
    emailDate && !Number.isNaN(emailDate.getTime())
      ? emailDate.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : "Unknown";

  return (
    <tr className="text-slate-700 transition-colors hover:bg-slate-50/70">
      <th
        className="px-5 py-4 font-medium text-slate-900 sm:px-6"
        scope="row"
      >
        <span className="block max-w-xs truncate">{email || "No email"}</span>
      </th>
      <td className="hidden whitespace-nowrap px-5 py-4 text-slate-500 sm:table-cell sm:px-6">
        {formattedDate}
      </td>
      <td className="px-5 py-4 text-right sm:px-6">
        <button
          type="button"
          onClick={() => deleteEmail(mongoId)}
          disabled={isDeleting}
          aria-label={`Delete ${email || "subscription"}`}
          className="inline-grid size-9 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <MdDeleteOutline size={18} />
        </button>
      </td>
    </tr>
  );
};

export default SubsTableItem;
