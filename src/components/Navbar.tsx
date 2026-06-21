"use client"
import React, { useEffect, useState } from "react";
import "../styles/Navbar.css"
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Platform", href: "/platform" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];


export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav className={`abii-nav${scrolled ? " scrolled" : ""}`}>
        <a href="/" className="nav-logo">
          <img src="/media/abii-lettering-white.svg" alt="abii" className="nav-logo-img" />
        </a>

        <ul className="nav-links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={`nav-link${pathname === link.href ? " active" : ""}`}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <span className="cta">
          <Link href="/contact" className="nav-cta">Request a Pilot</Link>
        </span>

        <button className="nav-mobile-toggle" aria-label="Open menu">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </nav>
    </>
  );
}
