import Link from 'next/link';
import { PHONE, PHONE_HREF } from './site';

export default function CtaBand({ title = 'Ready for a Roof You Can Trust?', text = 'Get a free, no-pressure roof inspection from the Rellek team.' }: { title?: string; text?: string }) {
  return (
    <section className="cta-band">
      <div className="wrap cta-band-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-band-actions">
          <Link href="/contact" className="btn btn-dark">Schedule Free Inspection</Link>
          <a href={PHONE_HREF} className="btn btn-outline-dark">Call {PHONE}</a>
        </div>
      </div>
    </section>
  );
}
