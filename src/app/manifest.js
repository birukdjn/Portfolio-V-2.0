import { siteConfig } from "../Data/siteConfig";

export default function manifest() {
  return {
    name: `${siteConfig.name} — ${siteConfig.role}`,
    short_name: "Birukdjn",
    description:
      "Tech Lead & Senior Software Engineer specializing in Spring Boot, .NET, Go, Node.js, PostgreSQL, MySQL, React, Next.js, and Docker.",
    start_url: "/",
    display: "standalone",
    background_color: "#0d1117",
    theme_color: "#1f6feb",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any maskable",
      },
    ],
    categories: ["developer", "portfolio", "technology"],
  };
}
