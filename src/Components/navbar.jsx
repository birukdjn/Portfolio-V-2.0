"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, Menu, FileText, Download, Award, Search } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "../Data/siteConfig";

const NavLink = ({ href, children, mobile = false, onClick, activeSection, pathname }) => {
  const id = href === "/" ? "home" : href.replace("/#", "");
  const isRouteMatch = href.startsWith("/") && !href.startsWith("/#") && pathname === href;
  const isSectionMatch = pathname === "/" && activeSection === id;
  const isActive = isRouteMatch || isSectionMatch;

  if (mobile) {
    return (
      <Link
        href={href}
        onClick={onClick}
        className={`block py-3 px-6 text-lg hover:text-white transition-colors duration-200 ${
          isActive ? "text-white bg-indigo-600" : "text-gray-300"
        }`}
      >
        {children}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={`py-2 border-b-2 transition-colors duration-200 ${
        isActive
          ? "border-indigo-500 text-white"
          : "border-transparent text-slate-300 hover:text-white hover:border-indigo-500"
      }`}
    >
      {children}
    </Link>
  );
};

export default function Navbar({ onOpenCommandPalette }) {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState(null);
  const [time, setTime] = useState("");
  const pathname = usePathname();

  const open = openForPath === pathname;
  const setOpen = (next) => {
    setOpenForPath(next ? pathname : null);
  };

  // Real-time clock in UTC+3 (Addis Ababa)
  useEffect(() => {
    const updateTime = () => {
      const options = {
        timeZone: "Africa/Addis_Ababa",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      };
      setTime(new Date().toLocaleTimeString("en-US", options));
    };

    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
      const sections = [
        "home",
        "about",
        "skills",
        "projects",
        "architecture",
        "experience",
        "blogs",
        "contact",
      ];
      let current = "home";

      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            current = id;
          }
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (event) => {
      if (!event.target.closest("nav")) {
        setOpenForPath(null);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [open]);

  return (
    <nav
      className={`w-full fixed top-0 left-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-slate-950/90 backdrop-blur-xl border-slate-800 shadow-2xl shadow-black/40"
          : "bg-slate-900/80 backdrop-blur-md border-slate-800/60 shadow-lg"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-indigo-600 focus:text-white focus:rounded-md focus:font-mono focus:text-xs"
      >
        Skip to main content
      </a>
      <div className="layout-container py-3 sm:py-3.5 flex justify-between items-center gap-2">
        {/* Logo and Main Nav */}
        <div className="flex items-center space-x-4 xl:space-x-6 min-w-0">
          <Link href="/" className="flex items-center space-x-2 xs:space-x-3 text-white hover:opacity-90 transition-opacity shrink-0">
            <Image
              src="/logo.png"
              alt="Birukdjn Logo"
              width={44}
              height={44}
              className="h-7 w-7 min-[241px]:h-9 min-[241px]:w-9 xs:h-10 xs:w-10 sm:h-11 sm:w-11 rounded-lg shrink-0"
              quality={100}
              priority
            />
            <div className="flex flex-col min-w-0">
              <span className="font-bold text-sm min-[241px]:text-lg xs:text-xl bg-gradient-to-r from-indigo-400 to-purple-300 bg-clip-text text-transparent leading-none">
                Birukdjn
              </span>
              {time && (
                <span className="hidden xs:flex text-[10px] font-mono text-indigo-300 items-center space-x-1 mt-1 truncate">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse shrink-0"></span>
                  <span>Addis Ababa ({time} EAT)</span>
                </span>
              )}
            </div>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex space-x-4 xl:space-x-6 font-medium text-sm 2xl:text-[15px]">
            <li><NavLink href="/" activeSection={activeSection} pathname={pathname}>Home</NavLink></li>
            <li><NavLink href="/#about" activeSection={activeSection} pathname={pathname}>About</NavLink></li>
            <li><NavLink href="/#skills" activeSection={activeSection} pathname={pathname}>Skills</NavLink></li>
            <li><NavLink href="/#projects" activeSection={activeSection} pathname={pathname}>Projects</NavLink></li>
            <li><NavLink href="/#architecture" activeSection={activeSection} pathname={pathname}>Architecture</NavLink></li>
            <li><NavLink href="/#experience" activeSection={activeSection} pathname={pathname}>Experience</NavLink></li>
            <li><NavLink href="/#blogs" activeSection={activeSection} pathname={pathname}>Blogs</NavLink></li>
            <li><NavLink href="/#contact" activeSection={activeSection} pathname={pathname}>Contact</NavLink></li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-1.5 xs:space-x-2 shrink-0">
          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="watch-hide flex items-center space-x-1.5 sm:space-x-2 bg-slate-950/80 hover:bg-slate-800 border border-slate-700 hover:border-indigo-500/50 text-slate-300 hover:text-white px-2 sm:px-2.5 py-1.5 rounded-md transition-colors text-xs font-mono"
              aria-label="Open command palette"
              title="Quick navigation (Ctrl/Cmd + K)"
            >
              <Search className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden xl:inline">Search</span>
              <kbd className="hidden sm:inline px-1.5 py-0.5 text-[10px] bg-slate-800 border border-slate-700 rounded text-slate-400">
                ⌘K
              </kbd>
            </button>
          )}

          <Link
            href="/certifications"
            className="hidden md:flex items-center space-x-2 border border-slate-700 hover:border-indigo-500/60 hover:bg-slate-800 text-slate-200 hover:text-white px-2.5 lg:px-3 py-1.5 rounded-md transition-colors duration-200"
          >
            <Award className="h-4 w-4 text-indigo-400" />
            <span className="text-sm font-medium">Certifications</span>
          </Link>

          <div className="flex items-stretch rounded-md overflow-hidden shadow-sm">
            <Link
              href="/cv"
              className="flex items-center space-x-1.5 xs:space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white px-2.5 xs:px-3 py-1.5 transition-colors duration-200"
              aria-label="View CV online"
              title="View CV in browser"
            >
              <FileText className="h-4 w-4" />
              <span className="hidden xs:inline text-xs sm:text-sm font-medium">CV</span>
            </Link>
            <a
              href={siteConfig.resumePath}
              download={siteConfig.resumeDownloadName}
              className="hidden sm:flex items-center px-2 bg-indigo-700 hover:bg-indigo-500 text-white border-l border-indigo-500/50 transition-colors duration-200"
              aria-label="Download CV PDF"
              title="Download CV PDF"
            >
              <Download className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile & Tablet Toggle */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="lg:hidden text-gray-400 focus:outline-none hover:text-white p-1.5 xs:p-2 rounded-lg hover:bg-gray-800 transition-colors"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5 xs:h-6 xs:w-6" /> : <Menu className="h-5 w-5 xs:h-6 xs:w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Dropdown */}
      {open && (
        <div className="lg:hidden bg-slate-900 border-t border-slate-800 shadow-xl max-h-[calc(100dvh-4rem)] overflow-y-auto">
          <ul className="flex flex-col py-2">
            <li><NavLink href="/" mobile activeSection={activeSection} pathname={pathname} onClick={() => setOpen(false)}>Home</NavLink></li>
            <li><NavLink href="/#about" mobile activeSection={activeSection} pathname={pathname} onClick={() => setOpen(false)}>About</NavLink></li>
            <li><NavLink href="/#skills" mobile activeSection={activeSection} pathname={pathname} onClick={() => setOpen(false)}>Skills</NavLink></li>
            <li><NavLink href="/#projects" mobile activeSection={activeSection} pathname={pathname} onClick={() => setOpen(false)}>Projects</NavLink></li>
            <li><NavLink href="/#architecture" mobile activeSection={activeSection} pathname={pathname} onClick={() => setOpen(false)}>Architecture</NavLink></li>
            <li><NavLink href="/#experience" mobile activeSection={activeSection} pathname={pathname} onClick={() => setOpen(false)}>Experience</NavLink></li>
            <li><NavLink href="/#blogs" mobile activeSection={activeSection} pathname={pathname} onClick={() => setOpen(false)}>Blogs</NavLink></li>
            <li><NavLink href="/#contact" mobile activeSection={activeSection} pathname={pathname} onClick={() => setOpen(false)}>Contact</NavLink></li>
            <li><NavLink href="/certifications" mobile activeSection={activeSection} pathname={pathname} onClick={() => setOpen(false)}>Certifications</NavLink></li>
            <li><NavLink href="/cv" mobile activeSection={activeSection} pathname={pathname} onClick={() => setOpen(false)}>View CV</NavLink></li>
          </ul>
        </div>
      )}
    </nav>
  );
}
