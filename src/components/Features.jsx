import Reveal, { Stagger, StaggerItem } from './Reveal'
import { features } from '../data/content'
import { featureIcons } from './icons'

export default function Features() {
  return (
    <section className="section features">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Product Details</span>
          <h2>Designed from the inside out.</h2>
          <p>
            Every feature has been developed with the Indian rider in mind — the climate, the
            commute, the lifestyle. Here's what makes every liner worth it.
          </p>
        </Reveal>

        <Stagger className="features-grid" staggerDelay={0.08}>
          {features.map((f) => {
            const Icon = featureIcons[f.icon]
            return (
              <StaggerItem key={f.title} direction="up" className="feature-card">
                <div className="feature-icon">
                  <Icon />
                </div>
                <h3>{f.title}</h3>
                <p>{f.copy}</p>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>

      <style>{`
        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }
        .feature-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 30px;
          transition: transform 0.4s ease, border-color 0.4s ease;
        }
        .feature-card:hover {
          transform: translateY(-6px);
          border-color: rgba(255, 122, 51, 0.4);
        }
        .feature-icon {
          width: 46px;
          height: 46px;
          border-radius: 12px;
          background: rgba(255, 122, 51, 0.1);
          color: var(--accent-2);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
        }
        .feature-card h3 {
          font-size: 18.5px;
          margin-bottom: 10px;
        }
        .feature-card p {
          color: var(--text-dim);
          font-size: 14.8px;
          line-height: 1.6;
        }
        @media (max-width: 900px) {
          .features-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 600px) {
          .features-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}
