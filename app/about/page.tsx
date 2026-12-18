import Link from 'next/link';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';

export const metadata = { title: 'About Rellek | Rellek Roofing' };

export default function About() {
  return (
    <main>
      <PageHero kicker="About Rellek" title="Our Name. Our Standard." text="A women-owned, family-operated roofing and construction company guided by craftsmanship, attention to detail and care for every homeowner." image="8.jpg" />

      <section className="section">
        <div className="wrap why-grid">
          <div className="why-media"><img src="/projects/1.jpg" alt="Completed Rellek roof on a stone home" /></div>
          <div>
            <div className="eyebrow">Who We Are</div>
            <h2>Women-Owned. Family-Operated.</h2>
            <p className="lead">Rellek Roofing &amp; Construction is 100% women-owned and family-operated. We approach every project with a focus on quality materials, careful installation and straightforward communication.</p>
            <p>A roof is both essential protection and a defining part of a property’s appearance. Our goal is to make every step, from inspection and insurance claims through installation, clear and professional.</p>
            <p>We value precision, respect for your property and roofing solutions that suit the individual home.</p>
            <div className="hero-actions">
              <Link className="btn btn-gold" href="/projects">See Our Work</Link>
              <Link className="btn btn-outline" href="/contact">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt" id="credentials">
        <div className="wrap why-grid">
          <div>
            <div className="eyebrow">Our Credentials</div>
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
