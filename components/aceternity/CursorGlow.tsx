"use client";

import { useEffect, useRef } from "react";

export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function move(e: MouseEvent) {
      const el = ref.current;
      if (!el) return;
      el.style.transform = `translate(${e.clientX - 250}px, ${e.clientY - 250}px)`;
      el.style.opacity = "1";
    }
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[500px] w-[500px] rounded-full opacity-0 transition-opacity duration-500 md:block"
      style={{
        background:
          "radial-gradient(circle, rgba(255,255,255,0.07), transparent 65%)",
      }}
    />
  );
}