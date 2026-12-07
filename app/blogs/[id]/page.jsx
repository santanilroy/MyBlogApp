"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { FaSquareFacebook } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import Footer from "@/Components/Footer";
import Link from "next/link";
import axios from "axios";

const page = ({ params }) => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchBlogData = async () => {
      const response = await axios.get("/api/blog", {
        params: {
          id: params.id,
        },
      });
      setData(response.data);
    };

    fetchBlogData();
  }, [params.id]);

  return data ? (
    <>
      <header className="bg-gray-100 px-5 py-5 md:px-12 lg:px-28">
        <nav className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href={"/"}>
            <Image
              src="/Group 1.png"
              alt="logo"
              width={140}
              height={100}
              className="h-auto w-28 sm:w-36"
            />
          </Link>
          <Link
            href={"/admin"}
            className="shrink-0 rounded-xl border-2 border-black px-4 py-2 text-sm font-medium text-black shadow-[-5px_5px_0px_0px_#000000] transition duration-300 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[-2px_2px_0px_0px_#000000] sm:px-5 sm:text-base"
          >
            Get Started
          </Link>
        </nav>

        <div className="mx-auto max-w-4xl pb-24 pt-12 text-center sm:pb-28 sm:pt-16 md:pb-32">
          {data.category && (
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-gray-600">
              {data.category}
            </p>
          )}
          <h1 className="mx-auto text-3xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {data.title}
          </h1>
          <div className="mt-7 flex items-center justify-center gap-3">
            <Image
              src={data.authorImg}
              alt={`${data.author} profile`}
              width={48}
              height={48}
              className="h-12 w-12 rounded-full border-2 border-white object-cover shadow-md"
            />
            <div className="text-left">
              <p className="text-sm font-semibold text-gray-900">
                {data.author}
              </p>
              <p className="text-xs text-gray-500">Article author</p>
            </div>
          </div>
        </div>
      </header>

      <main className="px-4 pb-16 sm:px-6 md:pb-20">
        <article className="mx-auto mt-18 max-w-212.5 rounded-2xl bg-white sm:mt-22">
          <div className="overflow-hidden rounded-2xl border-4 border-white shadow-xl">
            <Image
              src={data.image}
              width={1280}
              height={780}
              alt={data.title}
              priority
              className="h-auto w-full object-cover"
            />
          </div>

          <div className="mx-auto px-1 py-8 sm:px-2 sm:py-10">
            <p className="whitespace-pre-line text-base leading-8 text-gray-700 sm:text-lg sm:leading-8">
              {data.description}
            </p>
          </div>

          <div className="border-t border-gray-200 pt-7">
            <p className="mb-4 font-semibold text-gray-900">
              Share this article on social media
            </p>
            <div className="flex gap-3">
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Facebook"
                className="rounded-full border border-gray-200 p-3 text-gray-800 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <FaSquareFacebook size={30} />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(data.title)}&url=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on X"
                className="rounded-full border border-gray-200 p-3 text-gray-800 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <FaXTwitter size={30} />
              </a>
              <button
                type="button"
                onClick={() =>
                  navigator.clipboard?.writeText(window.location.href)
                }
                aria-label="Copy article link"
                className="rounded-full border border-gray-200 px-4 text-sm font-medium text-gray-800 transition hover:-translate-y-1 hover:shadow-lg"
              >
                Copy link
              </button>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  ) : (
    <div className="min-h-screen animate-pulse bg-gray-50">
      <div className="h-72 bg-gray-200" />
      <div className="mx-auto mt-15 h-64 max-w-212.5 rounded-2xl bg-gray-300 px-4" />
    </div>
  );
};

export default page;
