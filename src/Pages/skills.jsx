"use client";

import { motion } from "framer-motion";
import skills, { currentlyExploring } from "../Data/skillsData";
import { Cpu, ShieldCheck, Database, Cloud, Code2, CheckCircle2, Sparkles } from "lucide-react";
import SectionHeader from "../Components/SectionHeader";

export default function Skills() {
  const getCategoryIcon = (category) => {
    switch (category) {
      case "Backend & Architecture":
        return <ShieldCheck className="w-5 h-5 text-indigo-400" />;
      case "Frontend & Web Apps":
        return <Code2 className="w-5 h-5 text-indigo-400" />;
      case "Databases & Caching":
        return <Database className="w-5 h-5 text-indigo-400" />;
      case "Cloud, DevOps & Security":
        return <Cloud className="w-5 h-5 text-indigo-400" />;
      default:
        return <Cpu className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <section id="skills" className="section-shell bg-slate-950 text-white">
      {/* Ambient Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-float-slow" />
      </div>

      <div className="layout-container relative z-10">
        <SectionHeader
          eyebrow="Core Engineering Stack"
          icon={Cpu}
          title="Technical"
          highlight="Proficiency"
          subtitle="Core engineering stack centered on Spring Boot, .NET, Go, and Node.js backends with PostgreSQL/MySQL, React/Next.js frontends, and Docker."
        />

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 3xl:grid-cols-4 gap-5 sm:gap-8">
          {Object.entries(skills).map(([category, items], categoryIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: categoryIdx * 0.08 }}
              viewport={{ once: true, margin: "-40px" }}
              className="glass-card hover:border-indigo-500/45 rounded-2xl p-5 sm:p-6 lg:p-7 space-y-5"
            >
              {/* Category Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800/90">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-indigo-950 border border-indigo-500/30 rounded-lg">
                    {getCategoryIcon(category)}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white">{category}</h3>
                </div>
                <span className="text-[11px] font-mono text-slate-400">
                  {items.length} skills
                </span>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {items.map((skill, idx) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                      <span className="font-medium text-slate-200 flex items-center space-x-1.5 min-w-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="truncate">{skill.name}</span>
                      </span>
                      <div className="flex items-center space-x-2 shrink-0">
                        <span className="text-[11px] font-mono tabular-nums text-slate-400">
                          {skill.level}%
                        </span>
                        <span className="watch-hide text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950/90 text-indigo-300 border border-indigo-500/20">
                          {skill.experience}
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-slate-800/90 rounded-full h-1.5 overflow-hidden">
                      <motion.div
                        className="bg-gradient-to-r from-indigo-500 via-purple-400 to-indigo-400 h-full rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.8, delay: 0.1 + idx * 0.04, ease: "easeOut" }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Currently Exploring / Continuous Learning */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-10 sm:mt-12 glass-card border-indigo-500/20 rounded-2xl p-6 text-center space-y-4"
        >
          <div className="flex items-center justify-center space-x-2 text-indigo-400 font-semibold text-sm">
            <Sparkles className="w-4 h-4" />
            <span>Currently Exploring &amp; Scaling</span>
          </div>

          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {currentlyExploring.map((tech) => (
              <div
                key={tech.name}
                className="flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800 hover:border-indigo-500/35 transition-colors text-xs sm:text-sm font-mono text-slate-300"
              >
                <span>{tech.icon}</span>
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
