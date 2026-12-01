"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ className = "" }) {
  const [theme, setTheme] = useState("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const syncFromDom = () => {
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    };
    const onStorage = (e) => {
      if (e.key === "theme") {
        const isDark = e.newValue === "dark";
        document.documentElement.classList.toggle("dark", isDark);
        document.documentElement.style.colorScheme = isDark ? "dark" : "light";
        syncFromDom();
      }
    };
    syncFromDom();
    window.addEventListener("cryptx-theme-change", syncFromDom);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("cryptx-theme-change", syncFromDom);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    root.classList.toggle("dark", next === "dark");
    root.style.colorScheme = next;
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event("cryptx-theme-change"));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink/[0.08] bg-white text-slatey transition-colors duration-150 hover:bg-[#eceff4] hover:text-ink dark:border-[#eef0f5]/[0.08] dark:bg-[#11141c] dark:text-[#a3a9b8] dark:hover:bg-[#1a1e28] dark:hover:text-[#eef0f5] ${className}`}
    >
      {mounted && theme === "dark" ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />}
    </button>
  );
}
