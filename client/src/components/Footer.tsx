import { ArrowUpRight, Github, Linkedin } from "lucide-react";

const Footer = () => (
  <footer className="portfolio-footer border-t py-8">
    <div className="portfolio-container flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-extrabold text-[var(--portfolio-ink)]">Akshay Chauhan</p>
        <p className="mt-1 text-xs">MERN Stack Developer · React.js Engineer</p>
        <p className="mt-2 text-xs">© {new Date().getFullYear()} · Built with React and care.</p>
      </div>
      <div className="flex items-center gap-5">
        <a href="https://github.com/akshaychauhan9499" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold hover:text-[var(--portfolio-accent)]"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>
        <a href="https://www.linkedin.com/in/chauhanakshay9499/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold hover:text-[var(--portfolio-accent)]"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a>
        <a href="#home" className="text-xs font-bold text-[var(--portfolio-accent)] hover:underline">Back to top ↑</a>
      </div>
    </div>
  </footer>
);

export default Footer;