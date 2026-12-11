import { Mail } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
  StackOverflowIcon,
  DevToIcon,
  LeetCodeIcon,
  CodePenIcon,
} from "../Components/BrandIcons";
import { siteConfig } from "./siteConfig";

const quickLinks = [
  { name: "Home", href: "/#home", branch: "main" },
  { name: "About", href: "/#about", branch: "feature/about" },
  { name: "Skills", href: "/#skills", branch: "develop" },
  { name: "Projects", href: "/#projects", branch: "feature/projects" },
  { name: "Experience", href: "/#experience", branch: "main" },
  { name: "Blog", href: "/#blogs", branch: "feature/blog" },
  { name: "Contact", href: "/#contact", branch: "main" },
  { name: "Certifications", href: "/certifications", branch: "verified" },
  { name: "View CV", href: "/cv", branch: "pdf/web" },
];

const socialLinks = [
  {
    name: "GitHub",
    href: siteConfig.social.github,
    icon: GithubIcon,
    username: "@birukdjn",
  },
  {
    name: "LinkedIn",
    href: siteConfig.social.linkedin,
    icon: LinkedinIcon,
    username: "in/birukdjn",
  },
  {
    name: "Twitter / X",
    href: siteConfig.social.twitter,
    icon: TwitterIcon,
    username: "@birukdjn",
  },
  {
    name: "Stack Overflow",
    href: siteConfig.social.stackoverflow,
    icon: StackOverflowIcon,
    username: "@birukdjn",
  },
  {
    name: "Dev.to",
    href: siteConfig.social.devto,
    icon: DevToIcon,
    username: "@birukdjn",
  },
  {
    name: "LeetCode",
    href: siteConfig.social.leetcode,
    icon: LeetCodeIcon,
    username: "@birukdjn",
  },
  {
    name: "CodePen",
    href: siteConfig.social.codepen,
    icon: CodePenIcon,
    username: "@birukdjn",
  },
  {
    name: "Email",
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
    username: siteConfig.email,
  },
];

const currentYear = new Date().getFullYear();

const stats = [
  { label: "Projects Completed", value: siteConfig.stats.projectsBuilt, branch: "main" },
  { label: "Code Commits", value: siteConfig.stats.commitsCount, branch: "develop" },
  { label: "Years Coding", value: `${currentYear - siteConfig.stats.codingSince}+`, branch: "feature/experience" },
  { label: "Production Exp.", value: siteConfig.stats.experienceYears, branch: "senior/lead" },
];

export { stats, socialLinks, quickLinks };
