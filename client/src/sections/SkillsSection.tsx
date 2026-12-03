import { motion } from "framer-motion";
import { Braces, Database, PanelsTopLeft, Workflow } from "lucide-react";

const groups = [
  { icon: Database, title: "MERN stack & backend", emphasis: true, skills: ["MongoDB", "Express.js", "Node.js", "REST API design", "Webhooks", "JSON", "Async/Await", "Error handling"] },
  { icon: PanelsTopLeft, title: "Frontend engineering", skills: ["React.js", "Vite", "React Native", "HTML5", "CSS3", "Responsive design", "Cross-browser compatibility", "Figma-to-code"] },
  { icon: Braces, title: "Language & state", skills: ["JavaScript (ES6+)", "TypeScript", "Redux", "Redux Toolkit", "Context API", "Axios interceptors"] },
  { icon: Workflow, title: "Quality, performance & tools", skills: ["Code splitting", "Lazy loading", "React.memo", "useMemo", "useCallback", "Git", "GitHub", "Postman", "Jira", "CI/CD (Basic)", "Agile / Scrum"] },
];

const SkillsSection = () => (
  <section id="skills" className="portfolio-section">
    <div className="portfolio-container">
      <div className="mb-12 max-w-2xl">
        <span className="section-kicker">Tools of the trade</span>
        <h2 className="section-heading">The stack behind the work.</h2>
        <p className="section-copy mt-4">A practical toolkit spanning full-stack JavaScript, frontend architecture, API integration and performance-focused delivery.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {groups.map(({ icon: Icon, title, skills, emphasis }, index) => (
          <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * .08 }} viewport={{ once: true }} className={`skill-group ${emphasis ? "border-[var(--portfolio-accent)]/50 ring-1 ring-[var(--portfolio-accent)]/10" : ""}`}>
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--portfolio-accent-soft)] text-[var(--portfolio-accent)]"><Icon size={21} /></span>
              <h3 className="text-lg font-extrabold text-[var(--portfolio-ink)]">{title}</h3>
              {emphasis && <span className="ml-auto rounded-full bg-[var(--portfolio-accent-soft)] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[var(--portfolio-accent)]">Core</span>}
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => <span key={skill} className="portfolio-pill">{skill}</span>)}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;