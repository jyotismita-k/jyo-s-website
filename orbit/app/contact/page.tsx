import ContactForm from "../components/ContactForm";

export default function ContactPage() {
  return (
    <main className="section">
      <div className="container two-column">
        <section>
          <p className="section-kicker">Contact</p>
          <h1 className="page-title">Let&apos;s discuss your consulting brief</h1>
          <p className="page-lead">
            Share your challenge, timelines, and desired outcomes. I typically respond with next steps
            and availability for a discovery call.
          </p>
          <div className="contact-details">
            <p>
              <strong>Email:</strong>{" "}
              <a href="mailto:jyotismita.khataniar@gmail.com">jyotismita.khataniar@gmail.com</a>
            </p>
            <p>
              <strong>Location:</strong> London, United Kingdom
            </p>
          </div>
        </section>
        <aside className="card form-card">
          <ContactForm />
        </aside>
      </div>
    </main>
  );
}
