"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Network,
  ShieldCheck,
  Server,
  Database,
  ArrowRight,
  GitBranch,
  Layers,
  CheckCircle2,
  Terminal,
  Container,
} from "lucide-react";

const PLAYBOOK_TABS = [
  {
    id: "payments",
    label: "Payment Gateway Flow",
    branch: "arch/payment-engine",
    icon: ShieldCheck,
    summary:
      "Idempotent, fault-tolerant payment processing pipeline designed for zero double-charges, deterministic state transitions, and reliable merchant webhook delivery.",
    nodes: [
      {
        step: "01 · Ingress & Auth",
        title: "API Gateway + Idempotency",
        detail: "JWT/HMAC verification, sliding-window rate limits, and Redis idempotency keys.",
      },
      {
        step: "02 · Core Engine",
        title: ".NET / Spring Boot Processor",
        detail: "State machine validation, distributed Redlock concurrency guard, and provider routing.",
      },
      {
        step: "03 · Persistence",
        title: "PostgreSQL / MySQL Ledger",
        detail: "ACID transactional outbox pattern with indexed audit trails and zero lost events.",
      },
      {
        step: "04 · Async Dispatch",
        title: "Go Worker & Webhooks",
        detail: "Signed merchant callbacks with exponential backoff, dead-letter queue, and replay.",
      },
    ],
    tradeoffs: [
      "Transactional Outbox guarantees eventual consistency without fragile 2PC distributed locks.",
      "Redis idempotency keys isolate network retries from duplicate ledger writes.",
      "Read replicas + composite indexes keep settlement queries sub-50ms under peak load.",
    ],
  },
  {
    id: "polyglot",
    label: "Polyglot Backend Stack",
    branch: "arch/service-boundaries",
    icon: Server,
    summary:
      "Pragmatic runtime selection across Spring Boot, .NET 10, Go, and Node.js—matching each service boundary to its throughput, ecosystem, and team velocity profile.",
    nodes: [
      {
        step: "Spring Boot (Java)",
        title: "Enterprise Domain Services",
        detail: "Complex business workflows, strict typing, JPA/Hibernate, and mature enterprise integrations.",
      },
      {
        step: ".NET 10 (C#)",
        title: "High-Throughput Financial APIs",
        detail: "Low-allocation Minimal APIs, EF Core query tuning, and strong memory/type safety.",
      },
      {
        step: "Go (Golang)",
        title: "Concurrency & Workers",
        detail: "Lightweight webhook dispatchers, edge proxies, and high-concurrency background consumers.",
      },
      {
        step: "Node.js + Next.js",
        title: "BFF & SSR Web Platforms",
        detail: "Server-rendered React 19 dashboards, edge middleware, and unified frontend-to-API DX.",
      },
    ],
    tradeoffs: [
      "Shared OpenAPI / JSON contracts keep polyglot services decoupled and easy to onboard.",
      "PostgreSQL & MySQL serve as reliable relational cores, fronted by Redis hot-key caching.",
      "Docker multi-stage builds standardize local dev, CI verification, and production parity.",
    ],
  },
  {
    id: "leadership",
    label: "Tech Lead Playbook",
    branch: "main/engineering-ops",
    icon: Layers,
    summary:
      "How I lead engineering squads across timezones: clear written architecture decisions, automated quality gates, and calm incident ownership.",
    nodes: [
      {
        step: "01 · Alignment",
        title: "RFCs & ADRs First",
        detail: "Written architecture proposals before heavy coding so remote teams stay aligned async.",
      },
      {
        step: "02 · Code Quality",
        title: "Fast, Rigorous PR Reviews",
        detail: "Automated lint/test gates plus constructive reviews focused on correctness and maintainability.",
      },
      {
        step: "03 · Security",
        title: "OWASP & Zero-Trust Defaults",
        detail: "RBAC enforcement, strict CSP/security headers, secret rotation, and input validation.",
      },
      {
        step: "04 · Delivery",
        title: "CI/CD & Observability",
        detail: "Containerized pipelines, health probes, structured logs, and zero-downtime rollouts.",
      },
    ],
    tradeoffs: [
      "Async-first written specs save hours of timezone-blocking meetings for distributed teams.",
      "Automated CI checks catch regressions early so code reviews focus on architecture.",
      "Clear runbooks and health endpoints keep on-call escalations predictable and low-stress.",
    ],
  },
  {
    id: "data",
    label: "Database & Caching Scale",
    branch: "arch/data-layer",
    icon: Database,
    summary:
      "High-throughput relational persistence and sub-10ms caching built on PostgreSQL, MySQL, and Redis—designed for ledger integrity, zero lock contention, and predictable latency.",
    nodes: [
      {
        step: "01 · Schema Design",
        title: "Normalized Core + Partitioning",
        detail: "Strict relational integrity for financial balances with time-partitioned audit and log tables.",
      },
      {
        step: "02 · Query Tuning",
        title: "Composite Indexes & EXPLAIN",
        detail: "Covering indexes, keyset pagination, and zero N+1 ORM queries across EF Core & Hibernate.",
      },
      {
        step: "03 · Hot-Path Cache",
        title: "Redis Cache-Aside & Locks",
        detail: "Sub-10ms session, rate-limit, and config lookups with TTL jitter and distributed Redlock guards.",
      },
      {
        step: "04 · Resilience",
        title: "Read Replicas & Safe DDL",
        detail: "Backward-compatible expand/contract migrations and read/write traffic splitting under load.",
      },
    ],
    tradeoffs: [
      "Keyset (cursor) pagination eliminates expensive OFFSET scans on multi-million-row transaction tables.",
      "Expand/contract schema migrations enable zero-downtime blue-green backend deployments.",
      "TTL jitter prevents thundering-herd cache stampedes when high-traffic keys expire.",
    ],
  },
  {
    id: "devops",
    label: "Docker & Zero-Downtime CI/CD",
    branch: "ops/delivery-pipeline",
    icon: Container,
    summary:
      "Reproducible multi-stage container builds and automated CI/CD pipelines from pull request to production—enforcing security checks, health probes, and instant rollbacks.",
    nodes: [
      {
        step: "01 · PR Gates",
        title: "Lint, Unit & Contract Tests",
        detail: "Automated GitHub Actions pipelines validating code quality, schema contracts, and core logic.",
      },
      {
        step: "02 · Containers",
        title: "Multi-Stage Docker Builds",
        detail: "Lean Alpine/distroless runtime images for .NET, Spring Boot, Go, and Next.js with non-root users.",
      },
      {
        step: "03 · Rollout",
        title: "Blue-Green & Health Probes",
        detail: "Automated readiness and liveness verification before shifting live traffic to new containers.",
      },
      {
        step: "04 · Observability",
        title: "Structured Logs & Tracing",
        detail: "End-to-end correlation IDs, p95/p99 latency tracking, and actionable error alerting.",
      },
    ],
    tradeoffs: [
      "Multi-stage Docker builds cut production image sizes by 70%+ and shrink CVE attack surface.",
      "Correlation IDs trace requests end-to-end across Next.js, .NET, Spring Boot, and Go workers.",
      "Immutable tagged releases make rollbacks instantaneous if error rates or p99 latency spike.",
    ],
  },
];

