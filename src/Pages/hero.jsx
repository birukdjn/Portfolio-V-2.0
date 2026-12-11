"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Code,
  Download,
  ArrowRight,
  Globe,
  Terminal,
  ShieldCheck,
  CalendarCheck,
  Sparkles,
  CheckCircle2,
  Eye,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../Components/BrandIcons";
import { siteConfig } from "../Data/siteConfig";

export default function HeroSection() {
  const primaryTech = [
    { name: "Spring Boot / .NET / Go / Node", color: "border-emerald-500/30 text-emerald-400 bg-emerald-950/40" },
    { name: "React 19 / Next.js 16", color: "border-indigo-500/30 text-indigo-400 bg-indigo-950/40" },
    { name: "PostgreSQL & MySQL", color: "border-blue-500/30 text-blue-400 bg-blue-950/40" },
    { name: "Docker & Microservices", color: "border-purple-500/30 text-purple-400 bg-purple-950/40" },
  ];

  const proofPoints = [
    { label: "Current Role", value: "Tech Lead @ Arifpay" },
    { label: "Reliability", value: "99.9%+ Uptime APIs" },
    { label: "Remote Overlap", value: "Full EU · 4–5h US East" },
    { label: "Engagement", value: "Full-Time / B2B Remote" },
  ];

  return (
    <section
      id="home"
      className="relative w-full min-h-[calc(100dvh-5rem)] bg-slate-950 text-white flex items-center justify-center overflow-hidden py-10 sm:py-16 lg:py-20 2xl:py-28"
    >
      {/* Enhanced Ambient Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-5 w-48 sm:w-80 h-48 sm:h-80 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-16 right-5 w-56 sm:w-96 h-56 sm:h-96 bg-gradient-to-r from-blue-600/15 to-indigo-600/15 rounded-full blur-3xl animate-float-medium delay-1000"></div>

        {/* Subtle Engineering Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.05)_1px,transparent_1px)] bg-[size:32px_32px] sm:bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)] animate-grid-flow"></div>
      </div>

      <div className="layout-container flex flex-col-reverse lg:flex-row items-center justify-between gap-8 sm:gap-12 lg:gap-14 2xl:gap-20 z-10">
        {/* Text Content */}
        <motion.div
          className="w-full lg:w-[56%] space-y-5 sm:space-y-6 text-center lg:text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* Availability & Role Status Bar */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-emerald-400 text-xs font-mono shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <span>Available for Global Remote Roles</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-indigo-950/70 border border-indigo-500/30 text-indigo-200 text-xs font-mono"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>{siteConfig.role} @ Arifpay · UTC+3</span>
            </motion.div>
          </div>

          {/* Main Heading & Subheadline */}
          <div className="space-y-3">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-xl font-medium text-slate-400 flex items-center justify-center lg:justify-start space-x-2"
            >
              <span>Hi, I&apos;m</span>
              <span className="font-bold text-white tracking-wide">{siteConfig.name}</span>
            </motion.div>

            <motion.h1
              className="text-xl min-[241px]:text-3xl xs:text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl font-black tracking-tight leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-indigo-200 bg-clip-text text-transparent">
                Tech Lead &amp; Senior Engineer
              </span>
            </motion.h1>

            <motion.p
              className="text-sm xs:text-base sm:text-xl 2xl:text-2xl text-slate-300 leading-relaxed font-light max-w-2xl 2xl:max-w-3xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Architecting <span className="font-semibold text-indigo-400">fault-tolerant payment gateways</span>, high-throughput backend microservices (Spring Boot, .NET, Go, Node.js), and modern React/Next.js platforms for international engineering teams.
            </motion.p>
          </div>

          {/* Tech Stack Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-2 justify-center lg:justify-start pt-1"
          >
            {primaryTech.map((tech) => (
              <span
                key={tech.name}
                className={`px-3 py-1 rounded-md border text-xs font-mono font-medium ${tech.color}`}
              >
                {tech.name}
              </span>
            ))}
          </motion.div>

          {/* Professional Impact Context */}
          <motion.p
            className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-2xl mx-auto lg:mx-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
          >
            Promoted from <strong className="text-slate-200 font-semibold">.NET Developer</strong> to{" "}
            <strong className="text-slate-200 font-semibold">Senior Software Engineer</strong> and{" "}
            <strong className="text-slate-200 font-semibold">Tech Lead</strong> at{" "}
            <strong className="text-slate-200 font-semibold">{siteConfig.company}</strong> — built for async-first global collaboration, rigorous code quality, and zero-downtime delivery.
          </motion.p>

          {/* Responsive CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center lg:justify-start pt-1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <a
              href="#contact"
              className="group w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-600/25 text-sm cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform text-emerald-400" />
              <span>Book Interview / Hire Me</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>

            <Link
              href="#projects"
              className="group w-full sm:w-auto inline-flex items-center justify-center px-5 py-3.5 bg-slate-900 border border-slate-700 hover:border-indigo-500 hover:bg-slate-800 text-slate-200 font-bold rounded-xl transition-all text-sm"
            >
              <Code className="w-4 h-4 mr-2 text-indigo-400 group-hover:rotate-12 transition-transform" />
              <span>Case Studies</span>
            </Link>

            <div className="w-full sm:w-auto inline-flex items-stretch rounded-xl overflow-hidden border border-slate-700 hover:border-indigo-500 bg-slate-900 transition-all">
              <Link
                href="/cv"
                className="group flex-1 sm:flex-initial inline-flex items-center justify-center space-x-2 px-4 py-3.5 hover:bg-slate-800 text-slate-200 font-bold text-sm transition-colors"
              >
                <Eye className="w-4 h-4 text-indigo-400" />
                <span>View CV</span>
              </Link>
              <a
                href={siteConfig.resumePath}
                download={siteConfig.resumeDownloadName}
                className="inline-flex items-center justify-center px-3.5 py-3.5 border-l border-slate-700 hover:bg-slate-800 text-indigo-300 hover:text-white transition-colors"
                aria-label="Download CV PDF"
                title="Download CV PDF"
              >
                <Download className="w-4 h-4" />
              </a>
            </div>

            <div className="flex items-center space-x-2 pt-2 sm:pt-0">
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-3 bg-slate-900 border border-slate-800 hover:border-indigo-500/50 hover:text-indigo-400 rounded-xl text-slate-400 transition-all"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-3 bg-slate-900 border border-slate-800 hover:border-indigo-500/50 hover:text-indigo-400 rounded-xl text-slate-400 transition-all"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Recruiter Quick-Scan Proof Strip */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2"
          >
            {proofPoints.map((item) => (
              <div
                key={item.label}
                className="bg-slate-900/70 border border-slate-800/90 rounded-xl px-3 py-2.5 text-left"
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 flex items-center space-x-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>{item.label}</span>
                </div>
                <div className="text-xs font-semibold text-slate-100 mt-0.5 truncate">
                  {item.value}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Visual Profile Container */}
        <motion.div
          className="w-full lg:w-[44%] relative flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative w-28 h-28 min-[241px]:w-52 min-[241px]:h-52 xs:w-60 xs:h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 2xl:w-[440px] 2xl:h-[440px] 3xl:w-[500px] 3xl:h-[500px] max-w-[76vw] max-h-[76vw]">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/30 to-purple-600/30 rounded-full blur-2xl animate-pulse-slow"></div>

            {/* Orbiting Rings */}
            <motion.div
              className="absolute inset-0 border-2 border-indigo-500/30 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-3 sm:inset-4 border-t-2 border-b-2 border-purple-500/40 rounded-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            />

            {/* Profile Image */}
            <div className="relative z-10 flex items-center justify-center w-full h-full p-2">
              <Image
                src="/biruk.webp"
                alt="Biruk Dejene - Tech Lead & Senior Software Engineer"
                width={500}
                height={500}
                className="rounded-full object-cover w-full h-full border-4 border-slate-800/80 shadow-2xl"
                priority
                sizes="(max-width: 640px) 240px, (max-width: 1024px) 320px, (max-width: 1536px) 384px, 500px"
              />
            </div>

            {/* Architecture Floating Badge */}
            <div className="watch-hide absolute bottom-0 left-0 sm:bottom-2 sm:left-2 z-20 bg-slate-900/90 backdrop-blur-md border border-indigo-500/30 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl shadow-lg flex items-center space-x-1.5 sm:space-x-2 text-[10px] sm:text-xs font-mono text-indigo-300">
              <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
              <span>OWASP &amp; PCI-Aligned</span>
            </div>

            {/* Microservices Floating Badge */}
            <div className="watch-hide absolute top-0 right-0 sm:top-2 sm:right-2 z-20 bg-slate-900/90 backdrop-blur-md border border-purple-500/30 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl shadow-lg flex items-center space-x-1.5 sm:space-x-2 text-[10px] sm:text-xs font-mono text-purple-300">
              <Terminal className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-400 shrink-0" />
              <span>Distributed Systems</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.a
        href="#about"
        className="absolute hidden md:flex bottom-6 left-1/2 transform -translate-x-1/2 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-center cursor-pointer group"
        >
          <div className="w-6 h-10 border-2 border-indigo-500/50 rounded-full mx-auto flex justify-center group-hover:border-indigo-400 transition-colors">
            <motion.div
              animate={{ y: [4, 18, 4] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-2 bg-indigo-400 rounded-full mt-1"
            />
          </div>
          <div className="text-xs text-slate-400 font-mono mt-2 group-hover:text-white transition-colors">
            Scroll Down
          </div>
        </motion.div>
      </motion.a>
    </section>
  );
}
