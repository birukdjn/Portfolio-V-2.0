"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const commands = [
  "$ git clone https://github.com/birukdjn/portfolio-v-2.0.git",
  "$ cd portfolio-v-2.0 && npm run dev",
  "$ whoami -> Biruk Dejene · Tech Lead @ Arifpay",
];

export default function TerminalIntro({ onFinish }) {
  const [displayed, setDisplayed] = useState([]);
  const [currentLine, setCurrentLine] = useState("");
  const [finished, setFinished] = useState(false);
  const [bootDots, setBootDots] = useState("");
  const [visible, setVisible] = useState(true);

  const hasRun = useRef(false);
  const dismissedRef = useRef(false);

  const handleDismiss = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    setVisible(false);
    setTimeout(() => onFinish?.(), 200);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        handleDismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    let lineIndex = 0;
    let charIndex = 0;

    function typeLine() {
      if (dismissedRef.current) return;
      if (lineIndex < commands.length) {
        const line = commands[lineIndex];
        const typing = setInterval(() => {
          if (dismissedRef.current) {
            clearInterval(typing);
            return;
          }
          if (charIndex < line.length) {
            const nextChar = line[charIndex];
            setCurrentLine((prev) => prev + nextChar);
            charIndex++;
          } else {
            clearInterval(typing);
            setDisplayed((prev) => [...prev, line]);
            setCurrentLine("");
            charIndex = 0;
            lineIndex++;
            setTimeout(typeLine, 70);
          }
        }, 8);
      } else {
        setTimeout(() => setFinished(true), 80);
      }
    }

    typeLine();
  }, []);

  useEffect(() => {
    if (!finished) return;

    let dots = 0;
    const interval = setInterval(() => {
      dots = (dots + 1) % 4;
      setBootDots(".".repeat(dots));
    }, 200);

    const timeout = setTimeout(() => {
      clearInterval(interval);
      if (!dismissedRef.current) {
        dismissedRef.current = true;
        setVisible(false);
        setTimeout(() => onFinish?.(), 350);
      }
    }, 550);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [finished, onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[110] flex justify-center items-center bg-slate-950/95 backdrop-blur-md px-4"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
        >
          <div className="w-full max-w-2xl rounded-xl overflow-hidden shadow-2xl border border-indigo-500/30 bg-slate-950">
            {/* Terminal Header */}
            <div className="flex items-center justify-between bg-slate-900 px-4 py-2.5 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-400" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-2 text-slate-300 text-xs sm:text-sm font-mono">
                  birukdjn@portfolio-v-2.0: ~
                </span>
              </div>

              <button
                type="button"
                onClick={handleDismiss}
                className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800/80 hover:bg-slate-800 transition-colors"
                aria-label="Skip intro"
              >
                <span>Skip (ESC)</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Terminal Body */}
            <div className="bg-black/90 text-emerald-400 font-mono p-4 sm:p-6 text-xs sm:text-sm text-left min-h-[180px] space-y-2">
              {displayed.map((line, idx) => (
                <p className="break-words" key={idx}>
                  {line}
                </p>
              ))}

              {!finished && (
                <p className="break-words">
                  {currentLine}
                  <span className="animate-pulse">▮</span>
                </p>
              )}

              {finished && (
                <p className="mt-3 text-indigo-300">
                  Booting portfolio-v-2.0{bootDots}
                </p>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
