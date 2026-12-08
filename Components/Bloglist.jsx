import React, { useEffect, useState } from "react";
import Blogs from "./Blogs";
import axios from "axios";

const Bloglist = () => {
  const [menu, setMenu] = useState("All");
  const [blogs, setBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const fetchblogs = async () => {
    try {
      const response = await axios.get("/api/blog");
      setBlogs(response.data.blogs || []);
      setHasError(false);
    } catch {
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchblogs();
  }, []);

  const filteredBlogs =
    menu === "All" ? blogs : blogs.filter((item) => item.category === menu);

  return (
    <section className="mx-auto mb-20 max-w-6xl px-5 sm:px-8">
      <div
        className="mb-8 flex flex-wrap items-center justify-center gap-2"
        aria-label="Filter blog posts"
      >
        {["All", "Technology", "Science", "Sports"].map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setMenu(category)}
            aria-pressed={menu === category}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              menu === category
                ? "bg-black text-white"
                : "border border-gray-200 text-gray-600 hover:border-gray-400 hover:text-black"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="animate-pulse">
              <div className="aspect-[16/10] rounded-2xl bg-gray-100" />
              <div className="mt-5 h-3 w-20 rounded bg-gray-100" />
              <div className="mt-3 h-5 w-full rounded bg-gray-100" />
              <div className="mt-2 h-5 w-2/3 rounded bg-gray-100" />
            </div>
          ))}
        </div>
      ) : hasError ? (
        <p className="py-16 text-center text-sm text-gray-500">
          We could not load the posts. Please try again later.
        </p>
      ) : filteredBlogs.length === 0 ? (
        <p className="py-16 text-center text-sm text-gray-500">
          No posts found in this category.
        </p>
      ) : (
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBlogs.map((item) => (
            <Blogs
              key={item._id}
              id={item._id}
              image={item.image}
              category={item.category}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default Bloglist;
