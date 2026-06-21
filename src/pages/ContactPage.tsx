"use client";
import { useState } from "react";
import "@/styles/Contact.css"

const WHY = [
  {
    title: "Sequence-defined quality",
    body: "Every antibody we produce comes from fully sequenced plasmid constructs. Same construct. Same antibody. Every batch.",
  },
  {
    title: "Format flexibility",
    body: "Order the same binder in mouse IgG, rabbit IgG, or any other Fc format — same specificity, different format.",
  },
  {
    title: "Fast turnaround",
    body: "Lean, purpose-built production platform. No catalogue waiting, direct service for your specific need.",
  },
  {
    title: "Competitive pricing",
    body: "Contact us to discuss pricing and volume options.",
  },
];

const OPTIONS = [
  "Select an option",
  "Pilot Service Agreement",
  "Custom Antibody Format",
  "Scientific Collaboration",
  "Investment / Funding",
  "Other",
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "",
    institution: "", interest: "", message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <div className="contact-page">

        <section className="page-hero">
          <div className="page-hero-inner">
            <div className="eyebrow">Contact</div>
            <h1 className="page-title">Get in <em>Touch</em></h1>
            <p className="page-subtitle">
              Interested in a pilot agreement, a scientific collaboration, or
              just want to learn more? We will get back to you within 48 hours.
            </p>
          </div>
        </section>

        <div className="contact-body">

          {/* FORM */}
          <div>
            <h2 className="form-title">Send us a <em>message</em></h2>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">First name</label>
                <input className="form-input" name="firstName" placeholder="Jane"
                  value={form.firstName} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Last name</label>
                <input className="form-input" name="lastName" placeholder="Smith"
                  value={form.lastName} onChange={handleChange} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" name="email" type="email"
                placeholder="jane@university.edu"
                value={form.email} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label className="form-label">Institution / Company</label>
              <input className="form-input" name="institution"
                placeholder="University of ..."
                value={form.institution} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label className="form-label">I am interested in...</label>
              <select className="form-select" name="interest"
                value={form.interest} onChange={handleChange}>
                {OPTIONS.map((o) => (
                  <option key={o} value={o === "Select an option" ? "" : o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea className="form-textarea" name="message"
                placeholder="Tell us about your target antigen, the formats you need, or any other details..."
                value={form.message} onChange={handleChange} />
            </div>

            <button
              className={`btn-submit${sent ? " sent" : ""}`}
              onClick={handleSubmit}
            >
              {sent ? "✓ Message sent — we'll be in touch" : "Send Message"}
            </button>
          </div>

          {/* RIGHT */}
          <div>
            <h2 className="why-title">Why work <em>with us?</em></h2>
            <div className="why-list">
              {WHY.map((w) => (
                <div className="why-item" key={w.title}>
                  <div className="why-bar" />
                  <div>
                    <div className="why-item-title">{w.title}</div>
                    <p className="why-item-body">{w.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="testimonial-card">
              <div className="testimonial-label">Our first pilot</div>
              <p className="testimonial-quote">
                "Abii's modular format concept addresses a genuine experimental
                need, the ability to get the same validated binder in different
                IgG architectures is something we have been missing."
              </p>
              <div className="testimonial-author">
                <strong>Prof. Estanislao Nistal Villán, Ph.D.</strong><br />
                Universidad CEU San Pablo, Spain
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
