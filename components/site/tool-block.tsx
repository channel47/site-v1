"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Where a piece of writing turns into a working tool. The plate's field opens
 * once, from a card around the tool to the page edges, when the reader reaches
 * it. It never closes again, so a result growing inside cannot pull it back.
 * Server HTML renders it open; reduced motion and no-JS visits stay open.
 */
export function ToolBlock({ plate, labelledBy, children }: { plate: string; labelledBy: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"open" | "closed" | "opening">("open");

  useEffect(() => {
    const node = ref.current;
    if (!node || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < innerHeight * 0.6) return; // Already in view.
    setState("closed");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setState("opening");
      observer.disconnect();
    }, { rootMargin: "0px 0px -35% 0px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={`tool-block plate-${plate}`} data-plate={state} aria-labelledby={labelledBy}>
      <div className="tool-block-field" aria-hidden="true" />
      <div className="tool-block-inner">{children}</div>
    </section>
  );
}
