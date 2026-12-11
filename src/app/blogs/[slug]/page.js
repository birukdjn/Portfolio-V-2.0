import { notFound } from "next/navigation";
import blogs from "../../../Data/blogsData";
import { siteConfig } from "../../../Data/siteConfig";
import BlogDetailClient from "./BlogDetailClient";

const sortedBlogs = [...blogs].sort((a, b) => new Date(b.date) - new Date(a.date));

function findBlogIndex(slugParam) {
  return sortedBlogs.findIndex(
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
  return sortedBlogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const idx = findBlogIndex(slug);
  const blog = idx >= 0 ? sortedBlogs[idx] : null;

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
  const idx = findBlogIndex(slug);

  if (idx < 0) {
    notFound();
  }

  const blog = sortedBlogs[idx];
  const prevBlog = idx > 0 ? { slug: sortedBlogs[idx - 1].slug, title: sortedBlogs[idx - 1].title } : null;
  const nextBlog =
    idx < sortedBlogs.length - 1
      ? { slug: sortedBlogs[idx + 1].slug, title: sortedBlogs[idx + 1].title }
      : null;

  return <BlogDetailClient blog={blog} prevBlog={prevBlog} nextBlog={nextBlog} />;
}
