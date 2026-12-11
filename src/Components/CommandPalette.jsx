"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Terminal,
  User,
  Cpu,
  FolderGit2,
  Briefcase,
  BookOpen,
  Mail,
  Award,
  Layers,
  Download,
  Copy,
  Check,
  X,
  CornerDownLeft,
} from "lucide-react";
import { siteConfig } from "../Data/siteConfig";

export default function CommandPalette({ open, onClose }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const actions = useMemo(
    () => [
      { id: "home", label: "Go to Home", hint: "main", section: "Navigation", icon: Terminal, href: "/" },
      { id: "about", label: "About & Engineering Philosophy", hint: "#about", section: "Navigation", icon: User, href: "/#about" },
      { id: "skills", label: "Technical Proficiency", hint: "#skills", section: "Navigation", icon: Cpu, href: "/#skills" },
      { id: "projects", label: "Featured Projects", hint: "#projects", section: "Navigation", icon: FolderGit2, href: "/#projects" },
      { id: "architecture", label: "Architecture & Engineering Playbook", hint: "#architecture", section: "Navigation", icon: Terminal, href: "/#architecture" },
      { id: "experience", label: "Work Experience", hint: "#experience", section: "Navigation", icon: Briefcase, href: "/#experience" },
      { id: "blogs", label: "Engineering Articles & Insights", hint: "#blogs", section: "Navigation", icon: BookOpen, href: "/#blogs" },
      { id: "contact", label: "Contact & Direct Email", hint: "#contact", section: "Navigation", icon: Mail, href: "/#contact" },
      { id: "allProjects", label: "All GitHub Repositories", hint: "/allProjects", section: "Pages", icon: Layers, href: "/allProjects" },
      { id: "allBlogs", label: "All Blog Articles", hint: "/blogs", section: "Pages", icon: BookOpen, href: "/blogs" },
      { id: "certifications", label: "Verified Certifications", hint: "/certifications", section: "Pages", icon: Award, href: "/certifications" },
      { id: "view-cv", label: "View CV / Resume Online", hint: "/cv", section: "Pages", icon: Download, href: "/cv" },
      {
        id: "json-profile",
        label: "Open Developer JSON Profile (/api/profile)",
        hint: "API",
        section: "Actions",
        icon: Terminal,
        action: () => {
          window.open("/api/profile", "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "copy-email",
        label: `Copy Email (${siteConfig.email})`,
        hint: "clipboard",
        section: "Actions",
        icon: copiedEmail ? Check : Copy,
        action: () => {
          navigator?.clipboard?.writeText(siteConfig.email);
          setCopiedEmail(true);
          setTimeout(() => setCopiedEmail(false), 2000);
        },
      },
      {
        id: "resume",
        label: "Download Resume / CV (PDF)",
        hint: "Biruk Dejene CV .pdf",
        section: "Actions",
        icon: Download,
        action: () => {
          const a = document.createElement("a");
          a.href = siteConfig.resumePath;
          a.download = siteConfig.resumeDownloadName;
          a.click();
          onClose();
        },
      },
    ],
    [copiedEmail, onClose]
  );

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const execute = (item) => {
    if (!item) return;
    if (item.action) {
      item.action();
      return;
    }
    if (item.href) {
      router.push(item.href);
      onClose();
    }
  };

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        const item = filtered[activeIndex];
        if (item.action) {
          item.action();
        } else if (item.href) {
          router.push(item.href);
          onClose();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, filtered, activeIndex, onClose, router]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.15 }}
            className="w-full max-w-xl bg-slate-900 border border-indigo-500/40 rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
          >
            {/* Search Input */}
            <div className="flex items-center px-4 py-3.5 border-b border-slate-800 gap-3">
              <Search className="w-4 h-4 text-indigo-400 shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Type a command, section, or page..."
                className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none font-mono"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 text-slate-400 hover:text-white rounded-md hover:bg-slate-800"
                aria-label="Close command palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs font-mono text-slate-500">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => execute(item)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-colors ${
                        isActive
                          ? "bg-indigo-600/20 border border-indigo-500/40 text-white"
                          : "border border-transparent text-slate-300 hover:bg-slate-800/60"
                      }`}
                    >
                      <div className="flex items-center space-x-3 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? "text-indigo-400" : "text-slate-400"
                          }`}
                        />
                        <span className="text-sm font-medium truncate">{item.label}</span>
                      </div>
                      <div className="flex items-center space-x-2 shrink-0 ml-2">
                        <span className="text-[11px] font-mono text-slate-400 bg-slate-950/70 px-2 py-0.5 rounded border border-slate-800">
                          {item.hint}
                        </span>
                        {isActive && <CornerDownLeft className="w-3.5 h-3.5 text-indigo-400" />}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2.5 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span>↑↓ navigate · ↵ select</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
