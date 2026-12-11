"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  GitBranch,
  GitCommit,
  GitPullRequest,
  Terminal,
  ExternalLink,
  Heart,
  Code,
  User,
  BookOpen,
  Moon,
  Calendar,
} from "lucide-react";
import { stats, socialLinks, quickLinks } from "../Data/footerData";
import { siteConfig } from "../Data/siteConfig";

const FOOTER_PARTICLES = [
  { x: 110, y: 120, duration: 3.4, delay: 0.2 },
  { x: 260, y: 240, duration: 4.1, delay: 0.7 },
  { x: 420, y: 90, duration: 3.8, delay: 1.1 },
  { x: 580, y: 300, duration: 4.5, delay: 0.4 },
  { x: 730, y: 150, duration: 3.2, delay: 1.5 },
  { x: 890, y: 220, duration: 4.3, delay: 0.9 },
  { x: 1020, y: 180, duration: 3.7, delay: 1.8 },
  { x: 350, y: 340, duration: 4.0, delay: 0.6 },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="relative bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 text-white overflow-hidden border-t border-indigo-500/20">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 left-1/4 w-64 h-64 bg-gradient-to-r from-indigo-600/10 to-purple-600/10 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute -bottom-32 right-1/3 w-72 h-72 bg-gradient-to-r from-blue-600/8 to-indigo-600/8 rounded-full blur-3xl animate-float-medium delay-1000"></div>

        {/* Git-inspired Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black,transparent)]"></div>

        {/* Deterministic Animated Code Particles */}
        <div className="absolute inset-0">
          {FOOTER_PARTICLES.map((p, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-indigo-400/15 rounded-full"
              initial={{
                opacity: 0,
                x: p.x,
                y: p.y,
              }}
              animate={{
                opacity: [0, 0.3, 0],
                y: [p.y, p.y - 40],
              }}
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
        {/* Main Footer Content */}
        <div className="py-12">
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-black text-white mb-3">
              {"Let's"}{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-purple-300 bg-clip-text text-transparent">
                Collaborate
              </span>
            </h2>
            <p className="text-gray-300 max-w-md mx-auto text-sm">
              {"Ready to bring your next architecture or product to life? Let's connect and build resilient software together."}
            </p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 min-[210px]:grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 mb-10 sm:mb-12"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -2 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-xl blur-lg transform scale-105 group-hover:scale-110 transition-all duration-300" />

                <div className="relative bg-slate-800/40 backdrop-blur-xl border border-indigo-500/20 rounded-xl p-4 text-center hover:border-indigo-400/50 transition-all duration-250">
                  <div className="flex items-center justify-center space-x-1 mb-2">
                    <GitCommit className="w-3 h-3 text-green-400" />
                    <span className="text-xs text-indigo-300 font-mono">{stat.branch}</span>
                  </div>
                  <div className="text-2xl font-bold text-indigo-400 mb-1">{stat.value}</div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Links Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 2xl:gap-12 mb-10 sm:mb-12">
            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="text-lg font-bold text-white flex items-center space-x-2 mb-4">
                <GitPullRequest className="w-5 h-5 text-indigo-400" />
                <span>Quick Links</span>
              </h3>
              <ul className="grid grid-cols-1 min-[210px]:grid-cols-2 gap-x-4 gap-y-2">
                {quickLinks.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <Link
                      href={link.href}
                      className="group flex items-center justify-between py-2 text-gray-300 hover:text-white transition-colors duration-200"
                    >
                      <span className="flex items-center space-x-2">
                        <GitBranch className="w-3 h-3 text-indigo-400" />
                        <span>{link.name}</span>
                      </span>
                      <span className="text-xs text-indigo-300 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                        {link.branch}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="bg-slate-800/40 backdrop-blur-xl border border-indigo-500/20 rounded-xl p-4 hover:border-indigo-400/50 transition-all duration-250">
                <ul className="grid grid-cols-1 min-[210px]:grid-cols-2 gap-3">
                  <li className="flex items-center space-x-2 text-xs">
                    <Code className="w-4 h-4 text-green-400 shrink-0" />
                    <span className="text-gray-300 font-mono">08:30 - 17:00</span>
                  </li>
                  <li className="flex items-center space-x-2 text-xs">
                    <User className="w-4 h-4 text-blue-400 shrink-0" />
                    <span className="text-gray-300 font-mono">17:00 - 20:00</span>
                  </li>
                  <li className="flex items-center space-x-2 text-xs">
                    <BookOpen className="w-4 h-4 text-purple-400 shrink-0" />
                    <span className="text-gray-300 font-mono">20:00 - 00:00</span>
                  </li>
                  <li className="flex items-center space-x-2 text-xs">
                    <Moon className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span className="text-gray-300 font-mono">00:00 - 06:00</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="text-lg font-bold text-white flex items-center space-x-2 mb-4">
                <Terminal className="w-5 h-5 text-indigo-400" />
                <span>Connect With Me</span>
              </h3>
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={social.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.03, y: -2 }}
                    className="group relative"
                  >
                    <div className="bg-slate-800/40 backdrop-blur-xl border border-indigo-500/20 rounded-lg p-3 hover:border-indigo-400/50 transition-all duration-250">
                      <div className="flex items-center space-x-2">
                        <social.icon className="w-5 h-5 text-indigo-400 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-white truncate">{social.name}</div>
                          <div className="text-xs text-gray-400 truncate">{social.username}</div>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-indigo-400 transition-colors shrink-0" />
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Current Status */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="text-lg font-bold text-white flex items-center space-x-2 mb-4">
                <Code className="w-5 h-5 text-indigo-400" />
                <span>Current Status</span>
              </h3>
              <div className="bg-slate-800/40 backdrop-blur-xl border border-indigo-500/20 rounded-xl p-4 hover:border-indigo-400/50 transition-all duration-250">
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Role</span>
                    <span className="text-indigo-300 font-mono text-xs">{siteConfig.role}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Company</span>
                    <span className="text-emerald-400 font-mono text-xs">Arifpay Financial Tech</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Availability</span>
                    <span className="flex items-center space-x-1.5 text-green-400">
                      <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                      <span className="font-mono text-xs">Open to opportunities</span>
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Core Stack</span>
                    <span className="text-purple-300 font-mono text-xs">Spring Boot · .NET · Go · Node</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Data &amp; Infra</span>
                    <span className="text-emerald-400 font-mono text-xs">Postgres · MySQL · Docker</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Location</span>
                    <span className="text-gray-300 font-mono text-xs">{siteConfig.location}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Timezone</span>
                    <span className="text-gray-300 font-mono text-xs">{siteConfig.timezone}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Fun Fact</span>
                    <span className="text-gray-300 font-mono text-xs">Love Piano</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-indigo-500/20 py-6"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <Calendar className="w-4 h-4" />
              <span>© {currentYear} {siteConfig.name}. All rights reserved.</span>
            </div>
            <div className="flex items-center space-x-4 text-gray-400 text-sm">
              <div className="flex items-center space-x-1">
                <Code className="w-4 h-4" />
                <span>Built with</span>
              </div>
              <div className="flex items-center space-x-1 text-indigo-400">
                <Heart className="w-4 h-4 fill-current" />
                <span>by Birukdjn</span>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <GitCommit className="w-4 h-4" />
              <span className="font-mono">v2.1.0</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
