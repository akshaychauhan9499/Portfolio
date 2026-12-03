import { motion } from "framer-motion";
import { ArrowUpRight, BriefcaseBusiness, ClipboardCheck, GraduationCap, HeartPulse, Smartphone, Workflow } from "lucide-react";

const projects = [
  {
    number: "01", title: "School ERP Administration Platform", category: "Education · Web application",
    description: "A multi-module school administration platform covering admissions, certificate approvals, program management and data operations on a shared React/Vite codebase.",
    impact: "500+ daily admission users · 30% fewer data-entry errors",
    contribution: "Built multi-step admission workflows with validation, Redux state, role-gated views and live REST API status tracking. Improved approval screens, program edit forms, reusable confirmation modals and large data tables.",
    stack: ["React.js", "Vite", "Redux", "REST APIs", "RBAC"], icon: GraduationCap,
  },
  {
    number: "02", title: "HR Assessment Platform", category: "Human resources · Web application",
    description: "A hiring platform designed to streamline candidate assessment and evaluator decision-making.",
    impact: "25% improvement in hiring efficiency",
    contribution: "Developed dynamic candidate forms, live evaluator dashboards and an automatic score-ranking feature to make evaluation workflows clearer and faster.",
    stack: ["React.js", "Redux", "REST APIs", "Dashboards"], icon: ClipboardCheck,
  },
  {
    number: "03", title: "CRC-WB Requirement Management Portal", category: "Healthcare · Web application",
    description: "A responsive portal for hospital managers and doctors to route requirements and monitor operational performance.",
    impact: "200+ daily active users",
    contribution: "Built role-based requirement routing, live alerts and performance analytics for healthcare teams.",
    stack: ["React.js", "REST APIs", "Notifications", "Analytics"], icon: HeartPulse,
  },
  {
    number: "04", title: "Smart Workflow — Task Management", category: "Workflow · Internal product",
    description: "An internal task assignment and tracking tool that gives teams visibility into work and progress.",
    impact: "20% improvement in team productivity",
    contribution: "Developed task assignment and tracking experiences with live updates, push notifications and team dashboards.",
    stack: ["React.js", "Redux", "Notifications", "Reporting"], icon: Workflow,
  },
  {
    number: "05", title: "Parent Application", category: "Mobile · iOS & Android",
    description: "A mobile application that helps parents follow student progress, attendance and school notifications.",
    impact: "Released on Apple App Store and Google Play Store",
    contribution: "Worked on the mobile application experience and REST API-connected flows, including secure login and parent-facing student information.",
    stack: ["React Native", "REST APIs", "Secure authentication"], icon: Smartphone,
  },
  {
    number: "06", title: "H&R Automation", category: "HR operations · Workflow automation",
    description: "An automation initiative for HR onboarding, approvals and report generation across multiple departments.",
    impact: "35% less administrative effort across 4 departments",
    contribution: "Automated repetitive onboarding, approval and reporting workflows, reducing manual data entry across four departments.",
    stack: ["JavaScript", "REST APIs", "Workflow automation", "Reporting"], icon: BriefcaseBusiness,
  },
];

const ProjectsSection = () => (
  <section id="projects" className="portfolio-section">
    <div className="portfolio-container">
      <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <span className="section-kicker">Selected work</span>
          <h2 className="section-heading">Real products. Measurable outcomes.</h2>
          <p className="section-copy mt-4">A selection of platforms and workflows I've helped build across education, HR, healthcare and mobile.</p>
        </div>
        <a href="https://github.com/akshaychauhan9499" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-[var(--portfolio-accent)] hover:underline">More on GitHub <ArrowUpRight size={17} /></a>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map(({ number, title, category, description, impact, contribution, stack, icon: Icon }, index) => (
          <motion.article key={number} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * .05 }} viewport={{ once: true }} className="project-card flex h-full flex-col p-6 md:p-7">
            <div className="mb-6 flex items-center justify-between">
              <span className="project-index">PROJECT / {number}</span>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--portfolio-accent-soft)] text-[var(--portfolio-accent)]"><Icon size={21} /></span>
            </div>
            <p className="text-[11px] font-bold uppercase tracking-[.14em] text-[var(--portfolio-muted)]">{category}</p>
            <h3 className="mt-2 text-xl font-extrabold text-[var(--portfolio-ink)]">{title}</h3>
            <p className="section-copy mt-3 text-sm">{description}</p>
            <div className="mt-5 rounded-xl bg-[var(--portfolio-accent-soft)] px-4 py-3 text-sm font-bold leading-6 text-[var(--portfolio-accent)]">{impact}</div>
            <p className="mt-5 text-sm leading-7 text-[var(--portfolio-muted)]">{contribution}</p>
            <div className="mt-auto flex flex-wrap gap-2 pt-6">
              {stack.map((tech) => <span key={tech} className="portfolio-pill">{tech}</span>)}
            </div>
          </motion.article>
        ))}
      </div>
      <p className="mt-6 text-xs text-[var(--portfolio-muted)]">Project descriptions summarize my contributions as listed in my resume. Client code and private project URLs are not published here.</p>
    </div>
  </section>
);

export default ProjectsSection;