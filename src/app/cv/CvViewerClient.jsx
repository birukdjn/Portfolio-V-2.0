"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  ExternalLink,
  FileText,
  Globe,
  Printer,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  Eye,
} from "lucide-react";
import { siteConfig } from "../../Data/siteConfig";
import experiences from "../../Data/experienceData";
import certificatesData from "../../Data/certificatesData";
import { manualProjects } from "../../Data/manualProjects";

export default function CvViewerClient() {
  const [viewMode, setViewMode] = useState("pdf");

  const skillGroups = [
    {
      label: "Backend",
      items: "C#, .NET, ASP.NET Core, Java, Spring Boot, Go, Node.js, REST APIs",
    },
    {
      label: "Frontend",
      items: "TypeScript, JavaScript, React, Next.js, Tailwind CSS",
    },
    {
      label: "Data",
      items: "PostgreSQL, MySQL, SQL Server, Redis, Entity Framework Core, Hibernate/JPA",
    },
    {
      label: "Architecture & Security",
      items: "Microservices, Clean Architecture, JWT, OAuth 2.0, RBAC, rate limiting, API key encryption",
    },
    {
      label: "Delivery & Operations",
      items: "Docker, Linux, Git, GitLab CI/CD, GitHub Actions, Grafana, automated testing, code reviews",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white py-10 sm:py-16">
      <div className="layout-container space-y-6">
        {/* Top Action Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-card rounded-2xl p-4 sm:p-5">
          <div className="flex items-center space-x-3 min-w-0">
            <Link
              href="/"
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors shrink-0"
              aria-label="Back to portfolio"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div className="min-w-0">
              <div className="flex items-center space-x-2">
                <FileText className="w-4 h-4 text-indigo-400 shrink-0" />
                <h1 className="text-base sm:text-lg font-bold text-white truncate">
                  {siteConfig.name} — Curriculum Vitae
                </h1>
              </div>
              <p className="text-xs font-mono text-slate-400 truncate">
                {siteConfig.role} · Backend &amp; Platform Engineering · {siteConfig.timezone}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Mode Switcher */}
            <div className="inline-flex rounded-xl bg-slate-950 border border-slate-800 p-1">
              <button
                type="button"
                onClick={() => setViewMode("pdf")}
                className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                  viewMode === "pdf"
                    ? "bg-indigo-600 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>PDF View</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("web")}
                className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                  viewMode === "web"
                    ? "bg-indigo-600 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Web CV</span>
              </button>
            </div>

            {viewMode === "web" && (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-indigo-400" />
                <span>Print</span>
              </button>
            )}

            <a
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-200 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden xs:inline">Open Raw PDF</span>
            </a>

            <a
              href={siteConfig.resumePath}
              download={siteConfig.resumeDownloadName}
              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors shadow-md"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* Viewer Body */}
        {viewMode === "pdf" ? (
          <div className="space-y-3">
            {/* Helper note for mobile/watch browsers that don't embed PDFs natively */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-indigo-950/40 border border-indigo-500/25 text-xs text-slate-300">
              <span>
                Viewing <span className="font-mono text-indigo-300">Biruk Dejene CV .pdf</span>. On mobile browsers that restrict inline PDFs, switch to{" "}
                <button
                  type="button"
                  onClick={() => setViewMode("web")}
                  className="text-indigo-400 underline hover:text-indigo-300 font-semibold cursor-pointer"
                >
                  Web CV
                </button>{" "}
                or tap <span className="font-semibold">Open Raw PDF</span>.
              </span>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden border border-indigo-500/25 bg-slate-900">
              <iframe
                src={`${siteConfig.resumePath}#view=FitH`}
                title="Biruk Dejene CV PDF Viewer"
                className="w-full h-[75vh] min-h-[480px] sm:h-[82vh] bg-slate-950"
              />
            </div>
          </div>
        ) : (
          <article className="glass-card rounded-2xl p-5 sm:p-8 lg:p-10 space-y-8 max-w-4xl mx-auto">
            {/* Web CV Header */}
            <header className="text-center border-b border-slate-800 pb-6 space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                {siteConfig.name}
              </h2>
              <p className="text-sm sm:text-base font-semibold text-indigo-300">
                {siteConfig.role} | Backend &amp; Platform Engineering
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-mono text-slate-400 pt-1">
                <span className="inline-flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{siteConfig.location} ({siteConfig.timezone})</span>
                </span>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center space-x-1 hover:text-indigo-300"
                >
                  <Mail className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{siteConfig.email}</span>
                </a>
                <span className="inline-flex items-center space-x-1 text-emerald-400">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Open to global remote &amp; B2B</span>
                </span>
              </div>
            </header>

            {/* Summary */}
            <section className="space-y-2">
              <h3 className="text-sm font-mono uppercase tracking-wider text-indigo-300 border-b border-slate-800 pb-1.5">
                Professional Summary
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Hands-on Tech Lead who designs backend systems and leads delivery across payment APIs, merchant dashboards, and back-office services. Progressed from .NET Developer to Senior Software Engineer and Tech Lead at Arifpay Financial Technologies. Works across C#/.NET, Java/Spring Boot, Go, Node.js, and React/Next.js, backed by PostgreSQL, MySQL, and Docker.
              </p>
            </section>

            {/* Experience */}
            <section className="space-y-4">
              <h3 className="text-sm font-mono uppercase tracking-wider text-indigo-300 border-b border-slate-800 pb-1.5">
                Professional Experience
              </h3>
              <div className="space-y-5">
                {experiences
                  .filter((e) => !e.title.startsWith("BSc"))
                  .map((exp) => (
                    <div key={exp.title + exp.company} className="space-y-1.5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <div>
                          <span className="font-bold text-white text-sm sm:text-base">
                            {exp.title}
                          </span>
                          <span className="text-slate-400 text-xs sm:text-sm">
                            {" "}· {exp.company} ({exp.location})
                          </span>
                        </div>
                        <span className="text-xs font-mono text-indigo-300">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {exp.description}
                      </p>
                      {exp.commits && (
                        <ul className="grid sm:grid-cols-2 gap-1.5 pt-1 text-xs text-slate-400">
                          {exp.commits.map((item) => (
                            <li key={item} className="flex items-start space-x-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
              </div>
            </section>

            {/* Technical Skills */}
            <section className="space-y-3">
              <h3 className="text-sm font-mono uppercase tracking-wider text-indigo-300 border-b border-slate-800 pb-1.5">
                Technical Skills
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
                {skillGroups.map((group) => (
                  <li key={group.label}>
                    <strong className="text-white">{group.label}:</strong> {group.items}
                  </li>
                ))}
              </ul>
            </section>

            {/* Selected Projects */}
            <section className="space-y-3">
              <h3 className="text-sm font-mono uppercase tracking-wider text-indigo-300 border-b border-slate-800 pb-1.5">
                Selected Projects
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {manualProjects.slice(0, 4).map((proj) => (
                  <div
                    key={proj.title}
                    className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1"
                  >
                    <div className="text-sm font-bold text-white">{proj.title}</div>
                    <p className="text-xs text-slate-400 leading-relaxed">{proj.impact}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Education & Certifications */}
            <div className="grid sm:grid-cols-2 gap-6">
              <section className="space-y-2">
                <h3 className="text-sm font-mono uppercase tracking-wider text-indigo-300 border-b border-slate-800 pb-1.5">
                  Education
                </h3>
                <div className="text-sm font-bold text-white">
                  {siteConfig.graduation.degree} ({siteConfig.graduation.honors})
                </div>
                <div className="text-xs text-slate-400">
                  {siteConfig.graduation.institution} · {siteConfig.graduation.date} · CGPA{" "}
                  {siteConfig.graduation.cgpa}
                </div>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-mono uppercase tracking-wider text-indigo-300 border-b border-slate-800 pb-1.5">
                  Certifications
                </h3>
                <ul className="space-y-1 text-xs text-slate-300">
                  {certificatesData.map((cert) => (
                    <li key={cert.id}>
                      • {cert.title} ({cert.issuer})
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
