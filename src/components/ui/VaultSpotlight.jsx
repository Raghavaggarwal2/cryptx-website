"use client";

import { useEffect, useState } from "react";
import SpotlightCard from "@/components/SpotlightCard";

export default function VaultSpotlight({
  children,
  className = "",
  intensity = 0.14,
  spotlightSize = 260,
  ...rest
}) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const sync = () => setIsDark(document.documentElement.classList.contains("dark"));
    sync();
    window.addEventListener("cryptx-theme-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("cryptx-theme-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return (
    <SpotlightCard
      theme={isDark ? "dark" : "light"}
      spotlightColor={isDark ? "rgba(96, 165, 250, 0.22)" : "rgba(37, 99, 235, 0.12)"}
      intensity={intensity}
      spotlightSize={spotlightSize}
      borderGlow={0.5}
      className={`!rounded-2xl !p-6 ${className}`}
      {...rest}
    >
      {children}
    </SpotlightCard>
  );
}
