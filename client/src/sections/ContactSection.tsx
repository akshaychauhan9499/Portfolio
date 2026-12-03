import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

const ContactSection = () => (
  <section id="contact" className="portfolio-section portfolio-section-alt">
    <div className="portfolio-container">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto max-w-3xl text-center">
        <span className="section-kicker">Have a role or project in mind?</span>
        <h2 className="section-heading">Let's build something meaningful.</h2>
        <p className="section-copy mx-auto mt-5 max-w-xl text-base">
          I'm interested in opportunities where I can contribute to product engineering, build reliable applications and grow further across the MERN stack.
        </p>
        <a href="mailto:akshay.chauhan0904@gmail.com?subject=Let's%20connect" className="portfolio-primary mt-8 inline-flex items-center gap-2">Start a conversation <ArrowUpRight size={17} /></a>
      </motion.div>

      <div className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-3">
        <a href="mailto:akshay.chauhan0904@gmail.com" className="portfolio-card flex items-center gap-3 p-5 transition hover:-translate-y-1">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--portfolio-accent-soft)] text-[var(--portfolio-accent)]"><Mail size={19} /></span>
          <span className="min-w-0"><span className="block text-xs text-[var(--portfolio-muted)]">Email</span><span className="mt-1 block break-all text-xs font-bold text-[var(--portfolio-ink)]">akshay.chauhan0904@gmail.com</span></span>
        </a>
        <a href="tel:+919711773629" className="portfolio-card flex items-center gap-3 p-5 transition hover:-translate-y-1">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--portfolio-accent-soft)] text-[var(--portfolio-accent)]"><Phone size={19} /></span>
          <span><span className="block text-xs text-[var(--portfolio-muted)]">Phone</span><span className="mt-1 block text-sm font-bold text-[var(--portfolio-ink)]">+91 97117 73629</span></span>
        </a>
        <div className="portfolio-card flex items-center gap-3 p-5">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--portfolio-accent-soft)] text-[var(--portfolio-accent)]"><MapPin size={19} /></span>
          <span><span className="block text-xs text-[var(--portfolio-muted)]">Based in</span><span className="mt-1 block text-sm font-bold text-[var(--portfolio-ink)]">Gurgaon, Haryana</span></span>
        </div>
      </div>

      <div className="mt-8 flex justify-center gap-3">
        <a href="https://github.com/akshaychauhan9499" target="_blank" rel="noopener noreferrer" className="portfolio-secondary inline-flex items-center gap-2 text-sm"><Github size={17} /> GitHub <ArrowUpRight size={14} /></a>
        <a href="https://www.linkedin.com/in/chauhanakshay9499/" target="_blank" rel="noopener noreferrer" className="portfolio-secondary inline-flex items-center gap-2 text-sm"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} /></a>
      </div>
    </div>
  </section>
);

export default ContactSection;
