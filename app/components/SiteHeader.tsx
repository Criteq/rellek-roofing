'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PHONE, PHONE_HREF, EMAIL, GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from './site';

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/projects', 'Our Work'],
  ['/credentials', 'Credentials'],
  ['/reviews', 'Reviews'],
  ['/contact', 'Contact'],
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <>
      <div className="topbar">
        <div className="wrap topbar-inner">
          <span className="topbar-rating">★★★★★ <b>{GOOGLE_RATING}</b> on Google <span className="topbar-count">· {GOOGLE_REVIEW_COUNT} reviews</span></span>
          <span className="topbar-hours">Mon–Fri 9–5 · Sat 10–2</span>
          <a href={`mailto:${EMAIL}`} className="topbar-email">{EMAIL}</a>
          <a href={PHONE_HREF} className="topbar-phone">Call {PHONE}</a>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link href="/" className="brand" onClick={() => setOpen(false)}>
            <img src="/rellek-logo.png" alt="Rellek crest" />
            <span>
              <b>RELLEK</b>
              <small>Roofing &amp; Construction</small>
            </span>
          </Link>
          <nav className={open ? 'nav-open' : ''}>
            {links.map(([href, label]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className={path === href ? 'active' : ''}>
                {label}
              </Link>
            ))}
            <a href={PHONE_HREF} className="nav-phone">Call {PHONE}</a>
          </nav>
          <div className="header-actions">
            <a href={PHONE_HREF} className="header-phone">
              <small>Call Today</small>
              {PHONE}
            </a>
            <Link className="btn btn-gold" href="/contact">Free Inspection</Link>
            <button className="menu-toggle" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
