import React from "react";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa6";
import Link from "next/link";

const Blogs = ({ image, description, category, title, id }) => {
  return (
    <article className="group min-w-0">
      <Link
        href={`/blogs/${id}`}
        className="block overflow-hidden rounded-2xl bg-gray-100"
        aria-label={`Read ${title}`}
      >
        <Image
          src={image}
          alt={title}
          width={640}
          height={400}
          className="aspect-[16/10] h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="pt-5">
        {category && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">
            {category}
          </p>
        )}
        <Link href={`/blogs/${id}`}>
          <h2 className="text-xl font-semibold leading-snug text-gray-950 transition-colors group-hover:text-gray-600">
            {title}
          </h2>
        </Link>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-600">
          {description}
        </p>
        <Link
          href={`/blogs/${id}`}
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gray-900 transition-colors hover:text-gray-600"
        >
          <span>Read more</span>
          <FaArrowRight
            size={12}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
};

export default Blogs;
