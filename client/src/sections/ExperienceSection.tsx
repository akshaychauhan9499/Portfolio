import { motion } from "framer-motion";
import { BriefcaseBusiness, CheckCircle2 } from "lucide-react";

const achievements = [
  "Reduced UI rendering time by 30% using code splitting, lazy loading and memoization with React.memo, useMemo and useCallback.",
  "Reduced new-feature development time by 40% across 5+ internal applications by building a reusable component library and data dashboards.",
  "Built component-based React applications with Redux for shared state and consistent data flow across multi-module products.",
  "Developed API integration layers with Axios interceptors, response transformation, loading states and error handling.",
  "Shipped React Native mobile releases as Android APK builds and iOS App Store submissions.",
  "Worked through Agile/Scrum cycles with Jira and GitHub, translating Figma designs into responsive, cross-browser interfaces.",
];

const ExperienceSection = () => (
  <section id="experience" className="portfolio-section portfolio-section-alt">
    <div className="portfolio-container">
      <div className="mb-12 max-w-2xl">
        <span className="section-kicker">Career journey</span>
        <h2 className="section-heading">Experience built in production.</h2>
        <p className="section-copy mt-4">Hands-on product development across education, HR, healthcare and internal workflow platforms.</p>
      </div>
      <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="portfolio-card p-6 md:p-9">
        <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div className="flex gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[var(--portfolio-accent-soft)] text-[var(--portfolio-accent)]"><BriefcaseBusiness size={22} /></div>
            <div>
              <h3 className="text-xl font-extrabold text-[var(--portfolio-ink)]">Software Developer — React.js & Frontend</h3>
              <p className="mt-1 font-semibold text-[var(--portfolio-accent)]">Apeejay Education Society</p>
              <p className="mt-1 text-sm text-[var(--portfolio-muted)]">Gurgaon, Haryana</p>
            </div>
          </div>
          <span className="w-fit rounded-full bg-[var(--portfolio-accent-soft)] px-4 py-2 text-xs font-bold text-[var(--portfolio-accent)]">March 2022 — Present</span>
        </div>
        <div className="my-7 border-t border-[var(--portfolio-line)]" />
        <h4 className="mb-5 text-sm font-extrabold uppercase tracking-[.14em] text-[var(--portfolio-muted)]">Selected contributions</h4>
        <ul className="grid gap-4 md:grid-cols-2">
          {achievements.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-7 text-[var(--portfolio-muted)]"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--portfolio-accent)]" />{item}</li>
          ))}
        </ul>
      </motion.div>
    </div>
  </section>
);

export default ExperienceSection;