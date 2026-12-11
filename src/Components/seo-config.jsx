import { siteConfig } from "../Data/siteConfig";

export const defaultSeo = {
  title: `${siteConfig.name} | ${siteConfig.role} & Payment Systems Architect`,
  description:
    "Tech Lead & Senior Software Engineer at Arifpay Financial Technologies building scalable Spring Boot, .NET, Go, and Node.js microservices, React/Next.js apps, PostgreSQL/MySQL databases, and Dockerized payment platforms.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: `${siteConfig.name} Portfolio`,
  },
  twitter: {
    handle: "@birukdjn",
    site: "@birukdjn",
    cardType: "summary_large_image",
  },
};

export default defaultSeo;
