import PageHero from '../components/PageHero';
import ProjectGallery from '../components/ProjectGallery';
import CtaBand from '../components/CtaBand';

export const metadata = { title: 'Our Work | Rellek Roofing Portfolio' };

export default function Projects() {
  return (
    <main>
      <PageHero kicker="Our Portfolio" title="Proof in Every Detail" text="A closer look at the roofs and workmanship behind Rellek Roofing & Construction." image="9.jpg" />
      <section className="section">
        <div className="wrap">
          <div className="section-head center">
            <div className="eyebrow">Featured Projects</div>
            <h2>Explore Our Work</h2>
          </div>
          <ProjectGallery />
        </div>
      </section>
      <CtaBand title="Your Project Could Be Next" />
    </main>
  );
}
