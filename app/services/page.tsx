import Link from 'next/link';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import { services } from '../components/site';

export const metadata = { title: 'Roofing Services | Rellek Roofing' };

export default function Services() {
  return (
    <main>
      <PageHero kicker="What We Do" title="Roofing Services" text="From inspections and repairs to complete roofing projects, Rellek brings attention to detail to every job." image="3.jpg" />
      <section className="section">
        <div className="wrap service-rows">
          {services.map((s, i) => (
            <article className={`service-row${i % 2 ? ' flip' : ''}`} key={s.slug} id={s.slug}>
              <img src={`/projects/${s.image}`} alt={s.title} loading="lazy" />
              <div>
                <div className="eyebrow">0{i + 1} / Service</div>
                <h2>{s.title}</h2>
                <p className="lead">{s.text}</p>
                <Link className="btn btn-gold" href="/contact">Get a Free Inspection</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
