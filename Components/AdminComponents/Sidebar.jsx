"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { IoIosAddCircleOutline } from "react-icons/io";
import { HiOutlineMail } from "react-icons/hi";
import { GoChecklist } from "react-icons/go";

const navigation = [
  {
    href: "/admin/addProducts",
    label: "Add blog",
    icon: IoIosAddCircleOutline,
  },
  {
    href: "/admin/blogList",
    label: "Blog list",
    icon: GoChecklist,
  },
  {
    href: "/admin/subscription",
    label: "Subscriptions",
    icon: HiOutlineMail,
  },
];

const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="w-full shrink-0 border-b border-slate-200 bg-white md:sticky md:top-0 md:h-screen md:w-64 md:border-b-0 md:border-r">
      <div className="flex items-center justify-between px-4 py-3 md:block md:px-6 md:py-6">
        <Link href="/" aria-label="Bloggers home" className="inline-flex">
          <Image
            src="/Group 1.png"
            alt="Bloggers"
            width={120}
            height={50}
            className="h-auto w-24"
            priority
          />
        </Link>
        <p className="hidden pt-8 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400 md:block">
          Admin workspace
        </p>
      </div>

      <nav
        aria-label="Admin navigation"
        className="scrollbar-hide flex gap-2 overflow-x-auto px-3 pb-3 md:block md:space-y-1 md:px-3 md:pb-0"
      >
        {navigation.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors md:w-full ${
                isActive
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
              }`}
            >
              <Icon size={20} aria-hidden="true" />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
