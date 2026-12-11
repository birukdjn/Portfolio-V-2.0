const CERTIFICATIONS_IMAGES = "/certifications/";

const certificatesData = [
  {
    id: 1,
    title: "Oracle Cloud Infrastructure 2025 Certified Architect Associate",
    issuer: "Oracle",
    date: "2025-10-24",
    duration: "3 months",
    level: "Advanced",
    skills: [
      "OCI VCN & Cloud Networking",
      "Compute, Storage & Load Balancing",
      "IAM, Compartments & Security Policies",
      "High Availability & Disaster Recovery",
      "Autonomous Database & Cloud Architecture",
    ],
    image: null,
    description:
      "Validates expertise in designing, implementing, and operating scalable, secure, and highly available cloud infrastructure solutions on Oracle Cloud Infrastructure (OCI).",
    branch: "feature/cloud-architect",
    commits: 16,
    status: "verified",
    credentialUrl:
      "https://catalog-education.oracle.com/pls/certview/sharebadge?id=35AE59554F84E8546F79A280D3C6BF4DB8A357446232C88681EC5978023757AF",
    tags: ["Cloud", "Oracle", "OCI", "Architecture", "Advanced"],
  },
  {
    id: 2,
    title: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    issuer: "Oracle",
    date: "2025-10-24",
    duration: "2 months",
    level: "Intermediate",
    skills: [
      "Cloud Infrastructure Concepts",
      "Core OCI Compute & Storage Services",
      "OCI Security & Identity Model",
      "Compliance & Governance",
      "OCI Billing & Cost Management",
    ],
    image: `${CERTIFICATIONS_IMAGES}oracle1.png`,
    description:
      "Validates foundational mastery of Oracle Cloud Infrastructure (OCI) core services, identity and security models, governance, and cloud cost management.",
    branch: "feature/cloud-foundations",
    commits: 10,
    status: "verified",
    credentialUrl:
      "https://catalog-education.oracle.com/pls/certview/sharebadge?id=35AE59554F84E8546F79A280D3C6BF4DB8A357446232C88681EC5978023757AF",
    tags: ["Cloud", "Oracle", "OCI", "Foundational"],
  },
  {
    id: 3,
    title: "Foundational C# with Microsoft",
    issuer: "Microsoft & freeCodeCamp",
    date: "2025-10-10",
    duration: "6 months",
    level: "Advanced",
    skills: [
      "C# Language Fundamentals",
      ".NET Runtime & SDK",
      "Object-Oriented Programming",
      "Debugging & Unit Verification",
      "Backend Logic & Data Structures",
    ],
    image: `${CERTIFICATIONS_IMAGES}csharp.png`,
    description:
      "Joint certification by Microsoft and freeCodeCamp covering C# programming fundamentals, control flow, methods, data structures, exception handling, and debugging in .NET.",
    branch: "feature/csharp-dotnet",
    commits: 24,
    status: "verified",
    credentialUrl:
      "https://freecodecamp.org/certification/birukdjn/foundational-c-sharp-with-microsoft",
    tags: ["Programming", "Backend", "C#", "ASP.NET", "Microsoft"],
  },
];

export default certificatesData;
