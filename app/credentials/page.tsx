import Link from 'next/link';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';

export const metadata = { title: 'Credentials | Rellek Roofing' };

export default function Credentials() {
  return (
    <main>
      <PageHero kicker="Our Credentials" title="Confidence in Craftsmanship" text="Professional credentials and standards behind our work." image="5.jpg" />
      <section className="section">
        <div className="wrap why-grid">
          <div>
            <div className="eyebrow">RCAT Documentation</div>
            <h2>Professional Accountability Matters</h2>
            <p className="lead">Rellek Roofing &amp; Construction has provided RCAT credential documentation for homeowners to review.</p>
            <p>Contact us with questions about our credentials or your roofing project.</p>
            <Link className="btn btn-gold" href="/contact">Ask Us a Question</Link>
          </div>
          <a href="/rcat-license.jpg" target="_blank" rel="noopener noreferrer" className="license">
            <img src="/rcat-license.jpg" alt="Rellek RCAT credential document" loading="lazy" />
            <span>View Credential Document ↗</span>
          </a>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
