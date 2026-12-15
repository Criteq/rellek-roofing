export default function PageHero({ kicker, title, text, image = '2.jpg' }: { kicker: string; title: string; text: string; image?: string }) {
  return (
    <section className="page-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(12,12,12,.92) 0%, rgba(12,12,12,.65) 60%, rgba(12,12,12,.35) 100%), url(/projects/${image})` }}>
      <div className="wrap">
        <div className="eyebrow">{kicker}</div>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}
