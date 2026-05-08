import Link from "next/link";
import { caseStudies, serviceAreas } from "./lib/siteData";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Policy. Innovation. Strategic Clarity.</p>
            <h1>
              Jyotismita Khataniar
              <span>Consultant for AI Governance, Public Policy, and Risk</span>
            </h1>
            <p className="lead">
              I help organizations navigate the intersection of technology,
              regulation, and geopolitical complexity with clear strategy,
              practical governance, and execution-focused advisory support.
            </p>
            <div className="cta-row">
              <Link className="btn btn-primary" href="/contact">
                Book a consultation
              </Link>
              <a
                className="btn btn-secondary"
                href="https://www.linkedin.com/in/jyotismita-khataniar-71b1021a0"
                target="_blank"
                rel="noreferrer"
              >
                View LinkedIn
              </a>
            </div>
          </div>
          <aside className="hero-card">
            <p className="card-title">How I can help</p>
            <ul>
              {serviceAreas.map((service) => (
                <li key={service.title}>{service.title}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="section-kicker">Case Studies</p>
          <h2>Sample project blocks aligned to consulting outcomes</h2>
          <div className="experience-grid case-grid">
            {caseStudies.map((item) => (
              <article className="card case-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>
                  <strong>Context:</strong> {item.context}
                </p>
                <p>
                  <strong>Impact:</strong> {item.impact}
                </p>
              </article>
            ))}
          </div>
          <div className="section-cta">
            <Link className="btn btn-secondary" href="/services">
              Explore all services
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-accent">
        <div className="container intro-card">
          <p className="section-kicker">Working Model</p>
          <h2>Flexible support for short-term projects and long-term advisory retainers</h2>
          <p>
            Engagements can include strategic diagnostics, policy and governance design, executive
            briefings, stakeholder strategy, and implementation support. I work independently and with
            client teams to move complex priorities into practical action.
          </p>
          <div className="cta-row">
            <Link className="btn btn-primary" href="/about">
              Learn more about me
            </Link>
            <Link className="btn btn-secondary" href="/contact">
              Start your inquiry
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-strip">
          <div>
            <p className="section-kicker">Let&apos;s work together</p>
            <h2>Need strategic support on AI, policy, or risk?</h2>
            <p>
              Available for consulting, advisory retainers, and project-based
              engagements across public policy, technology governance, and
              geopolitical risk strategy.
            </p>
          </div>
          <Link className="btn btn-primary" href="/contact">
            Start a conversation
          </Link>
        </div>
      </section>
    </main>
  );
}
