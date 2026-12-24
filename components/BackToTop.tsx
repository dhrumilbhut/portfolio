"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

// Floating square button, bottom right, shown once the visitor scrolls down.
const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-6 right-6 z-40 grid place-items-center w-10 h-10 rounded-lg border border-border bg-surface-2 text-foreground shadow-[0_0_0_3px_rgb(var(--background))] transition-all duration-300 hover:bg-surface ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
};

export default BackToTop;
