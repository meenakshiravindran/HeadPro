import Reveal, { Stagger, StaggerItem } from './Reveal'
import { whyItMatters } from '../data/content'

export default function WhyItMatters({ hideIntro = false }) {
  return (
    <section className="section why">
      <div className="container">
        {!hideIntro && (
          <Reveal className="section-head">
            <span className="eyebrow">Why HeadPro</span>
            <h2>Hygiene is personal. Your helmet should be too.</h2>
            <p>
              In a country where millions ride daily — through scorching summers, humid monsoons,
              and dusty highways — the helmet has become one of the most overlooked sources of
              personal contact. HeadPro is here to change that standard, one liner at a time.
            </p>
          </Reveal>
        )}

        <div className="why-layout">
          <Reveal direction="left" className="why-photo">
            <img src="/images/kerala-silhouette.jpg" alt="Rider on a motorcycle at sunset" loading="lazy" />
          </Reveal>

          <Stagger className="why-grid" staggerDelay={0.1}>
            {whyItMatters.map((item) => (
              <StaggerItem key={item.title} direction="up" className="why-card">
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>

      <style>{`
        .why-layout {
          display: grid;
          grid-template-columns: 0.75fr 1.25fr;
          gap: 28px;
        }
        .why-photo {
          position: relative;
          border-radius: 22px;
          overflow: hidden;
          min-height: 100%;
        }
        .why-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: saturate(1.05);
        }
        .why-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }
        .why-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-left: 2px solid var(--accent);
          border-radius: 18px;
          padding: 30px;
          transition: transform 0.4s ease, background 0.4s ease;
        }
        .why-card:hover {
          transform: translateY(-6px);
          background: var(--surface-hover);
        }
        .why-card h3 {
          font-size: 19.5px;
          margin-bottom: 12px;
        }
        .why-card p {
          color: var(--text-dim);
          font-size: 14.8px;
          line-height: 1.6;
        }
        @media (max-width: 900px) {
          .why-layout { grid-template-columns: 1fr; }
          .why-photo { aspect-ratio: 16 / 9; }
          .why-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 600px) {
          .why-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}
