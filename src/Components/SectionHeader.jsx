"use client";

import { motion } from "framer-motion";

export default function SectionHeader({
  eyebrow,
  icon: Icon,
  title,
  highlight,
  subtitle,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, margin: "-60px" }}
      className="text-center mb-10 sm:mb-14 lg:mb-16 space-y-3"
    >
      {eyebrow && (
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-[11px] sm:text-xs font-mono tracking-wide shadow-sm">
          {Icon && <Icon className="w-3.5 h-3.5 text-indigo-400 shrink-0" />}
          <span>{eyebrow}</span>
        </div>
      )}

      <h2 className="text-2xl xs:text-3xl sm:text-4xl 2xl:text-5xl font-black tracking-tight text-white">
        {title}{" "}
        {highlight && (
          <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-indigo-200 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>

      {subtitle && (
        <p className="text-sm sm:text-base 2xl:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed px-2">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
