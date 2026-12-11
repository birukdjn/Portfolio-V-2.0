import { NextResponse } from "next/server";
import { manualProjects } from "../../../Data/manualProjects";

const GITHUB_USERNAME = process.env.GITHUB_USERNAME || "birukdjn";

const LANGUAGE_COLORS = {
  "C#": "bg-green-600",
  JavaScript: "bg-yellow-400",
  TypeScript: "bg-blue-600",
  Python: "bg-blue-500",
  Java: "bg-red-600",
  Vue: "bg-emerald-400",
  HTML: "bg-orange-500",
  CSS: "bg-blue-400",
  "Next.js": "bg-black",
  React: "bg-sky-400",
  "Tailwind CSS": "bg-teal-400",
  Django: "bg-green-500",
};

const REPO_IMAGE_MAP = {
  "portfolio-v-2.0": "/projects/Portfolio-V-2.0.png",
  "gobet-web": "/projects/gobet-web.png",
  gobet: "/projects/gobet.png",
  "ethiopia.ecommerce": "/projects/Ethiopia.ECommerce.png",
  "ai-news-hub": "/projects/ai-news-hub.png",
  "cafe-system": "/projects/cafe-access-system.png",
  ecommerce: "/projects/Ecommerce.png",
  focalboard: "/projects/Focalboard.png",
  moviesapi: "/projects/MoviesApi.png",
};

export async function GET() {
  const token = process.env.GITHUB_TOKEN;
  const headers = {
    Accept: "application/vnd.github+json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`,
      {
        headers,
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      return NextResponse.json({
        source: "fallback",
        projects: manualProjects,
      });
    }

    const repos = await response.json();
    const projects = repos
      .filter((repo) => !repo.fork)
      .map((repo) => {
        const language = repo.language || "Mixed";
        const key = repo.name.toLowerCase();
        const mappedImage = REPO_IMAGE_MAP[key];

        return {
          title: repo.name
            .replace(/[-_]/g, " ")
            .replace(/\b\w/g, (l) => l.toUpperCase()),
          description:
            repo.description ||
            "Software engineering project built with modern architecture and clean code.",
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          watchers: repo.watchers_count,
          size: repo.size,
          commits: repo.open_issues_count > 0 ? `${repo.open_issues_count} open` : "Active",
          language,
          languageColor: LANGUAGE_COLORS[language] || "bg-slate-500",
          lastCommit: new Date(repo.pushed_at).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }),
          branch: repo.default_branch,
          status: repo.archived ? "archived" : "active",
          tags:
            repo.topics?.length > 0
              ? repo.topics
              : [language, "GitHub"].filter(Boolean),
          repoUrl: repo.html_url,
          liveUrl:
            repo.homepage ||
            `${repo.html_url}/blob/${repo.default_branch}/README.md`,
          images: mappedImage ? [mappedImage] : [],
        };
      });

    return NextResponse.json({
      source: "github",
      projects: projects.length > 0 ? projects : manualProjects,
    });
  } catch {
    return NextResponse.json({
      source: "fallback",
      projects: manualProjects,
    });
  }
}
