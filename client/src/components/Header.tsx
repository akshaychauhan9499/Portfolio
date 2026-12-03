import { useState, useEffect } from "react";
import { Menu, X, Code2 } from "lucide-react";
import { ModeToggle } from "./ModeToggle";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Stack" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#eazeday", label: "EazeDay" },
  { href: "#contact", label: "Contact" },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`portfolio-header fixed inset-x-0 top-0 z-50 transition-shadow ${scrolled ? "shadow-sm" : ""}`}>
      <div className="portfolio-container flex h-[76px] items-center justify-between">
        <a href="#home" className="flex items-center gap-3 font-extrabold tracking-tight" aria-label="Akshay Chauhan home">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--portfolio-accent)] text-white"><Code2 size={21} /></span>
          <span className="text-[15px] text-[var(--portfolio-ink)]">akshay<span className="text-[var(--portfolio-accent)]">chauhan</span><span className="text-[var(--portfolio-muted)]">.dev</span></span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-[13px] font-semibold text-[var(--portfolio-muted)] transition-colors hover:text-[var(--portfolio-accent)]">
              {link.label}
            </a>
          ))}
          <ModeToggle />
          <a href="#contact" className="portfolio-primary !px-5 !py-2.5 text-[13px]">Let's talk</a>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <ModeToggle />
          <button onClick={() => setMobileMenuOpen((open) => !open)} className="rounded-lg border border-[var(--portfolio-line)] p-2 text-[var(--portfolio-ink)]" aria-label={mobileMenuOpen ? "Close menu" : "Open menu"} aria-expanded={mobileMenuOpen}>
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="border-t border-[var(--portfolio-line)] bg-[var(--portfolio-surface)] px-6 py-5 md:hidden" aria-label="Mobile navigation">
          <div className="portfolio-container flex flex-col gap-5">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-sm font-semibold text-[var(--portfolio-ink)] hover:text-[var(--portfolio-accent)]">
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="portfolio-primary w-fit text-sm">Let's talk</a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;