"use client";
import "@/styles/Footer.css"
import Link from "next/link";

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-inner">

          {/* TOP */}
          <div className="footer-top">

            {/* Brand */}
            <div className="footer-brand">
              <Link href="/" className="footer-logo">
                ab<span>ii</span>
              </Link>
              <p className="footer-tagline">
                Sequence-defined, format-flexible recombinant antibodies.
                Engineered from the binder. Adapted to your experiment.
              </p>
              <a href="mailto:abiibiotech@gmail.com" className="footer-contact-link">
                abiibiotech@gmail.com
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M2 6.5h9M7 2.5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <div className="footer-badge">
                <span className="footer-badge-dot" />
                Accepting pilot agreements
              </div>
            </div>

            {/* Platform */}
            <div>
              <div className="footer-col-title">Platform</div>
              <ul className="footer-links">
                <li><Link href="/platform">How it works</Link></li>
                <li><Link href="/platform#pillars">Sequence-defined production</Link></li>
                <li><Link href="/platform#pillars">Modular Fc region</Link></li>
                <li><Link href="/platform#milestones">2026 Roadmap</Link></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <div className="footer-col-title">Company</div>
              <ul className="footer-links">
                <li><Link href="/about">Who we are</Link></li>
                <li><Link href="/about#mission">Our mission</Link></li>
                <li><Link href="/about#team">The founders</Link></li>
                <li><Link href="/contact">Get in touch</Link></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <div className="footer-col-title">Info</div>
              <ul className="footer-links">
                <li><Link href="/contact">Request a pilot</Link></li>
                <li><a href="mailto:abiibiotech@gmail.com">Email us</a></li>
                <li>
                  <a href="https://www.skylab.dtu.dk/" target="_blank" rel="noreferrer">
                    DTU Skylab
                  </a>
                </li>
              </ul>
            </div>

          </div>

          {/* CTA STRIP */}
          <div className="footer-cta">
            <div className="footer-cta-text">
              <div className="footer-cta-title">
                Ready to reformat <em>your antibodies?</em>
              </div>
              <p className="footer-cta-sub">
                Tell us your target — we'll get back within 48 hours.
              </p>
            </div>
            <Link href="/contact" className="btn-cta">
              Request a Pilot
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>

          {/* BOTTOM */}
          <div className="footer-bottom">
            <span className="footer-copy">
              © 2026 Abii. All rights reserved.
            </span>
            <div className="footer-location">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 1a3.5 3.5 0 0 1 3.5 3.5C9.5 7.5 6 11 6 11S2.5 7.5 2.5 4.5A3.5 3.5 0 0 1 6 1z" stroke="currentColor" strokeWidth="1.2"/>
                <circle cx="6" cy="4.5" r="1" fill="currentColor"/>
              </svg>
              DTU Skylab, Kongens Lyngby, Denmark
            </div>
            <ul className="footer-bottom-links">
              <li><Link href="/privacy">Privacy</Link></li>
              <li><Link href="/terms">Terms</Link></li>
            </ul>
          </div>

        </div>
      </footer>
    </>
  );
}
