"use client";
import "@/styles/Platform.css"

const PILLARS = [
  {
    num: "01",
    title: "Sequence-Defined Production",
    body: "Every antibody is produced from a proprietary genetic platform. No hybridoma or animal-derived step. The identity of each antibody is fixed at the DNA level — same construct, same antibody, batch after batch.",
    badge: "Expression in industry relevant environments",
  },
  {
    num: "02",
    title: "Modular Constant Region",
    body: "Abii's constructs separate the variable domains from the constant region. Changing the Fc changes which secondary antibody will detect it, without touching the paratope or the VH-VL interface.",
    badge: "Same binder in any format",
  },
  {
    num: "03",
    title: "Proprietary Expression System",
    body: "A proprietary expression architecture drives coordinated production of the heavy and light chains from a single modular construct, enabling efficient and reproducible antibody assembly.",
    badge: "Under experimental validation (2026)",
  },
];

const MILESTONES = [
  {
    date: "August 2026",
    status: "progress",
    statusLabel: "In progress",
    title: "Milestone 1: Expression System Validation",
    body: "Validate our proprietary expression architecture using several reporter systems in HEK293T and CHO cell lines, confirming correct and efficient chain assembly.",
  },
  {
    date: "September 2026",
    status: "planned",
    statusLabel: "Planned",
    title: "Milestone 2: First Antibody by Transient Expression",
    body: "Apply our validated expression system to a full antibody construct and confirm entire and functional antibody production by ELISA and western blot.",
  },
  {
    date: "November 2026",
    status: "planned",
    statusLabel: "Planned",
    title: "Milestone 3: Landing Pad Validation in Yeast",
    body: "Construct and validate the modular landing pad system in S. cerevisiae as a BSL-1 proxy. Confirm integration by NGS and bridge to mammalian expression in CHO/HEK293T cells.",
  },
];

export default function PlatformPage() {
  return (
    <>
      <div className="platform-page">

        <section className="page-hero">
          <div className="page-hero-inner">
            <div className="eyebrow">Technology</div>
            <h1 className="page-title">The <em>Abii</em> Platform</h1>
            <p className="page-subtitle">
              Three technical innovations working together to deliver
              sequence-defined, format-flexible recombinant antibodies.
            </p>
          </div>
        </section>

        <section className="how-section" id="pillars">
          <h2 className="section-title">How Abii Antibodies <em>Work</em></h2>
          <p className="section-sub">
            Traditional antibody production treats each product as unique. Abii
            treats the binder as a permanent asset and the constant region as a
            configurable parameter.
          </p>
          <div className="pillars-grid">
            {PILLARS.map((p) => (
              <div className="pillar-card" key={p.num}>
                <div className="pillar-num">{p.num}</div>
                <div className="pillar-title">{p.title}</div>
                <p className="pillar-body">{p.body}</p>
                <div className="pillar-badge">{p.badge}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="milestones-section" id="milestones">
          <div className="milestones-inner">
            <div className="section-header">
              <div className="eyebrow">2026 Roadmap</div>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                Technical <em>Milestones</em>
              </h2>
            </div>
            <div className="milestones-list">
              {MILESTONES.map((m) => (
                <div className="milestone-item" key={m.title}>
                  <div className="milestone-meta">
                    <span className="milestone-date">{m.date}</span>
                    <span className={`milestone-status ${m.status}`}>
                      {m.statusLabel}
                    </span>
                  </div>
                  <div>
                    <div className="milestone-title">{m.title}</div>
                    <p className="milestone-body">{m.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
