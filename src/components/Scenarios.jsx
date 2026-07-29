import Reveal from './Reveal'
import { scenarios } from '../data/content'

export default function Scenarios() {
  return (
    <section className="section scenarios">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Everyday Moments</span>
          <h2>When HeadPro has your back.</h2>
          <p>
            HeadPro fits seamlessly into the rhythms of everyday Indian life — the daily commute,
            the weekend road-trip, the first rental ride.
          </p>
        </Reveal>

        <div className="scenarios-list">
          {scenarios.map((s, i) => (
            <Reveal
              key={s.title}
              direction={i % 2 === 0 ? 'left' : 'right'}
              className="scenario-row"
            >
              <div className="scenario-photo">
                <img src={s.image} alt={s.title} loading="lazy" />
                <span className="scenario-emoji">{s.emoji}</span>
              </div>
              <div>
                <h3>{s.title}</h3>
                <p>{s.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <style>{`
        .scenarios-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .scenario-row {
          display: grid;
          grid-template-columns: 180px 1fr;
          gap: 30px;
          align-items: center;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 20px;
          transition: background 0.4s ease, transform 0.4s ease;
        }
        .scenario-row:hover {
          background: var(--surface-hover);
          transform: translateX(6px);
        }
        .scenario-photo {
          position: relative;
          width: 180px;
          height: 140px;
          border-radius: 14px;
          overflow: hidden;
          flex-shrink: 0;
        }
        .scenario-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: saturate(1.05);
        }
        .scenario-emoji {
          position: absolute;
          bottom: 8px;
          right: 8px;
          font-size: 20px;
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(7, 8, 13, 0.75);
          border: 1px solid rgba(255, 122, 51, 0.4);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .scenario-row h3 {
          font-size: 21px;
          margin-bottom: 8px;
        }
        .scenario-row p {
          color: var(--text-dim);
          font-size: 15.5px;
          line-height: 1.65;
        }
        @media (max-width: 700px) {
          .scenario-row { grid-template-columns: 1fr; text-align: left; padding: 18px; }
          .scenario-photo { width: 100%; height: 180px; margin-bottom: 4px; }
        }
      `}</style>
    </section>
  )
}
