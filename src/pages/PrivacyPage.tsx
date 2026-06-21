"use client";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter:wght@300;400;500;600;700&display=swap');

  :root {
    --cyan: #35c1de;
    --abyss: #061629;
    --mid: #0b2347;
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

  /* BODY */
  .legal-body {
    max-width: 780px; margin: 0 auto;
    padding: 5rem 5vw 7rem;
    display: flex; flex-direction: column; gap: 3rem;
  }

  .legal-section {}

  .legal-section-title {
    font-family: 'DM Serif Display', serif;
    font-size: 1.3rem; font-weight: 400;
    color: #fff; margin-bottom: 1rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 10px;
  }

  .legal-section-num {
    font-size: 10px; font-weight: 600; letter-spacing: 0.12em;
    color: var(--cyan); font-family: 'Inter', sans-serif;
    font-style: normal;
  }

  .legal-section p {
    font-size: 14px; line-height: 1.8;
    color: var(--text); font-weight: 300;
    margin-bottom: 0.85rem;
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
    content: '';
    flex-shrink: 0;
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
    margin: 0.5rem 0;
  }

  .legal-contact {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px; padding: 2rem;
    display: flex; flex-direction: column; gap: 6px;
  }
  .legal-contact-title {
    font-size: 13px; font-weight: 600; color: #fff; margin-bottom: 4px;
  }
  .legal-contact a { color: var(--cyan); text-decoration: none; font-size: 14px; }
  .legal-contact p { font-size: 14px; color: var(--text); font-weight: 300; margin: 0; }
`;

export default function PrivacyPage() {
  return (
    <>
      <style>{styles}</style>
      <div className="legal-page">

        <section className="page-hero">
          <div className="page-hero-inner">
            <div className="eyebrow">Legal</div>
            <h1 className="page-title">Privacy <em>Policy</em></h1>
            <p className="page-date">Last updated: June 2026</p>
          </div>
        </section>

        <div className="legal-body">

          <div className="legal-highlight">
            Abii ("we", "us", "our") is an early-stage deeptech company based at DTU Skylab,
            Kongens Lyngby, Denmark. We are committed to protecting your personal data and
            being transparent about how we use it. This policy explains what we collect,
            why, and your rights under applicable law.
          </div>

          <div className="legal-section">
            <div className="legal-section-title">
              <span className="legal-section-num">01</span>
              Information We Collect
            </div>
            <p>When you interact with our website or contact us, we may collect the following:</p>
            <ul>
              <li>Name and email address submitted via our contact form</li>
              <li>Institution or company name</li>
              <li>Your stated interest (e.g. pilot agreement, collaboration)</li>
              <li>The content of messages you send us</li>
              <li>Basic usage data such as pages visited and time spent (anonymised)</li>
            </ul>
            <p>
              We do not collect payment information, and we do not use tracking cookies
              for advertising purposes.
            </p>
          </div>

          <div className="legal-section">
            <div className="legal-section-title">
              <span className="legal-section-num">02</span>
              How We Use Your Information
            </div>
            <p>We use the information you provide solely to:</p>
            <ul>
              <li>Respond to your enquiry or pilot request</li>
              <li>Evaluate scientific or commercial fit for a collaboration</li>
              <li>Send relevant follow-up communications you have consented to</li>
              <li>Improve the usability and content of our website</li>
            </ul>
            <p>
              We do not sell, rent, or trade your personal data to any third party.
            </p>
          </div>

          <div className="legal-section">
            <div className="legal-section-title">
              <span className="legal-section-num">03</span>
              Legal Basis for Processing
            </div>
            <p>
              Under GDPR, we process your data on the following legal bases:
            </p>
            <ul>
              <li><strong style={{color:"#fff",fontWeight:500}}>Legitimate interest</strong> — to respond to business and scientific enquiries</li>
              <li><strong style={{color:"#fff",fontWeight:500}}>Consent</strong> — where you have explicitly opted in to receive communications</li>
              <li><strong style={{color:"#fff",fontWeight:500}}>Contract</strong> — where processing is necessary to fulfil a pilot service agreement</li>
            </ul>
          </div>

          <div className="legal-section">
            <div className="legal-section-title">
              <span className="legal-section-num">04</span>
              Data Retention
            </div>
            <p>
              We retain contact form submissions for up to 24 months, or for the duration
              of an active collaboration. If no agreement is reached, data is deleted within
              6 months of last contact unless you request otherwise.
            </p>
            <p>
              You may request deletion of your data at any time by contacting us at the
              address below.
            </p>
          </div>

          <div className="legal-section">
            <div className="legal-section-title">
              <span className="legal-section-num">05</span>
              Your Rights
            </div>
            <p>Under GDPR, you have the right to:</p>
            <ul>
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data ("right to be forgotten")</li>
              <li>Object to or restrict certain processing activities</li>
              <li>Data portability — receive your data in a machine-readable format</li>
              <li>Lodge a complaint with the Danish Data Protection Agency (Datatilsynet)</li>
            </ul>
          </div>

          <div className="legal-section">
            <div className="legal-section-title">
              <span className="legal-section-num">06</span>
              Third-Party Services
            </div>
            <p>
              Our website may use minimal third-party services for hosting and analytics.
              Any such services are selected for their compliance with GDPR and their
              commitment to data minimisation. We do not use Google Analytics or
              advertising platforms.
            </p>
          </div>

          <div className="legal-section">
            <div className="legal-section-title">
              <span className="legal-section-num">07</span>
              Changes to This Policy
            </div>
            <p>
              We may update this policy as our services evolve. Any material changes will
              be communicated via the website with an updated "last modified" date at the top
              of this page.
            </p>
          </div>

          <div className="legal-contact">
            <div className="legal-contact-title">Questions or requests?</div>
            <p>Contact us at any time regarding your personal data:</p>
            <a href="mailto:abiibiotech@gmail.com">abiibiotech@gmail.com</a>
            <p style={{marginTop:"4px"}}>DTU Skylab, Kongens Lyngby, Denmark</p>
          </div>

        </div>
      </div>
    </>
  );
}
