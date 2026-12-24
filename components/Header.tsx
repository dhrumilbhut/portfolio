"use client";

import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import Rule from '@/components/Rule';
import ThemeToggle from '@/components/ThemeToggle';

const navLinks = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Work', id: 'projects' },
  { label: 'Writing', id: 'blogs' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/';

  // Track which section is currently in the upper portion of the viewport
  useEffect(() => {
    if (!isHome) return;
    const sections = navLinks
      .map(link => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0, rootMargin: '-25% 0px -70% 0px' }
    );

    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, [isHome]);

  const scrollTo = (id: string) => {
    if (!isHome) {
      router.push(`/#${id}`);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  const linkClass = (id: string) =>
    `transition-colors duration-200 ${
      isHome && activeSection === id ? 'text-foreground' : 'text-muted hover:text-foreground'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md">
      <div className="flex items-center justify-between h-14 px-4">
        <a
          href="/"
          className="text-[15px] font-semibold tracking-tight text-foreground hover:text-foreground/70 transition-colors"
        >
          Dhrumil <span className="text-muted">B.</span>
        </a>

        <nav className="hidden md:flex items-center gap-5">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={`text-[13px] ${linkClass(link.id)}`}
            >
              {link.label}
            </button>
          ))}
          <ThemeToggle />
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !px-3 !py-1 !text-[13px]"
          >
            Resume ↗
          </a>
        </nav>

        <div className="md:hidden flex items-center gap-1">
          <ThemeToggle />
          <button
            className="p-1.5 text-muted hover:text-foreground transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden">
          <Rule />
          <nav className="flex flex-col px-4 py-2">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`text-left py-2.5 text-sm border-b border-dashed border-border last:border-0 ${linkClass(link.id)}`}
              >
                {link.label}
              </button>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 mb-2 btn-primary self-start"
            >
              Resume ↗
            </a>
          </nav>
        </div>
      )}
      <Rule />
    </header>
  );
};

export default Header;
