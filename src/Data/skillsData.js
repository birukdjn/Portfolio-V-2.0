const skills = {
  "Backend & Architecture": [
    { name: ".NET 10 / ASP.NET Core (C#)", level: 95, category: "Backend", experience: "Production" },
    { name: "Spring Boot (Java)", level: 92, category: "Backend", experience: "Production" },
    { name: "Go (Golang) Microservices", level: 88, category: "Backend", experience: "Production" },
    { name: "Node.js & Express", level: 90, category: "Backend", experience: "Production" },
    { name: "Microservices & Payment Gateways", level: 94, category: "Architecture", experience: "Production" },
    { name: "System Design & Technical Leadership", level: 92, category: "Leadership", experience: "Tech Lead" },
  ],
  "Frontend & Web Apps": [
    { name: "React 19", level: 95, category: "Frontend", experience: "Production" },
    { name: "Next.js 16 (App Router & SSR)", level: 94, category: "Frontend", experience: "Production" },
    { name: "TypeScript & Modern JavaScript", level: 91, category: "Frontend", experience: "Production" },
    { name: "Tailwind CSS v4 & Design Systems", level: 95, category: "Frontend", experience: "Production" },
    { name: "State Management & Web Performance", level: 90, category: "Frontend", experience: "Production" },
  ],
  "Databases & Caching": [
    { name: "PostgreSQL & Query Optimization", level: 93, category: "Database", experience: "Production" },
    { name: "MySQL & Relational Schema Design", level: 91, category: "Database", experience: "Production" },
    { name: "Entity Framework Core & Hibernate/JPA", level: 90, category: "ORM", experience: "Production" },
    { name: "Redis Distributed Caching", level: 87, category: "Database", experience: "Production" },
    { name: "SQL Server (T-SQL)", level: 85, category: "Database", experience: "Production" },
  ],
  "Cloud, DevOps & Security": [
    { name: "Docker & Containerization", level: 91, category: "DevOps", experience: "Production" },
    { name: "GitHub Actions & CI/CD Pipelines", level: 89, category: "DevOps", experience: "Production" },
    { name: "Oracle Cloud (OCI Architect Certified)", level: 88, category: "Cloud", experience: "Certified" },
    { name: "JWT Auth, OAuth2, RBAC & OWASP", level: 93, category: "Security", experience: "Production" },
    { name: "Linux, Nginx & Edge Infrastructure", level: 88, category: "Infrastructure", experience: "Production" },
  ],
};

export const currentlyExploring = [
  { name: "Kafka & Event-Driven Systems", icon: "📡" },
  { name: "gRPC & High-Throughput Services", icon: "🚀" },
  { name: ".NET Aspire & Cloud-Native", icon: "⚡" },
  { name: "Kubernetes & Service Mesh", icon: "☸️" },
];

export default skills;
