import { motion } from "framer-motion";
import { ArrowDownRight, Database, Layers3, Server, ShieldCheck } from "lucide-react";

const layers = [
  { icon: Layers3, title: "Frontend", tech: "React.js", detail: "Responsive service discovery and booking experiences, with reusable UI and API-driven data." },
  { icon: Server, title: "Backend", tech: "Node.js · Express.js", detail: "REST API structure with separated routes, controllers, middleware and models." },
  { icon: Database, title: "Data layer", tech: "PostgreSQL · Sequelize", detail: "Relational data modelling and ORM relationships for categories, providers, services and bookings." },
  { icon: ShieldCheck, title: "Identity & trust", tech: "OTP-based enquiry verification", detail: "Guest enquiry verification is part of the planned customer onboarding workflow." },
];

const EazeDayCaseStudy = () => (
  <section id="eazeday" className="portfolio-section">
    <div className="portfolio-container">
      <div className="mb-12 max-w-3xl">
        <span className="section-kicker">Featured full-stack build</span>
        <h2 className="section-heading">EazeDay — bringing local services into one place.</h2>
        <p className="section-copy mt-5 text-base">
          EazeDay is my personal full-stack product project focused on making it easier to discover local service providers and manage service bookings. It is being developed as a practical end-to-end application rather than a standalone UI demo.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {["Personal project", "In development", "Full-stack JavaScript"].map((tag) => <span key={tag} className="portfolio-pill">{tag}</span>)}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_.9fr]">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="portfolio-card p-6 md:p-8">
          <p className="project-index">01 / PRODUCT PROBLEM</p>
          <h3 className="mt-3 text-2xl font-extrabold text-[var(--portfolio-ink)]">From fragmented discovery to a connected service journey.</h3>
          <p className="section-copy mt-4 text-sm leading-7">
            The product is designed around customers finding a relevant service, exploring provider offerings and moving toward a booking or enquiry. The data model separates categories, provider profiles and individual services so the product can grow without treating every listing as the same entity.
          </p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-[var(--portfolio-accent-soft)] p-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--portfolio-accent)]">Customer journey</p>
              <p className="mt-2 text-sm font-semibold leading-6 text-[var(--portfolio-ink)]">Discover → Compare → Enquire / Book</p>
            </div>
            <div className="rounded-xl bg-[var(--portfolio-bg)] p-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--portfolio-muted)]">Provider journey</p>
              <p className="mt-2 text-sm font-semibold leading-6 text-[var(--portfolio-ink)]">Profile → Services → Availability</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, delay: .08 }} className="portfolio-card p-6 md:p-8">
          <p className="project-index">02 / APPLICATION ARCHITECTURE</p>
          <h3 className="mt-3 text-xl font-extrabold text-[var(--portfolio-ink)]">A clear separation of responsibilities.</h3>
          <div className="mt-6 grid gap-4">
            {layers.map(({ icon: Icon, title, tech, detail }) => (
              <div key={title} className="flex gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--portfolio-accent-soft)] text-[var(--portfolio-accent)]"><Icon size={19} /></span>
                <div><p className="text-sm font-extrabold text-[var(--portfolio-ink)]">{title} <span className="font-semibold text-[var(--portfolio-accent)]">· {tech}</span></p><p className="section-copy mt-1 text-xs leading-6">{detail}</p></div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div className="portfolio-card p-6">
          <p className="project-index">03 / DOMAIN MODEL</p>
          <h3 className="mt-3 text-lg font-extrabold text-[var(--portfolio-ink)]">Core entities being modelled</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Category", "ServiceMaster / Provider", "Service", "ServiceTimeSlot", "Booking", "Enquiry", "OTPVerification"].map((item) => <span key={item} className="portfolio-pill">{item}</span>)}
          </div>
          <p className="section-copy mt-4 text-xs leading-6">The model separates provider-level information from bookable services and their time slots. Booking and enquiry workflows are distinct so customers can express interest before completing a booking.</p>
        </div>
        <div className="portfolio-card p-6">
          <p className="project-index">04 / ENGINEERING FOCUS</p>
          <h3 className="mt-3 text-lg font-extrabold text-[var(--portfolio-ink)]">What this project demonstrates</h3>
          <ul className="section-copy mt-4 space-y-2 text-sm leading-7">
            <li>• Designing relational entities and Sequelize associations.</li>
            <li>• Building REST endpoints with Express route/controller separation.</li>
            <li>• Connecting React UI flows to backend APIs.</li>
            <li>• Thinking through verification, availability and booking states.</li>
          </ul>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--portfolio-line)] bg-[var(--portfolio-accent-soft)] p-5">
        <div><p className="font-extrabold text-[var(--portfolio-ink)]">Follow the project source</p><p className="mt-1 text-xs text-[var(--portfolio-muted)]">Frontend and backend repositories are maintained separately.</p></div>
        <a href="https://github.com/akshaychauhan9499" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-extrabold text-[var(--portfolio-accent)] hover:underline">GitHub profile <ArrowDownRight size={16} /></a>
      </div>
    </div>
  </section>
);

export default EazeDayCaseStudy;
