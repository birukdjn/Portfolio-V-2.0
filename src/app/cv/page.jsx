import CvViewerClient from "./CvViewerClient";
import { siteConfig } from "../../Data/siteConfig";

export const metadata = {
  title: "CV / Resume",
  description: `View or download ${siteConfig.name}'s Curriculum Vitae (${siteConfig.role}, ${siteConfig.company}).`,
};

export default function CvPage() {
  return <CvViewerClient />;
}
