import { motion } from 'framer-motion'
import StarField from './StarField'
import { trustSignals } from '../data/content'

export default function PageHero({ eyebrow, title, copy, image, chips = trustSignals.slice(0, 4) }) {
  return (
    <section className="page-hero">
      <StarField count={60} className="page-hero-stars" />
      <div className="page-hero-glow page-hero-glow-a" />
      <div className="page-hero-glow page-hero-glow-b" />
      <div className={`container page-hero-grid ${image ? '' : 'no-image'}`}>
        <div className="page-hero-text">
          <motion.span
            className="eyebrow"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {eyebrow}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {title}
          </motion.h1>
          {copy && (
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22 }}
            >
              {copy}
            </motion.p>
          )}
          {chips?.length > 0 && (
            <motion.div
              className="page-hero-chips"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34 }}
            >
              {chips.map((c) => (
                <span className="page-hero-chip" key={c}>
                  {c}
                </span>
              ))}
            </motion.div>
          )}
        </div>

        {image && (
          <motion.div
            className="page-hero-photo"
            initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <img src={image} alt="" loading="lazy" />
          </motion.div>
        )}
      </div>

      <style>{`
        .page-hero {
          position: relative;
          padding: 156px 0 88px;
          overflow: hidden;
        }
        .page-hero-stars {
          z-index: 0;
          opacity: 0.6;
        }
        .page-hero-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
          pointer-events: none;
        }
        .page-hero-glow-a {
          width: 460px;
          height: 460px;
          top: -220px;
          left: -120px;
          background: radial-gradient(circle, var(--accent-glow), transparent 70%);
        }
        .page-hero-glow-b {
          width: 380px;
          height: 380px;
          top: -160px;
          right: -140px;
          background: radial-gradient(circle, rgba(61, 220, 151, 0.18), transparent 70%);
        }
        .page-hero-grid {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 56px;
          align-items: center;
        }
        .page-hero-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 30px;
        }
        .page-hero-chip {
          font-family: var(--display);
          font-size: 12.5px;
          font-weight: 600;
          letter-spacing: 0.02em;
          color: var(--text-dim);
          padding: 8px 16px;
          border: 1px solid var(--border);
          border-radius: 999px;
          background: var(--surface);
        }
        .page-hero-grid.no-image {
          grid-template-columns: 1fr;
        }
        .page-hero h1 {
          position: relative;
          font-size: clamp(34px, 5.4vw, 54px);
          margin-top: 18px;
        }
        .page-hero p {
          position: relative;
          margin-top: 20px;
          max-width: 560px;
          font-size: 18px;
          color: var(--text-dim);
        }
        .page-hero-photo {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          aspect-ratio: 4 / 5;
          box-shadow: 0 30px 70px -20px rgba(0,0,0,0.7);
        }
        .page-hero-photo::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(160deg, rgba(255,122,51,0.12), transparent 45%),
            linear-gradient(0deg, rgba(7,8,13,0.4), transparent 40%);
        }
        .page-hero-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        @media (max-width: 860px) {
          .page-hero-grid { grid-template-columns: 1fr; gap: 36px; }
          .page-hero-photo { aspect-ratio: 16 / 10; order: -1; }
        }
        @media (max-width: 700px) {
          .page-hero { padding: 140px 0 56px; }
        }
      `}</style>
    </section>
  )
}
