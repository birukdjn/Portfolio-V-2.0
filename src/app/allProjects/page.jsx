"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  GitBranch,
  GitCommit,
  ExternalLink,
  Globe,
  Star,
  Eye,
  GitFork,
  Loader2,
  Database,
  Search,
  X,
  Code2,
} from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { fetchGitHubProjects } from "../../Data/projectsData";

const PROJECT_PARTICLES = [
  { x: 80, y: 110, duration: 3.4, delay: 0.2 },
  { x: 190, y: 260, duration: 4.1, delay: 0.9 },
  { x: 310, y: 150, duration: 3.7, delay: 0.4 },
  { x: 460, y: 390, duration: 4.4, delay: 1.2 },
  { x: 610, y: 180, duration: 3.3, delay: 0.6 },
  { x: 740, y: 310, duration: 4.6, delay: 1.5 },
  { x: 880, y: 130, duration: 3.9, delay: 0.3 },
  { x: 960, y: 420, duration: 4.2, delay: 1.1 },
  { x: 140, y: 520, duration: 3.6, delay: 0.8 },
  { x: 520, y: 610, duration: 4.5, delay: 1.7 },
];

const ProjectImageCarousel = ({ images, title, language }) => {
  const [index, setIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!images || images.length <= 1) return;
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images]);

  if (!images || images.length === 0 || imgError) {
    return (
      <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950/80 to-slate-900 flex flex-col items-center justify-center border-b border-indigo-500/20 px-4 text-center">
        <Code2 className="w-8 h-8 text-indigo-400/70 mb-2" />
        <span className="text-xs font-mono text-indigo-300/80 truncate max-w-full">
          {title}
        </span>
        {language && (
          <span className="text-[10px] font-mono text-slate-400 mt-1">{language}</span>
        )}
      </div>
    );
  }

  return (
    <div className="relative h-44 w-full overflow-hidden bg-slate-900/50">
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0"
        >
          <Image
            src={images[index]}
            alt={`${title} screenshot ${index + 1}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={() => setImgError(true)}
            unoptimized
          />
        </motion.div>
      </AnimatePresence>
      {images.length > 1 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-2">
          {images.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                i === index ? "bg-white" : "bg-white/30"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLang, setSelectedLang] = useState("All");

  useEffect(() => {
    let active = true;
    const getProjects = async () => {
      const data = await fetchGitHubProjects();
      if (active) {
        setProjects(data);
        setLoading(false);
      }
    };
    getProjects();
    return () => {
      active = false;
    };
  }, []);

  const languages = useMemo(() => {
    const langs = new Set(projects.map((p) => p.language).filter(Boolean));
    return ["All", ...Array.from(langs)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return projects.filter((p) => {
      const matchesLang = selectedLang === "All" || p.language === selectedLang;
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q));
      return matchesLang && matchesSearch;
    });
  }, [projects, searchQuery, selectedLang]);

  return (
    <section
      id="projects"
      className="relative py-20 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 text-white overflow-hidden min-h-screen"
    >
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-80 h-80 bg-gradient-to-r from-indigo-600/15 to-purple-600/15 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-32 right-20 w-96 h-96 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-full blur-3xl animate-float-medium delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-gradient-to-r from-purple-600/8 to-pink-600/8 rounded-full blur-3xl animate-float-fast delay-500"></div>

        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,black,transparent)]"></div>

        <div className="absolute inset-0">
          {PROJECT_PARTICLES.map((p, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-indigo-400/20 rounded-full"
              initial={{ opacity: 0, x: p.x, y: p.y }}
              animate={{ opacity: [0, 0.5, 0], y: [p.y, p.y - 80] }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative layout-container z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-10 space-y-4"
        >
          <h1 className="text-3xl md:text-4xl font-black text-white">
            All{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-300 bg-clip-text text-transparent">
              Projects &amp; Repositories
            </span>
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto">
            A curated collection of my open-source contributions and personal systems synced with GitHub.
          </p>

          {/* Search & Language Filter */}
          {!loading && (
            <div className="max-w-xl mx-auto space-y-3 pt-2">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search repositories by name, description, or tag..."
                  className="w-full pl-10 pr-9 py-2.5 bg-slate-900/90 border border-slate-800 focus:border-indigo-500 rounded-xl text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setSelectedLang(lang)}
                    className={`px-3 py-1 rounded-full text-xs font-mono transition-all ${
                      selectedLang === lang
                        ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                        : "bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700"
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-10 h-10 text-indigo-500 animate-spin mb-4" />
            <p className="text-indigo-300 font-mono text-sm animate-pulse">
              Fetching repositories...
            </p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/40 border border-slate-800 rounded-2xl max-w-md mx-auto space-y-2 px-4 mb-16">
            <p className="text-slate-300 font-semibold text-sm">No matching repositories found</p>
            <button
              type="button"
              onClick={() => {
                setSelectedLang("All");
                setSearchQuery("");
              }}
              className="text-xs font-mono text-indigo-400 hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5 sm:gap-6 mb-16">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title + index}
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-2xl blur-xl transform scale-105 group-hover:scale-110 transition-all duration-500" />

                <div className="relative bg-slate-800/60 backdrop-blur-xl border border-indigo-500/30 rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 hover:border-indigo-400/50 h-full flex flex-col">
                  <div className="relative">
                    <ProjectImageCarousel
                      images={project.images}
                      title={project.title}
                      language={project.language}
                    />
                    <div className="absolute top-2 right-2 flex items-center space-x-1 bg-slate-900/80 px-2 py-1 rounded-full z-10 border border-slate-700">
                      <GitBranch className="w-3 h-3 text-indigo-400" />
                      <span className="text-xs text-indigo-300 font-mono">
                        {project.branch}
                      </span>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-200 transition-colors line-clamp-1 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  <div className="p-4 bg-slate-900/30 border-y border-indigo-500/20">
                    <div className="flex justify-between items-center text-xs text-gray-400">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-1">
                          <Star className="w-3 h-3 text-yellow-400" />
                          <span>{project.stars}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <GitFork className="w-3 h-3 text-blue-400" />
                          <span>{project.forks}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Eye className="w-3 h-3 text-green-400" />
                          <span>{project.watches}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Database className="w-3 h-3 text-purple-400" />
                          <span>{project.size} KB</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div
                          className={`w-2 h-2 rounded-full ${project.languageColor}`}
                        ></div>
                        <span className="font-mono">{project.language}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 flex-1">
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.tags.slice(0, 5).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-indigo-900/30 text-indigo-300 rounded-full text-xs border border-indigo-500/20 font-mono"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <div className="flex items-center space-x-1">
                        <GitCommit className="w-3 h-3 text-green-400" />
                        <span className="font-mono">Updated:</span>
                        <span>{project.lastCommit}</span>
                      </div>
                      <div
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          project.status === "stable"
                            ? "bg-green-500/20 text-green-400"
                            : project.status === "active"
                            ? "bg-blue-500/20 text-blue-400"
                            : "bg-yellow-500/20 text-yellow-400"
                        }`}
                      >
                        {project.status}
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border-t border-indigo-500/20">
                    <div className="flex space-x-3">
                      <Link
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center space-x-2 bg-slate-700/60 hover:bg-slate-600/60 text-gray-300 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 border border-indigo-500/20"
                      >
                        <GitBranch className="w-4 h-4" />
                        <span>Repository</span>
                      </Link>
                      <Link
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 shadow-lg"
                      >
                        <Globe className="w-4 h-4" />
                        <span>Live Demo</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            href="https://github.com/birukdjn"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center space-x-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 shadow-2xl overflow-hidden"
          >
            <GitBranch className="w-5 h-5 relative" />
            <span className="relative">View All on GitHub</span>
            <ExternalLink className="w-4 h-4 relative" />
          </Link>

          <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-10 mt-8 text-gray-400">
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-400">{projects.length}+</div>
              <div className="text-sm">Active Repositories</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-400">
                {projects.reduce((total, proj) => total + (proj.stars || 0), 0)}+
              </div>
              <div className="text-sm">Total Stars</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-400">
                {projects.reduce((total, proj) => total + (proj.forks || 0), 0)}+
              </div>
              <div className="text-sm">Total Forks</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
