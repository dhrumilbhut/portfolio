"use client";

import Rule from '@/components/Rule';

const Footer = () => {
  return (
    <footer>
      <Rule />
      <div className="h-10" aria-hidden="true" />
      <Rule />
      <div className="flex flex-col sm:flex-row justify-between items-center gap-2 px-4 py-4">
        <p className="text-[13px] text-muted">
          © {new Date().getFullYear()} Dhrumil Bhut · Ahmedabad, IN
        </p>
        <p className="hidden sm:block text-[13px] text-faint">
          Built with Next.js
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-[13px] text-muted hover:text-foreground transition-colors"
        >
          Back to top ↑
        </button>
      </div>
      <Rule />
      {/* Closing dot-grid banner, mirroring the one above the profile */}
      <div className="p-3">
        <div className="dot-grid h-24 sm:h-32 rounded-md" aria-hidden="true" />
      </div>
    </footer>
  );
};

export default Footer;
