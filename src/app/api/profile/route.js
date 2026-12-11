import { NextResponse } from "next/server";
import { siteConfig } from "../../../Data/siteConfig";
import skills from "../../../Data/skillsData";
import certificatesData from "../../../Data/certificatesData";

export async function GET() {
  return NextResponse.json({
    name: siteConfig.name,
    handle: siteConfig.handle,
    role: siteConfig.role,
    company: siteConfig.company,
    location: siteConfig.location,
    timezone: siteConfig.timezone,
    overlap: "Full EU/UK workday & 4-5h US East Coast overlap",
    availability: "Open to global remote roles & B2B contracts",
    experience: siteConfig.stats.experienceYears,
    education: siteConfig.graduation,
    coreStack: {
      backend: ["Spring Boot (Java)", ".NET 10 / C#", "Go (Golang)", "Node.js & Express"],
      databases: ["PostgreSQL", "MySQL", "Redis", "SQL Server"],
      frontend: ["React 19", "Next.js 16", "TypeScript", "Tailwind CSS v4"],
      devopsAndSecurity: ["Docker", "GitHub Actions CI/CD", "OCI Cloud", "OWASP / JWT / RBAC"],
    },
    skillsCount: Object.values(skills).flat().length,
    verifiedCertifications: certificatesData.map((c) => ({
      title: c.title,
      issuer: c.issuer,
      date: c.date,
      credentialUrl: c.credentialUrl,
    })),
    links: {
      portfolio: siteConfig.siteUrl,
      email: siteConfig.email,
      resume: `${siteConfig.siteUrl}${siteConfig.resumePath}`,
      ...siteConfig.social,
    },
  });
}
