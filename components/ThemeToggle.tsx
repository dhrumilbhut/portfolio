"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

// Dark by default. The choice is stored in localStorage and applied before
// paint by the inline script in app/layout.tsx, so there is no flash.
const ThemeToggle = () => {
  const [light, setLight] = useState(false);

  useEffect(() => {
    setLight(document.documentElement.classList.contains("light"));
  }, []);

  const toggle = () => {
    const next = !light;
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {}
    setLight(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      className="p-1.5 rounded-md text-muted hover:text-foreground transition-colors"
    >
      {light ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
    </button>
  );
};

export default ThemeToggle;
