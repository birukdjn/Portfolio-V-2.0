import "./globals.css";
import RootClient from "../Components/RootClient";
import { Suspense } from "react";
import { Inter, JetBrains_Mono } from "next/font/google";
import { siteConfig } from "../Data/siteConfig";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport = {
  themeColor: "#0d1117",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} | ${siteConfig.role} & Payment Systems Architect`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Tech Lead & Senior Software Engineer at Arifpay Financial Technologies. Specializing in Spring Boot, .NET, Go, Node.js, PostgreSQL, MySQL, React, Next.js, Docker, and Payment Gateway systems.",
  keywords: [
    "Biruk Dejene",
    "Tech Lead",
    "Senior Software Engineer Ethiopia",
    "Full Stack Engineer",
    "Spring Boot Developer",
    ".NET Core Engineer",
    "Go Developer",
    "Node.js Developer",
    "Payment Gateway Engineer",
    "React 19 Developer",
    "Next.js Developer",
    "Microservices Architecture",
    "PostgreSQL",
    "MySQL Developer",
    "Docker",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.social.github }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: `${siteConfig.name} Portfolio`,
    title: `${siteConfig.name} | ${siteConfig.role} & Payment Systems Architect`,
    description:
      "Senior Software Engineer building scalable web platforms, enterprise .NET microservices, and secure payment processing engines. Open for global engineering collaborations.",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: `${siteConfig.name} - ${siteConfig.role} Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.role} & Payment Gateway Specialist`,
    description:
      "Senior Software Engineer building enterprise .NET backend APIs, React/Next.js frontends, and payment solutions.",
    creator: "@birukdjn",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteConfig.siteUrl}/#person`,
      name: siteConfig.name,
      jobTitle: siteConfig.role,
      worksFor: {
        "@type": "Organization",
        name: siteConfig.company,
        url: siteConfig.companyUrl,
      },
      alumniOf: {
        "@type": "EducationalOrganization",
        name: siteConfig.graduation.institution,
        sameAs: siteConfig.graduation.institutionUrl,
      },
      url: siteConfig.siteUrl,
      sameAs: [
        siteConfig.social.github,
        siteConfig.social.linkedin,
        siteConfig.social.twitter,
      ],
      knowsAbout: [
        "Software Engineering",
        "Technical Leadership",
        "Payment Gateway Systems",
        "Spring Boot (Java)",
        ".NET Core / C#",
        "Go (Golang)",
        "Node.js & Express",
        "React & Next.js",
        "TypeScript",
        "PostgreSQL & MySQL",
        "Microservices Architecture",
        "Docker & CI/CD",
        "OWASP & Application Security",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.siteUrl}/#website`,
      url: siteConfig.siteUrl,
      name: `${siteConfig.name} - ${siteConfig.role} Portfolio`,
      publisher: {
        "@id": `${siteConfig.siteUrl}/#person`,
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-slate-950 text-slate-100 font-sans antialiased selection:bg-indigo-500 selection:text-white">
        <Suspense fallback={<div className="min-h-screen bg-slate-950" />}>
          <RootClient>{children}</RootClient>
        </Suspense>
      </body>
    </html>
  );
}
