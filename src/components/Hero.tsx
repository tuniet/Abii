"use client"
import React from "react";
import "../styles/Hero.css";
import Arrowright from "@/media//icons/arrowright.svg";
import Link from "next/link";

/* ─── types ──────────────────────────────────────────────── */
interface StatItem {
  value: string;
  label: string;
}

interface FormatItem {
  label: string;
}

interface AvatarItem {
  initials: string;
  bg: string;
}

/* ─── data ───────────────────────────────────────────────── */
const FORMATS: FormatItem[] = [
  { label: "IgG1" },
  { label: "IgG4" },
  { label: "Bispec" },
];

const STATS: StatItem[] = [
  { value: "+20", label: "Potential customers successfully engaged" },
  { value: "1", label: "Pilot service agreement signed" },
  { value: "3", label: "Technical milestones by Dec 2026" },
];

const AVATARS: AvatarItem[] = [
  { initials: "MR", bg: "#0e4dab" },
  { initials: "JL", bg: "#0a3a7a" },
  { initials: "AK", bg: "#0d5290" },
  { initials: "+4", bg: "#1a6b8a" },
];

/* ─── main component ─────────────────────────────────────── */
export default function Hero() {
  return (
    <>
      <section className="hero">
        <img src="/media/hero.jpg" alt="" className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-overlay-cyan" />

        <div className="hero-body fade-in fade-in-1">
          {/* LEFT */}
          <div className="hero-left">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Early-stage deeptech · DTU Skylab, Denmark
            </div>

            <h1 className="hero-title">
              Same Binder.<br />
              Any Format.<br />
              <em>Every Time.</em>
            </h1>

            <p className="hero-desc">
              A modular recombinant antibody platform separating the
              antigen-binding region from the constant region — reformat
              any antibody into any IgG format on demand.
            </p>

            <div className="hero-actions">
              <Link href="/contact" className="nav-cta">
                Request a Pilot
                <span className="btn-primary-arrow">
                  <Arrowright className="arrowcta" />
                </span>
              </Link>
              <a href="#platform" className="btn-ghost">
                Explore the platform <Arrowright className="arrowghost" />
              </a>
            </div>
          </div>
          </div>
          {/* BOTTOM STATS */}
          <div className="hero-stats">
            {STATS.map((stat, i) => (
              <React.Fragment key={stat.value}>
                {i > 0 && <div className="stat-divider" />}
                <div className="stat-item">
                  <div className="stat-number">
                    <span>{stat.value}</span>
                  </div>
                  <p className="stat-text">{stat.label}</p>
                </div>
              </React.Fragment>
            ))}
          </div>
          {/*SCROLL ICON*/}
          <div className="scroll-indicator">
            <span className="scroll-label">Scroll</span>
            <div className="scroll-arrow">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 3v10M3 9l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
      </section>
    </>
  );
}
