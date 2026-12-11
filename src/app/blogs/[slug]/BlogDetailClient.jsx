"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Calendar, Clock, ArrowLeft, ArrowRight, Share2, Check } from "lucide-react";
import MarkdownRenderer from "../../../Components/MarkdownRenderer";

export default function BlogDetailClient({ blog, prevBlog, nextBlog }) {
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleShare = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <main className="relative py-24 sm:py-28 bg-slate-950 text-white min-h-screen overflow-hidden">
      {/* Reading Progress Bar */}
      <div className="fixed top-[64px] xs:top-[68px] sm:top-[72px] left-0 right-0 h-0.5 bg-slate-900 z-40">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-400 transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-indigo-600/15 to-purple-600/15 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-32 right-20 w-72 h-72 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-full blur-3xl animate-float-medium delay-1000"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,black,transparent)]"></div>
      </div>

      <div className="relative max-w-4xl 2xl:max-w-5xl mx-auto px-3.5 xs:px-4 sm:px-6 lg:px-8 z-10 space-y-8">
        {/* Back Link */}
        <Link
          href="/blogs"
          className="inline-flex items-center space-x-2 text-xs font-mono text-indigo-400 hover:text-indigo-300 bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Articles</span>
        </Link>

        {/* Header Metadata */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-md">
              {blog.category}
            </span>
            <span className="text-xs font-mono text-slate-300 flex items-center space-x-1 bg-slate-900 px-3 py-1 rounded-md border border-slate-800">
              <Clock className="w-3.5 h-3.5 text-indigo-400" />
              <span>{blog.readTime} min read</span>
            </span>
            <span className="text-xs font-mono text-slate-300 flex items-center space-x-1 bg-slate-900 px-3 py-1 rounded-md border border-slate-800">
              <Calendar className="w-3.5 h-3.5 text-indigo-400" />
              <span>{blog.date}</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">
            {blog.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-light">
            {blog.excerpt}
          </p>

          {/* Author info & share */}
          <div className="flex items-center justify-between py-4 border-y border-slate-800">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-indigo-950 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-sm">
                BD
              </div>
              <div>
                <div className="text-sm font-bold text-white">Biruk Dejene</div>
                <div className="text-xs text-slate-400 font-mono">
                  Tech Lead @ Arifpay
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg transition-colors border border-slate-800 flex items-center space-x-1.5 text-xs"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Share2 className="w-4 h-4" />
              )}
              <span>{copied ? "Link Copied!" : "Share Article"}</span>
            </button>
          </div>
        </div>

        {/* Cover Image */}
        <div className="relative h-64 sm:h-96 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            className="object-cover w-full h-full"
            priority
            unoptimized
          />
        </div>

        {/* Tags */}
        {blog.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {blog.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-indigo-950/60 text-indigo-300 rounded-md text-xs border border-indigo-500/20 font-mono"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Article Markdown Content */}
        <article className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-xl">
          <MarkdownRenderer content={blog.content} />
        </article>

        {/* Previous / Next Article Navigation */}
        {(prevBlog || nextBlog) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {prevBlog ? (
              <Link
                href={`/blogs/${prevBlog.slug}`}
                className="group bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 rounded-xl p-4 transition-all space-y-1"
              >
                <div className="text-[11px] font-mono text-slate-400 flex items-center space-x-1">
                  <ArrowLeft className="w-3 h-3 text-indigo-400 group-hover:-translate-x-0.5 transition-transform" />
                  <span>Previous Article</span>
                </div>
                <div className="text-sm font-bold text-white group-hover:text-indigo-300 line-clamp-1">
                  {prevBlog.title}
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextBlog && (
              <Link
                href={`/blogs/${nextBlog.slug}`}
                className="group bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 rounded-xl p-4 transition-all space-y-1 sm:text-right"
              >
                <div className="text-[11px] font-mono text-slate-400 flex items-center sm:justify-end space-x-1">
                  <span>Next Article</span>
                  <ArrowRight className="w-3 h-3 text-indigo-400 group-hover:translate-x-0.5 transition-transform" />
                </div>
                <div className="text-sm font-bold text-white group-hover:text-indigo-300 line-clamp-1">
                  {nextBlog.title}
                </div>
              </Link>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
