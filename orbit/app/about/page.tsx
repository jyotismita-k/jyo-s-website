import Link from "next/link";
import { biographyParagraphs } from "../lib/siteData";

const experienceSnapshot = [
  "Senior Advisor, Commercial AI and Innovation - UK Government",
  "Fellow, Data and Artificial Intelligence - United Nations CRAF'd",
  "Programme Management and Policy Governance - The Law Society",
  "Policy Institute Scholar - Google Government Affairs and Public Policy",
];

export default function AboutPage() {
  return (
    <main className="section">
      <div className="container two-column">
        <section>
          <p className="section-kicker">About</p>
          <h1 className="page-title">Strategy with policy depth, operational focus, and global perspective</h1>
          <div className="stack">
            {biographyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="cta-row">
            <a
              className="btn btn-secondary"
              href="https://www.linkedin.com/in/jyotismita-khataniar-71b1021a0"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn profile
            </a>
            <Link className="btn btn-primary" href="/contact">
              Work with me
            </Link>
          </div>
        </section>
        <aside className="process-card">
          <p className="card-title">Experience snapshot</p>
          <ul className="checklist">
            {experienceSnapshot.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </div>
    </main>
  );
}
