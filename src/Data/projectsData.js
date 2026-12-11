import { manualProjects } from "./manualProjects";

export const fetchGitHubProjects = async (limit = null) => {
  try {
    const response = await fetch("/api/projects");
    if (!response.ok) {
      throw new Error("Failed to fetch projects");
    }
    const data = await response.json();
    const projects = Array.isArray(data.projects) ? data.projects : manualProjects;
    return limit ? projects.slice(0, limit) : projects;
  } catch {
    return limit ? manualProjects.slice(0, limit) : manualProjects;
  }
};
