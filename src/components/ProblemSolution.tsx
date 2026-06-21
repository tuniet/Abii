"use client";
import "@/styles/ProblemSoltion.css"

const PROBLEMS = [
  {
    title: "Batch-to-batch variability",
    body: "Hybridoma and polyclonal antibodies drift between lots because their identity is defined by a living biological source, not a sequence.",
  },
  {
    title: "Format inflexibility",
    body: "Need a rabbit IgG instead of a mouse IgG? You need a different supplier, a new validation, and hope the specificity matches.",
  },
  {
    title: "Wasted resources",
    body: "A significant fraction of irreproducible results in published literature trace back to antibody variability — a solvable problem.",
  },
];

const BULLETS = [
  "Sequence-defined: same construct, same antibody, every batch",
  "Modular Fc: swap species identity without touching the paratope",
  "Proprietary expression system for coordinated heavy and light chain production",
];

const FORMATS = ["Mouse IgG", "Rabbit IgG", "Human IgG"];

/* Antibody SVG with colour-coded Fab/Fc */
function AntibodyDiagram({ activeFormat }: { activeFormat: string }) {
  const fcColor =
    activeFormat === "Mouse IgG"
      ? "#888ea8"
      : activeFormat === "Rabbit IgG"
      ? "#35c1de"
      : "#0e4dab";

  return (
    <svg viewBox="0 0 340 300" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "auto" }}>
      {/* Fc region — colour changes with format */}
      <ellipse cx="170" cy="234" rx="28" ry="42" fill={fcColor} opacity="0.85" style={{ transition: "fill 0.4s" }} />
      <ellipse cx="154" cy="220" rx="20" ry="32" fill={fcColor} opacity="0.55" style={{ transition: "fill 0.4s" }} />
      <ellipse cx="186" cy="220" rx="20" ry="32" fill={fcColor} opacity="0.55" style={{ transition: "fill 0.4s" }} />

      {/* Hinge */}
      <rect x="156" y="178" width="28" height="22" rx="6" fill="rgba(255,255,255,0.15)" />

      {/* Fab arms — always cyan (the binder stays the same) */}
      <g transform="rotate(-38 170 178)">
        <ellipse cx="122" cy="128" rx="22" ry="36" fill="#35c1de" opacity="0.9" />
        <ellipse cx="110" cy="114" rx="15" ry="26" fill="#35c1de" opacity="0.6" />
      </g>
      <g transform="rotate(38 170 178)">
        <ellipse cx="218" cy="128" rx="22" ry="36" fill="#35c1de" opacity="0.9" />
        <ellipse cx="230" cy="114" rx="15" ry="26" fill="#35c1de" opacity="0.6" />
      </g>

      {/* Antigen binding tips */}
      <circle cx="94" cy="68" r="11" fill="#35c1de" opacity="0.95" />
      <circle cx="94" cy="68" r="6" fill="white" opacity="0.3" />
      <circle cx="246" cy="68" r="11" fill="#35c1de" opacity="0.95" />
      <circle cx="246" cy="68" r="6" fill="white" opacity="0.3" />

      {/* Labels */}
      <text x="260" y="72" fill="rgba(255,255,255,0.45)" fontSize="11" fontFamily="Inter,sans-serif">Fab (binder)</text>
      <text x="207" y="248" fill="rgba(255,255,255,0.45)" fontSize="11" fontFamily="Inter,sans-serif">Fc region</text>

      {/* Divider line */}
      <line x1="140" y1="184" x2="200" y2="184" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="4 3" />
      <text x="204" y="188" fill="rgba(255,255,255,0.28)" fontSize="10" fontFamily="Inter,sans-serif">modular</text>
    </svg>
  );
}

import { useState } from "react";

export default function ProblemSolution() {
  const [activeFormat, setActiveFormat] = useState("Mouse IgG");

  return (
    <>

      {/* PROBLEM */}
      <section className="problem-section">
        <div className="section-inner">
          <div className="section-eyebrow">The Problem</div>
          <h2 className="section-title">
            Antibody reproducibility<br />
            <em>is broken</em>
          </h2>
          <div className="problem-grid">
            {PROBLEMS.map((p) => (
              <div className="problem-card" key={p.title}>
                <div className="problem-card-accent" />
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="solution-section">
        <div className="solution-inner">
          <div>
            <div className="section-eyebrow">Our Solution</div>
            <h2 className="section-title">The <em>Abii</em> Platform</h2>
            <p style={{ fontSize: "15px", lineHeight: "1.72", color: "var(--abii-text)", fontWeight: 300, maxWidth: "480px" }}>
              Abii separates the antigen-binding region (the binder) from the
              antibody's constant region (the Fc). The same validated binder can
              be rapidly reformatted into any IgG architecture without redesigning
              the production process.
            </p>
            <ul className="solution-bullets" style={{ listStyle: "none", padding: 0 }}>
              {BULLETS.map((b) => (
                <li className="solution-bullet" key={b}>
                  <span className="bullet-icon">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5l2.5 2.5L8 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <a href="#platform" className="btn-explore">
              Explore the Platform
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <div className="antibody-panel">
           <img alt="Antibody format carousel" loading="lazy" className="antibodygif" decoding="async" data-nimg="1" src="/media/antibody_carrusel.gif"/>
            <p className="diagram-caption">Engineered from the binder. Adapted to your experiment.</p>
          </div>
        </div>
      </section>
    </>
  );
}
