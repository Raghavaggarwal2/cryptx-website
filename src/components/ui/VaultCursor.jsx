"use client";

import { useEffect, useRef, useState } from "react";

const TARGET_SELECTOR = 'a, button, [role="button"], input, textarea, select, .cursor-target';

export default function VaultCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef(null);
  const boxRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia?.("(pointer: fine)").matches;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    setEnabled(true);
    document.documentElement.classList.add("cx-custom-cursor");

    const pos = { x: -100, y: -100 };
    const box = { x: -100, y: -100, w: 22, h: 22, r: 6, opacity: 0 };
    let targetEl = null;
    let pressed = false;
    let raf = 0;

    const tick = () => {
      let tx = pos.x - 11;
      let ty = pos.y - 11;
      let tw = 22;
      let th = 22;
      let tr = 6;

      if (targetEl && document.contains(targetEl)) {
        const rect = targetEl.getBoundingClientRect();
        const pad = 5;
        tx = rect.left - pad;
        ty = rect.top - pad;
        tw = rect.width + pad * 2;
        th = rect.height + pad * 2;
        const computedR = parseFloat(window.getComputedStyle(targetEl).borderRadius) || 8;
        tr = Math.min(18, computedR + 3);
      }

      const ease = targetEl ? 0.24 : 0.2;
      box.x += (tx - box.x) * ease;
      box.y += (ty - box.y) * ease;
      box.w += (tw - box.w) * ease;
      box.h += (th - box.h) * ease;
      box.r += (tr - box.r) * ease;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x - 2.5}px, ${pos.y - 2.5}px, 0) scale(${
          pressed ? 0.75 : 1
        })`;
        dotRef.current.style.opacity = String(box.opacity);
      }

      if (boxRef.current) {
        boxRef.current.style.transform = `translate3d(${box.x}px, ${box.y}px, 0) scale(${
          pressed ? 0.96 : 1
        })`;
        boxRef.current.style.width = `${box.w}px`;
        boxRef.current.style.height = `${box.h}px`;
        boxRef.current.style.borderRadius = `${tr}px`;
        boxRef.current.style.opacity = String(box.opacity);
      }

      raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      box.opacity = 1;
      const el = e.target instanceof Element ? e.target.closest(TARGET_SELECTOR) : null;
      targetEl = el;
    };

    const onLeave = () => {
      box.opacity = 0;
      targetEl = null;
    };

    const onDown = () => {
      pressed = true;
    };

    const onUp = () => {
      pressed = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("cx-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Center precision dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-[5px] w-[5px] rounded-full bg-brand-600 opacity-0 transition-opacity duration-150 dark:bg-brand-400"
      />
      {/* Snapping corner-bracket reticle */}
      <div
        ref={boxRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] opacity-0 transition-opacity duration-150"
      >
        <span className="absolute left-0 top-0 h-2 w-2 rounded-tl-[inherit] border-l-[1.5px] border-t-[1.5px] border-brand-600 dark:border-brand-400" />
        <span className="absolute right-0 top-0 h-2 w-2 rounded-tr-[inherit] border-r-[1.5px] border-t-[1.5px] border-brand-600 dark:border-brand-400" />
        <span className="absolute bottom-0 left-0 h-2 w-2 rounded-bl-[inherit] border-b-[1.5px] border-l-[1.5px] border-brand-600 dark:border-brand-400" />
        <span className="absolute bottom-0 right-0 h-2 w-2 rounded-br-[inherit] border-b-[1.5px] border-r-[1.5px] border-brand-600 dark:border-brand-400" />
      </div>
    </>
  );
}
