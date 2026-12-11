"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  GitBranch,
  GitCommit,
  Calendar,
  Clock,
  ArrowRight,
  ExternalLink,
  BookOpen,
  Eye,
  X,
  Share2,
  Check,
  Sparkles,
} from "lucide-react";
import blogs from "../Data/blogsData";
import MarkdownRenderer from "../Components/MarkdownRenderer";
import SectionHeader from "../Components/SectionHeader";

const latestBlogs = [...blogs]
  .sort((a, b) => new Date(b.date) - new Date(a.date))
  .slice(0, 6);

export default function Blogs() {
  const [activeArticle, setActiveArticle] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveArticle(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeArticle]);

  const handleShare = (blog) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <section
      id="blogs"
      className="section-shell bg-gradient-to-br from-slate-950 via-indigo-950/80 to-slate-950 text-white"
    >
      {/* Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-indigo-600/15 to-purple-600/15 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-32 right-20 w-72 h-72 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-full blur-3xl animate-float-medium delay-1000"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,black,transparent)]"></div>
      </div>

      <div className="relative layout-container z-10">
        <SectionHeader
          eyebrow="Technical Writing & Active Exploration"
          icon={BookOpen}
          title="Engineering"
          highlight="Articles & Reading Notes"
          subtitle="Exploring Kong Gateway 3.16 / 3.9.5, Envoy 1.40.2 & NGINX 1.30.9 load balancers, Apache Kafka 4.4.0, and PostgreSQL 19.0 alongside .NET 11 / 10 LTS, Spring Boot 4.2.0, and Go 1.27.5."
        />

        {/* Currently Reading & Exploring Radar */}
        <div className="mb-8 sm:mb-10 flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center space-x-1.5 text-xs font-mono text-emerald-300 bg-emerald-950/60 border border-emerald-500/30 px-3 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Currently Reading &amp; Exploring:</span>
          </span>
          {[
            { label: "Kong Gateway 3.16 / 3.9.5", q: "Kong" },
            { label: "Envoy 1.40.2 / NGINX 1.30.9", q: "Load" },
            { label: "Apache Kafka 4.4.0", q: "Kafka" },
            { label: "PostgreSQL 19.0", q: "PostgreSQL 19" },
          ].map((topic) => (
            <Link
              key={topic.label}
              href={`/blogs?q=${encodeURIComponent(topic.q)}`}
              className="text-xs font-mono text-indigo-300 hover:text-white bg-slate-900/80 hover:bg-indigo-600/20 border border-slate-800 hover:border-indigo-500/40 px-3 py-1.5 rounded-full transition-colors"
            >
              {topic.label}
            </Link>
          ))}
        </div>

        {/* Blogs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-10 sm:mb-12">
          {latestBlogs.map((blog, index) => (
            <motion.article
              key={blog.title}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative cursor-pointer"
              onClick={() => setActiveArticle(blog)}
            >
              {/* Background Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-2xl blur-xl transform scale-105 group-hover:scale-110 transition-all duration-300" />

              {/* Blog Card */}
              <div className="relative bg-slate-900/90 backdrop-blur-xl border border-indigo-500/30 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-250 hover:border-indigo-400/50 h-full flex flex-col">
                {/* Blog Header with Unsplash Image */}
                <div className="relative h-44 bg-slate-950 overflow-hidden">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                  {/* Branch Label */}
                  <div className="absolute top-3 left-3 flex items-center space-x-1 bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-indigo-500/30">
                    <GitBranch className="w-3 h-3 text-indigo-400" />
                    <span className="text-[11px] font-mono text-indigo-300">
                      {blog.branch}
                    </span>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    {blog.exploring && (
                      <span className="bg-emerald-600/90 text-white px-2 py-1 rounded-full text-[10px] font-mono font-semibold backdrop-blur-md border border-emerald-400/30">
                        Exploring
                      </span>
                    )}
                    <span className="bg-indigo-600/90 text-white px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md border border-indigo-400/30">
                      {blog.category}
                    </span>
                  </div>
                </div>

                {/* Blog Content */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col">
                  {/* Git Stats */}
                  <div className="flex justify-between items-center mb-3 text-xs text-gray-400">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        <GitCommit className="w-3 h-3 text-emerald-400" />
                        <span className="font-mono">{blog.commits} commits</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="w-3 h-3 text-indigo-400" />
                        <span className="font-mono">{blog.views} views</span>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white mb-2 line-clamp-2 group-hover:text-indigo-300 transition-colors leading-snug">
                    {blog.title}
                  </h3>

                  <p className="text-slate-300 text-xs sm:text-sm mb-4 line-clamp-3 flex-1 leading-relaxed">
                    {blog.excerpt}
                  </p>

                  {/* Read Time & Date */}
                  <div className="flex justify-between items-center mb-3 text-[11px] text-slate-400 font-mono">
                    <div className="flex items-center space-x-1.5">
                      <Calendar className="w-3 h-3 text-indigo-400" />
                      <time>{blog.date}</time>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <Clock className="w-3 h-3 text-indigo-400" />
                      <span>{blog.readTime} min read</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {blog.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-indigo-950/60 text-indigo-300 rounded-md text-[10px] border border-indigo-500/20 font-mono"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Read Article Trigger */}
                  <div className="inline-flex items-center justify-between text-indigo-400 group-hover:text-indigo-300 font-semibold text-xs transition-colors mt-auto pt-3 border-t border-slate-800">
                    <span className="flex items-center space-x-1.5">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Read Full Article</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Link
            href="/blogs"
            className="inline-flex items-center space-x-2 bg-slate-900 border border-indigo-500/30 hover:border-indigo-500 text-slate-200 hover:text-white px-6 py-3 rounded-xl font-mono text-xs sm:text-sm transition-all shadow-lg"
          >
            <GitBranch className="w-4 h-4 text-indigo-400" />
            <span>Explore All Engineering Articles</span>
            <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Full Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            onClick={() => setActiveArticle(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-slate-900 border border-indigo-500/30 rounded-2xl max-w-3xl 2xl:max-w-4xl w-full shadow-2xl overflow-hidden max-h-[92dvh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Cover Header */}
              <div className="relative h-56 sm:h-72 bg-slate-950 shrink-0">
                <Image
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  fill
                  className="object-cover w-full h-full"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />

                {/* Close Button */}
                <button
                  onClick={() => setActiveArticle(null)}
                  className="absolute top-4 right-4 p-2 bg-slate-900/80 hover:bg-slate-800 text-white rounded-full transition-colors border border-slate-700 z-10"
                  aria-label="Close Article"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Cover Details */}
                <div className="absolute bottom-4 left-4 right-4 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 bg-indigo-600 text-white text-xs font-bold rounded-md">
                      {activeArticle.category}
                    </span>
                    <span className="text-xs font-mono text-slate-300 flex items-center space-x-1 bg-slate-800/80 px-2.5 py-1 rounded-md">
                      <Clock className="w-3 h-3 text-indigo-400" />
                      <span>{activeArticle.readTime} min read</span>
                    </span>
                    <span className="text-xs font-mono text-slate-300 flex items-center space-x-1 bg-slate-800/80 px-2.5 py-1 rounded-md">
                      <Calendar className="w-3 h-3 text-indigo-400" />
                      <span>{activeArticle.date}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Modal Article Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
                {/* Author Info */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-950 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-sm">
                      BD
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">Biruk Dejene</div>
                      <div className="text-xs text-slate-400 font-mono">Tech Lead @ Arifpay</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Link
                      href={`/blogs/${activeArticle.slug}`}
                      className="px-3 py-2 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 rounded-lg transition-colors text-xs font-mono"
                    >
                      Open Permalink
                    </Link>
                    <button
                      onClick={() => handleShare(activeArticle)}
                      className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg transition-colors flex items-center space-x-1.5 text-xs"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
                      <span>{copied ? "Link Copied!" : "Share"}</span>
                    </button>
                  </div>
                </div>

                {/* Article Text */}
                <MarkdownRenderer content={activeArticle.content} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
