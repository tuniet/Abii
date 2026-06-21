"use client";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter:wght@300;400;500;600;700&display=swap');

  :root {
    --cyan: #35c1de;
    --abyss: #061629;
    --surface: rgba(255,255,255,0.04);
    --border: rgba(53,193,222,0.12);
    --text: rgba(255,255,255,0.68);
    --muted: rgba(255,255,255,0.38);
  }

  .legal-page { font-family: 'Inter', sans-serif; background: var(--abyss); color: #fff; }

  .page-hero {
    background: linear-gradient(135deg, var(--abyss) 0%, #0b2b6b 60%, #0d3580 100%);
    padding: 10rem 5vw 5rem; text-align: center;
    position: relative; overflow: hidden;
  }
  .page-hero::before {
    content: ''; position: absolute; inset: 0;
    background-image: linear-gradient(rgba(53,193,222,0.04) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(53,193,222,0.04) 1px, transparent 1px);
    background-size: 60px 60px; pointer-events: none;
  }
  .page-hero-inner { position: relative; z-index: 1; max-width: 680px; margin: 0 auto; }

  .eyebrow {
    display: inline-flex; align-items: center;
    background: rgba(53,193,222,0.1); border: 1px solid rgba(53,193,222,0.25);
    border-radius: 100px; padding: 5px 14px;
    font-size: 10px; font-weight: 600; letter-spacing: 0.15em;
    text-transform: uppercase; color: var(--cyan); margin-bottom: 1.25rem;
  }

  .page-title {
    font-family: 'DM Serif Display', serif;
    font-size: clamp(2rem, 4vw, 3rem);
    line-height: 1.1; letter-spacing: -0.02em;
    color: #fff; margin-bottom: 1rem; font-weight: 400;
  }
  .page-title em { font-style: italic; color: var(--cyan); }
  .page-date { font-size: 13px; color: var(--muted); }

  .legal-body {
    max-width: 780px; margin: 0 auto;
    padding: 5rem 5vw 7rem;
    display: flex; flex-direction: column; gap: 3rem;
  }

  .legal-section-title {
    font-family: 'DM Serif Display', serif;
    font-size: 1.3rem; font-weight: 400; color: #fff;
    margin-bottom: 1rem; padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 10px;
  }

  .legal-section-num {
    font-size: 10px; font-weight: 600; letter-spacing: 0.12em;
    color: var(--cyan); font-family: 'Inter', sans-serif; font-style: normal;
  }

  .legal-section p {
    font-size: 14px; line-height: 1.8;
    color: var(--text); font-weight: 300; margin-bottom: 0.85rem;
  }
  .legal-section p:last-child { margin-bottom: 0; }

  .legal-section ul {
    list-style: none; padding: 0; margin: 0.5rem 0 0.85rem;
    display: flex; flex-direction: column; gap: 8px;
  }
  .legal-section ul li {
    font-size: 14px; line-height: 1.7;
    color: var(--text); font-weight: 300;
    display: flex; align-items: flex-start; gap: 10px;
  }
  .legal-section ul li::before {
    content: ''; flex-shrink: 0;
    width: 4px; height: 4px; border-radius: 50%;
    background: var(--cyan); margin-top: 9px; opacity: 0.7;
  }

  .legal-highlight {
    background: var(--surface);
    border: 1px solid var(--border);
    border-left: 2px solid var(--cyan);
    border-radius: 0 10px 10px 0;
    padding: 1.25rem 1.5rem;
    font-size: 14px; line-height: 1.75;
    color: var(--text); font-weight: 300;
  }

  .legal-warning {
    background: rgba(220, 100, 60, 0.06);
    border: 1px solid rgba(220, 100, 60, 0.2);
    border-left: 2px solid rgba(220, 100, 60, 0.6);
    border-radius: 0 10px 10px 0;
    padding: 1.25rem 1.5rem;
    font-size: 14px; line-height: 1.75;
    color: rgba(255,255,255,0.6); font-weight: 300;
  }

  .legal-contact {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 14px; padding: 2rem;
    display: flex; flex-direction: column; gap: 6px;
  }
  .legal-contact-title { font-size: 13px; font-weight: 600; color: #fff; margin-bottom: 4px; }
  .legal-contact a { color: var(--cyan); text-decoration: none; font-size: 14px; }
  .legal-contact p { font-size: 14px; color: var(--text); font-weight: 300; margin: 0; }
`;

export default function TermsPage() {
  return (
    <>
      <style>{styles}</style>
      <div className="legal-page">

        <section className="page-hero">
          <div className="page-hero-inner">
            <div className="eyebrow">Legal</div>
            <h1 className="page-title">Terms of <em>Service</em></h1>
            <p className="page-date">Last updated: June 2026</p>
          </div>
        </section>

        <div className="legal-body">

          <div className="legal-highlight">
            These Terms of Service govern your use of the Abii website
            (abiibiotech.com) and any services provided by Abii. By accessing
            our website or submitting a pilot request, you agree to these terms.
            If you do not agree, please do not use our services.
          </div>

          <div className="legal-section">
            <div className="legal-section-title">
              <span className="legal-section-num">01</span>
              About Abii
            </div>
            <p>
              Abii is an early-stage deeptech company based at DTU Skylab,
              Kongens Lyngby, Denmark. We develop and provide sequence-defined,
              format-flexible recombinant antibody services for research institutions
              and life science companies.
            </p>
          </div>

          <div className="legal-section">
            <div className="legal-section-title">
              <span className="legal-section-num">02</span>
              Use of the Website
            </div>
            <p>You agree to use this website only for lawful purposes. You must not:</p>
            <ul>
              <li>Use the site in any way that violates applicable local, national, or international laws</li>
              <li>Attempt to gain unauthorised access to any part of our systems</li>
              <li>Transmit unsolicited commercial communications</li>
              <li>Reproduce or redistribute our content without written permission</li>
            </ul>
          </div>

          <div className="legal-section">
            <div className="legal-section-title">
              <span className="legal-section-num">03</span>
              Pilot Service Agreements
            </div>
            <p>
              Submitting a pilot request through our website does not constitute a
              binding agreement. Pilot service agreements are formalised separately
              through a signed contract between Abii and the requesting party.
            </p>
            <p>
              All deliverables, timelines, pricing, and intellectual property
              arrangements are governed exclusively by the terms of that signed
              agreement. Nothing on this website constitutes a warranty or
              guarantee of results.
            </p>
          </div>

          <div className="legal-section">
            <div className="legal-section-title">
              <span className="legal-section-num">04</span>
              Intellectual Property
            </div>
            <p>
              All content on this website — including text, graphics, logos, and
              technical descriptions — is the property of Abii and is protected
              by applicable intellectual property laws.
            </p>
            <p>
              Our proprietary expression system, modular antibody architecture,
              and related technologies are trade secrets and/or the subject of
              pending intellectual property protection. Unauthorised use,
              reproduction, or reverse engineering is strictly prohibited.
            </p>
          </div>

          <div className="legal-section">
            <div className="legal-section-title">
              <span className="legal-section-num">05</span>
              Confidentiality
            </div>
            <p>
              Any scientific, technical, or commercial information shared with Abii
              through our contact form or in the course of a pilot discussion will
              be treated as confidential. We will not disclose such information to
              third parties without your prior written consent.
            </p>
            <p>
              We expect the same in return — any non-public information Abii shares
              with prospective partners should be treated with equivalent care.
            </p>
          </div>

          <div className="legal-section">
            <div className="legal-section-title">
              <span className="legal-section-num">06</span>
              Disclaimer of Warranties
            </div>
            <div className="legal-warning">
              This website and its contents are provided "as is" without warranties
              of any kind, express or implied. Abii does not warrant that the website
              will be uninterrupted, error-free, or free of viruses. Scientific
              descriptions are provided for informational purposes and do not
              constitute a guarantee of experimental outcomes.
            </div>
          </div>

          <div className="legal-section">
            <div className="legal-section-title">
              <span className="legal-section-num">07</span>
              Limitation of Liability
            </div>
            <p>
              To the fullest extent permitted by law, Abii shall not be liable for
              any indirect, incidental, or consequential damages arising from your
              use of this website or reliance on its content.
            </p>
          </div>

          <div className="legal-section">
            <div className="legal-section-title">
              <span className="legal-section-num">08</span>
              Governing Law
            </div>
            <p>
              These terms are governed by the laws of Denmark. Any disputes arising
              from these terms or your use of our website shall be subject to the
              exclusive jurisdiction of the Danish courts.
            </p>
          </div>

          <div className="legal-section">
            <div className="legal-section-title">
              <span className="legal-section-num">09</span>
              Changes to These Terms
            </div>
            <p>
              We reserve the right to update these terms at any time. Changes will
              be posted on this page with an updated date. Continued use of the
              website after changes constitutes acceptance of the revised terms.
            </p>
          </div>

          <div className="legal-contact">
            <div className="legal-contact-title">Questions about these terms?</div>
            <p>Reach us at:</p>
            <a href="mailto:abiibiotech@gmail.com">abiibiotech@gmail.com</a>
            <p style={{marginTop:"4px"}}>DTU Skylab, Kongens Lyngby, Denmark</p>
          </div>

        </div>
      </div>
    </>
  );
}
