import Link from "next/link";
import { serviceAreas } from "../lib/siteData";

export default function ServicesPage() {
  return (
    <main className="section">
      <div className="container">
        <p className="section-kicker">Services</p>
        <h1 className="page-title">Consulting services tailored to high-stakes policy and innovation work</h1>
        <p className="page-lead">
          I provide strategic advisory support across AI governance, public affairs, geopolitical risk,
          and institution-facing policy delivery.
        </p>
        <div className="service-grid">
          {serviceAreas.map((service) => (
            <article className="card service-card" key={service.title}>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
        <div className="section-cta">
          <Link className="btn btn-primary" href="/contact">
            Discuss your project
          </Link>
        </div>
      </div>
    </main>
  );
}
