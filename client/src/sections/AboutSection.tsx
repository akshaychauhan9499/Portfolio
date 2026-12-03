import { motion } from "framer-motion";
import { Code2, Gauge, Layers3 } from "lucide-react";

const highlights = [
  { icon: Code2, title: "Product-minded engineering", text: "Building reusable React applications and connecting interfaces to dependable API workflows." },
  { icon: Gauge, title: "Performance with purpose", text: "Improved UI load and rendering time by 30% through code splitting, lazy loading and memoization." },
  { icon: Layers3, title: "Reusable systems", text: "Created a shared component library that reduced new-feature development time by 40% across 5+ applications." },
];

const AboutSection = () => (
  <section id="about" className="portfolio-section portfolio-section-alt">
    <div className="portfolio-container">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <span className="section-kicker">A little about me</span>
        <div className="mt-4 grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <h2 className="section-heading">Engineering useful products, not just screens.</h2>
            <p className="section-copy mt-6 text-base">
              I'm a Gurgaon-based software developer with 4+ years of experience building React.js web applications and React Native mobile apps across education, HR, healthcare and workflow products.
            </p>
            <p className="section-copy mt-4 text-base">
              My strongest experience is in frontend engineering, API integration and building maintainable application workflows. I also work across the MERN stack — MongoDB, Express.js, React.js and Node.js — and enjoy taking a feature from its user experience through to its data and API requirements.
            </p>
            <p className="section-copy mt-4 text-base">
              I value clear communication, reusable code and measurable outcomes. I collaborate with designers and cross-functional teams through Agile/Scrum, Figma handoff, Jira and GitHub workflows.
            </p>
          </div>
          <div className="grid gap-4">
            {highlights.map(({ icon: Icon, title, text }, index) => (
              <motion.div key={title} initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: index * .08 }} viewport={{ once: true }} className="portfolio-card flex gap-5 p-6">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[var(--portfolio-accent-soft)] text-[var(--portfolio-accent)]"><Icon size={22} /></div>
                <div><h3 className="text-lg font-extrabold text-[var(--portfolio-ink)]">{title}</h3><p className="section-copy mt-2 text-sm">{text}</p></div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default AboutSection;