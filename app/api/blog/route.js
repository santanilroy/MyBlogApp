// WARNING: Writing files to the public/ directory will NOT persist on Vercel serverless functions. Use cloud storage for production uploads.
import { connectDB } from "@/lib/config/db"
import BlogModel from "@/lib/models/BlogModel";

const { NextResponse } = require("next/server")
import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});


async function ensureConnected() {
  await connectDB();
}

//API Endpoint to get all Blogs
export async function GET(request) {
    try {
        await ensureConnected();
        const blogId = request.nextUrl.searchParams.get("id");
        if (blogId) {
            const blog = await BlogModel.findById(blogId);
            return NextResponse.json(blog);
        }
        const blogs = await BlogModel.find({});
        return NextResponse.json({ blogs });
    } catch (error) {
        console.error("Failed to load blogs:", error);
        return NextResponse.json(
            { success: false, msg: "Blog service is not configured" },
            { status: 503 }
        );
    }
}

// Helper to upload buffer to Cloudinary
async function uploadToCloudinary(buffer, filename) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "blog-images", public_id: filename },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      }
    );
    streamifier.createReadStream(buffer).pipe(stream);
  });
}

//API Endpoint for Uploading Blogs
export async function POST(request) {
  try {
    await ensureConnected();

    if (
      !process.env.CLOUDINARY_CLOUD_NAME ||
      !process.env.CLOUDINARY_API_KEY ||
      !process.env.CLOUDINARY_API_SECRET
    ) {
      return NextResponse.json(
        { success: false, msg: "Image storage is not configured" },
        { status: 503 }
      );
    }

    const formData = await request.formData();
    const image = formData.get("image");
    if (!image || typeof image === "string") {
      return NextResponse.json(
        { success: false, msg: "Please choose an image" },
        { status: 400 }
      );
    }

    const timestamp = Date.now();
    const imageByteData = await image.arrayBuffer();
    const buffer = Buffer.from(imageByteData);
    const filename = `${timestamp}_${image.name}`;
    let imgUrl;
    try {
      imgUrl = await uploadToCloudinary(buffer, filename);
    } catch (error) {
      console.error("Failed to upload blog image:", error);
      return NextResponse.json(
        { success: false, msg: "Image upload failed" },
        { status: 502 }
      );
    }

    const blogData = {
      title: `${formData.get("title")}`,
      description: `${formData.get("description")}`,
      category: `${formData.get("category")}`,
      author: `${formData.get("author")}`,
      image: imgUrl,
      authorImg: `${formData.get("authorImg")}`,
    };

    await BlogModel.create(blogData);
    return NextResponse.json({ success: true, msg: "Blog added" });
  } catch (error) {
    console.error("Failed to add blog:", error);
    if (error.message === "MONGODB_URI is not configured") {
      return NextResponse.json(
        { success: false, msg: "Database is not configured" },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { success: false, msg: "Unable to add blog" },
      { status: 500 }
    );
  }
}

// Creating API Endpoint to delete Blog
export async function DELETE(request) {
    try {
        await ensureConnected();
        const id = request.nextUrl.searchParams.get("id");
        const blog = await BlogModel.findById(id);
        if (blog && blog.image) {
            try {
                const urlParts = blog.image.split("/");
                const folderIndex = urlParts.findIndex((part) => part === "upload") + 1;
                const publicId = urlParts
                    .slice(folderIndex)
                    .join("/")
                    .replace(/\.[^/.]+$/, "");
                await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
            } catch (error) {
                console.error("Failed to delete image from Cloudinary:", error.message);
            }
        }
        await BlogModel.findByIdAndDelete(id);
        return NextResponse.json({ msg: "Blog deleted" });
    } catch (error) {
        console.error("Failed to delete blog:", error);
        return NextResponse.json(
            { success: false, msg: "Unable to delete blog" },
            { status: 500 }
        );
    }
}

