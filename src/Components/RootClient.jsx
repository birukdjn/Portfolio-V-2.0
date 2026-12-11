"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, Suspense, useCallback } from "react";
import { usePathname } from "next/navigation";

const TerminalIntro = dynamic(() => import("./terminalIntro"), { ssr: false });
const Navbar = dynamic(() => import("./navbar"), { ssr: false });
const Footer = dynamic(() => import("./footer"), { ssr: false });
const ScrollToTop = dynamic(() => import("./ScrollToTop"), { ssr: false });
const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });

export default function RootClient({ children }) {
  const pathname = usePathname();
  const [showIntro, setShowIntro] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const isStandalonePage = pathname === "/success" || pathname === "/error";

  useEffect(() => {
    if (isStandalonePage) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ||
        window.innerWidth <= 260);

    const played = sessionStorage.getItem("introPlayed");
    if (!played && !prefersReducedMotion) {
      const frame = requestAnimationFrame(() => setShowIntro(true));
      return () => cancelAnimationFrame(frame);
    }
  }, [isStandalonePage]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleFinishIntro = useCallback(() => {
    sessionStorage.setItem("introPlayed", "true");
    setShowIntro(false);
  }, []);

  if (isStandalonePage) {
    return (
      <main className="min-h-screen bg-slate-950 flex items-center justify-center">
        {children}
      </main>
    );
  }

  return (
    <>
      {showIntro && <TerminalIntro onFinish={handleFinishIntro} />}

      <Suspense fallback={<div className="min-h-screen bg-slate-950" />}>
        <Navbar onOpenCommandPalette={() => setPaletteOpen(true)} />
        <main id="main-content" className="pt-[60px] xs:pt-[64px] sm:pt-[72px]">
          {children}
        </main>
        <Footer />
        <ScrollToTop />
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      </Suspense>
    </>
  );
}
