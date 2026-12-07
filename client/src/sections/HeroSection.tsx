import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, MapPin, Sparkles } from "lucide-react";
import profileAc from "@/Assets/images/profile-akshay.jpg";

const HeroSection = () => (
  <section id="home" className="relative flex min-h-[780px] items-center overflow-hidden pb-16 pt-28 md:min-h-screen">
    <div className="pointer-events-none absolute -right-40 top-24 h-[520px] w-[520px] rounded-full bg-[var(--portfolio-accent-soft)] opacity-70 blur-3xl" />
    <div className="portfolio-container relative z-10">
      <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
          <div className="section-kicker mb-7"><Sparkles size={14} /> MERN STACK DEVELOPER</div>
          <p className="mb-3 text-sm font-semibold text-[var(--portfolio-muted)]">Hello, I'm</p>
          <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.04] tracking-[-.06em] text-[var(--portfolio-ink)] sm:text-6xl lg:text-[76px]">
            Akshay<br /><span className="text-[var(--portfolio-accent)]">Chauhan.</span>
          </h1>
          <h2 className="mt-6 max-w-2xl text-xl font-bold leading-snug text-[var(--portfolio-ink)] sm:text-2xl">
            I build reliable web experiences, from React interfaces to full-stack applications.
          </h2>
          <p className="section-copy mt-5 max-w-xl text-[16px]">
            Frontend Engineer with 4+ years of experience building production web and mobile applications. Working across MongoDB, Express.js, React.js and Node.js, with a focus on clean architecture, thoughtful UX and measurable performance.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3 text-xs font-semibold text-[var(--portfolio-muted)]">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--portfolio-accent-soft)] px-3 py-2 text-[var(--portfolio-accent)]"><span className="h-2 w-2 rounded-full bg-[var(--portfolio-accent)]" /> Open to opportunities</span>
            <span className="inline-flex items-center gap-1.5"><MapPin size={14} /> Gurgaon, India · Open to Remote</span>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="portfolio-primary inline-flex items-center gap-2">Explore my work <ArrowUpRight size={17} /></a>
            <a href="#contact" className="portfolio-secondary inline-flex items-center gap-2">Let's connect</a>
          </div>
          <div className="mt-8 flex items-center gap-4">
            <a href="https://github.com/akshaychauhan9499" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-full border border-[var(--portfolio-line)] p-3 text-[var(--portfolio-muted)] transition hover:border-[var(--portfolio-accent)] hover:text-[var(--portfolio-accent)]"><Github size={19} /></a>
            <a href="https://www.linkedin.com/in/chauhanakshay9499/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-full border border-[var(--portfolio-line)] p-3 text-[var(--portfolio-muted)] transition hover:border-[var(--portfolio-accent)] hover:text-[var(--portfolio-accent)]"><Linkedin size={19} /></a>
            <a href="mailto:akshay.chauhan0904@gmail.com" aria-label="Email" className="text-xs font-bold text-[var(--portfolio-muted)] hover:text-[var(--portfolio-accent)]">akshay.chauhan0904@gmail.com</a>
          </div>
        </motion.div>

        <motion.div className="relative mx-auto w-full max-w-[410px]" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7, delay: .15 }}>
          <div className="absolute -inset-4 rotate-3 rounded-[34px] border border-[var(--portfolio-accent)]/25" />
          <div className="relative overflow-hidden rounded-[30px] border border-[var(--portfolio-line)] bg-[var(--portfolio-surface)] p-3 shadow-2xl shadow-emerald-950/10">
            <div className="relative overflow-hidden rounded-[22px] bg-[var(--portfolio-accent-soft)]">
              <img src={profileAc} alt="Akshay Chauhan" className="aspect-[4/4.6] w-full object-cover object-top" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-6 pt-20 text-white">
                <p className="text-xs font-semibold uppercase tracking-[.18em] text-white/75">Developer · Problem solver</p>
                <p className="mt-1 text-2xl font-extrabold">Building with purpose.</p>
              </div>
            </div>
          </div>
          <div className="absolute -left-8 top-12 hidden rounded-2xl border border-[var(--portfolio-line)] bg-[var(--portfolio-surface)] px-4 py-3 shadow-xl sm:block">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--portfolio-muted)]">Core stack</p>
            <p className="mt-1 text-sm font-extrabold text-[var(--portfolio-ink)]">Mongo · Express · React · Node</p>
          </div>
          <div className="absolute -bottom-7 -right-5 rounded-2xl border border-[var(--portfolio-line)] bg-[var(--portfolio-surface)] px-5 py-4 shadow-xl">
            <p className="text-3xl font-extrabold text-[var(--portfolio-accent)]">4+</p>
            <p className="text-xs font-semibold text-[var(--portfolio-muted)]">Years of experience</p>
          </div>
        </motion.div>
      </div>

      <div className="mt-20 grid grid-cols-2 gap-3 border-t border-[var(--portfolio-line)] pt-7 md:grid-cols-4">
        {[["30%", "Faster UI rendering"], ["40%", "Faster feature delivery"], ["5+", "Internal applications"], ["500+", "Daily admission users"]].map(([value, label]) => (
          <div key={label} className="py-2">
            <span className="stat-value">{value}</span><span className="stat-label">{label}</span>
          </div>
        ))}
      </div>
      <a href="#about" className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[var(--portfolio-muted)] hover:text-[var(--portfolio-accent)]">Scroll to explore <ArrowDown size={14} /></a>
    </div>
  </section>
);

export default HeroSection;