export default function Architecture() {
  const [activeTabId, setActiveTabId] = useState(PLAYBOOK_TABS[0].id);
  const activeTab = PLAYBOOK_TABS.find((t) => t.id === activeTabId) || PLAYBOOK_TABS[0];

  return (
    <section
      id="architecture"
      className="relative w-full py-14 sm:py-20 bg-gradient-to-br from-slate-950 via-indigo-950/60 to-slate-950 text-white overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl animate-float-slow" />
      </div>

      <div className="layout-container relative z-10 space-y-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center space-y-3"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-mono">
            <Network className="w-3.5 h-3.5 text-indigo-400" />
            <span>System Design &amp; Leadership Blueprint</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
            Architecture{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-300 bg-clip-text text-transparent">
              &amp; Engineering Playbook
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto px-2">
            How I architect resilient payment pipelines, choose backend runtimes, and lead remote engineering delivery.
          </p>
        </motion.div>

        {/* Interactive Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {PLAYBOOK_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono border transition-all cursor-pointer ${
                  isActive
                    ? "bg-indigo-600/20 border-indigo-400 text-white shadow-lg shadow-indigo-600/15"
                    : "bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-indigo-400" : "text-slate-500"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Architecture Panel */}
        <motion.div
          key={activeTab.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-slate-900/85 backdrop-blur-xl border border-indigo-500/25 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-8"
        >
          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-800">
            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-xs font-mono text-indigo-300">
                <GitBranch className="w-3.5 h-3.5 text-indigo-400" />
                <span>{activeTab.branch}</span>
              </div>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
                {activeTab.summary}
              </p>
            </div>
            <div className="inline-flex items-center space-x-2 text-xs font-mono text-emerald-400 bg-emerald-950/50 border border-emerald-500/30 px-3 py-1.5 rounded-lg shrink-0 w-fit">
              <Terminal className="w-3.5 h-3.5" />
              <span>Production Pattern</span>
            </div>
          </div>

          {/* Flow Nodes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {activeTab.nodes.map((node, idx) => (
              <div
                key={node.title}
                className="relative bg-slate-950/90 border border-slate-800 hover:border-indigo-500/40 rounded-xl p-4 space-y-2 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-indigo-400">{node.step}</span>
                  {idx < activeTab.nodes.length - 1 && (
                    <ArrowRight className="hidden lg:block w-3.5 h-3.5 text-slate-600" />
                  )}
                </div>
                <h3 className="text-sm sm:text-base font-bold text-white">{node.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{node.detail}</p>
              </div>
            ))}
          </div>

          {/* Key Trade-offs & Decisions */}
          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-indigo-300 flex items-center space-x-2">
              <Database className="w-3.5 h-3.5 text-indigo-400" />
              <span>Key Engineering Decisions &amp; Trade-offs</span>
            </div>
            <ul className="grid md:grid-cols-3 gap-3 text-xs sm:text-sm text-slate-300">
              {activeTab.tradeoffs.map((point) => (
                <li key={point} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
