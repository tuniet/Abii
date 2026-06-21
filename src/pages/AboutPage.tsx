"use client";
import "@/styles/About.css"

const FACTS = [
  { label: "Founded", value: "2026" },
  { label: "Location", value: "DTU Skylab, Kongens Lyngby, Denmark" },
  { label: "Stage", value: "Early-stage deeptech" },
  { label: "First pilot", value: "Signed Feb 2026 — CEU San Pablo" },
];

const TEAM = [
  {
    initials: "A",
    name: "Antonio Asensio Martín",
    role: "Co-founder, Head of Technical Development",
    bio: "Antonio is completing his MSc in Engineering in Biotechnology. His background spans molecular biology, genetic engineering, and recombinant protein production. He is responsible for the design of the modular expression system, the landing pad strategy, and the experimental validation roadmap.",
  },
  {
    initials: "S",
    name: "Sara Izpura Luis",
    role: "Co-founder, Head of Business & Scientific Development",
    bio: "Sara holds a Master's degree in Advanced Therapies and works as a Research Assistant at Institute of Molecular Medicine (IMMA). Her scientific background in gene and cell therapies gives her a deep understanding of the regulatory and technical landscape for biological products. Sara leads the commercial and strategic development of Abii.",
  }
];

export default function AboutPage() {
  return (
    <>
      <div className="about-page">

        <section className="page-hero">
          <div className="page-hero-inner">
            <div className="eyebrow">About</div>
            <h1 className="page-title">Who We <em>Are</em></h1>
            <p className="page-subtitle">
              Abii is an early-stage deeptech startup based at DTU Skylab,
              Kongens Lyngby, Denmark. We are building the next generation
              of recombinant antibody production.
            </p>
          </div>
        </section>

        <section style={{ background: "var(--abyss)" }}>
          <div className="mission-section" id="mission">
            <div className="mission-body">
              <h2 className="mission-title">Our <em>Mission</em></h2>
              <p>
                The recombinant antibody market is large, growing, and structurally
                underserved at the intersection of sequence-defined reproducibility
                and format flexibility. Major players compete on catalogue size and
                brand recognition.
              </p>
              <p>
                Abii competes on a different axis: the same sequence-validated
                recombinant standard to deliver the same binder in the format the
                researcher needs, when they need it.
              </p>
              <p>
                The Abii platform treats the binder as a permanent asset and the
                constant region as a configurable parameter. For a research community
                that has spent decades struggling with antibody reproducibility,
                that is a meaningful offer.
              </p>
            </div>
            <div>
              <div className="key-facts">
                <div className="key-facts-title">Key facts</div>
                {FACTS.map((f) => (
                  <div className="fact-row" key={f.label}>
                    <div className="fact-label">{f.label}</div>
                    <div className="fact-value">{f.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="team-section" id="team">
          <div className="team-inner">
            <div className="section-header">
              <div className="eyebrow">Team</div>
              <h2 className="page-title" style={{ marginBottom: 0 }}>
                The <em>Founders</em>
              </h2>
            </div>
            <div className="team-grid">
              {TEAM.map((m) => (
                <div className="team-card" key={m.initials}>
                  <div className="team-avatar">{m.initials}</div>
                  <div className="team-name">{m.name}</div>
                  <div className="team-role">{m.role}</div>
                  <p className="team-bio">{m.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
