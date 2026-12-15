import Link from 'next/link';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';

export const metadata = { title: 'About Rellek | Rellek Roofing' };

export default function About() {
  return (
    <main>
      <PageHero kicker="About Rellek" title="Our Name. Our Standard." text="Roofing and construction guided by craftsmanship, attention to detail and a commitment to homeowners." image="7.jpg" />
      <section className="section">
        <div className="wrap why-grid">
          <div className="why-media"><img src="/projects/7.jpg" alt="Rellek roofing project" /></div>
          <div>
            <div className="eyebrow">Who We Are</div>
            <h2>Built on Detail. Defined by Quality.</h2>
            <p className="lead">Rellek Roofing &amp; Construction approaches every project with a focus on quality materials, careful installation and straightforward communication.</p>
            <p>A roof is both essential protection and a defining part of a property’s appearance. Our goal is to make every step, from inspection through installation, clear and professional.</p>
            <p>We value precision, respect for your property and roofing solutions that suit the individual home.</p>
            <div className="hero-actions">
              <Link className="btn btn-gold" href="/projects">See Our Work</Link>
              <Link className="btn btn-outline" href="/credentials">Our Credentials</Link>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
