import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const EducationSection = () => (
  <section id="education" className="portfolio-section portfolio-section-alt">
    <div className="portfolio-container">
      <div className="mb-10">
        <span className="section-kicker">Education</span>
        <h2 className="section-heading">A foundation in engineering.</h2>
      </div>
      <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="portfolio-card flex flex-col gap-5 p-6 md:flex-row md:items-center md:p-8">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[var(--portfolio-accent-soft)] text-[var(--portfolio-accent)]"><GraduationCap size={30} /></div>
        <div className="flex-1">
          <h3 className="text-xl font-extrabold text-[var(--portfolio-ink)]">B.Tech — Electronics & Communication Engineering</h3>
          <p className="mt-2 text-sm font-semibold text-[var(--portfolio-accent)]">DPG Institute of Technology and Management (MDU) · Haryana</p>
        </div>
        <span className="w-fit rounded-full bg-[var(--portfolio-bg)] px-4 py-2 text-xs font-bold text-[var(--portfolio-muted)]">2017 — 2021</span>
      </motion.div>
    </div>
  </section>
);

export default EducationSection;