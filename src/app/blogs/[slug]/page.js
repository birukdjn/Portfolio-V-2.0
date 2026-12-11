import { notFound } from "next/navigation";
import blogs from "../../../Data/blogsData";
import { siteConfig } from "../../../Data/siteConfig";
import BlogDetailClient from "./BlogDetailClient";

function findBlog(slugParam) {
  return blogs.find(
    (b) =>
      b.id === slugParam ||
      b.slug === slugParam ||
      b.title
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^\w-]/g, "") === slugParam
  );
}

export async function generateStaticParams() {
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = findBlog(slug);

  if (!blog) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: blog.title,
    description: blog.excerpt,
    keywords: blog.tags,
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      type: "article",
      publishedTime: blog.date,
      authors: [siteConfig.name],
      images: [
        {
          url: blog.image,
          alt: blog.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.excerpt,
      images: [blog.image],
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const blog = findBlog(slug);

  if (!blog) {
    notFound();
  }

  return <BlogDetailClient blog={blog} />;
}
