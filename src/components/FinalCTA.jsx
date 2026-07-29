import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { packs } from '../data/content'
import { IconArrow } from './icons'
import { SHOP_URL } from '../data/links'

export default function FinalCTA() {
  return (
    <section className="section final-cta" id="shop">
      <div className="container">
        <Reveal className="cta-card">
          <div className="cta-glow" />
          <span className="eyebrow">Ready to Ride Fresh?</span>
          <h2>Start Your Daily Ride Ritual.</h2>
          <p>
            Join thousands of Indian riders who've made HeadPro part of every journey. Free
            delivery on orders above ₹299.
          </p>

          <div className="cta-packs">
            {packs.map((p, i) => (
              <motion.a
                key={p.name}
                href={SHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`pack ${i === 1 ? 'pack-popular' : ''}`}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
              >
                {i === 1 && <span className="pack-badge">Most Popular</span>}
                <strong>{p.name}</strong>
                <span>{p.count}</span>
              </motion.a>
            ))}
          </div>

          <div className="cta-actions">
            <a href={SHOP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Shop HeadPro Now <IconArrow width={16} height={16} />
            </a>
            <span className="cta-note">Free Shipping · Easy Returns · COD Available</span>
          </div>
        </Reveal>
      </div>

      <style>{`
        .cta-card {
          position: relative;
          text-align: center;
          padding: 80px 32px;
          border-radius: 32px;
          border: 1px solid var(--border);
          background: linear-gradient(160deg, rgba(255,122,51,0.08), var(--bg-soft) 60%);
          overflow: hidden;
        }
        .cta-glow {
          position: absolute;
          top: -30%;
          left: 50%;
          transform: translateX(-50%);
          width: 600px;
          height: 400px;
          background: radial-gradient(ellipse, var(--accent-glow), transparent 70%);
          filter: blur(20px);
        }
        .cta-card h2 {
          position: relative;
          font-size: clamp(32px, 5vw, 54px);
          margin: 18px 0 16px;
        }
        .cta-card p {
          position: relative;
          color: var(--text-dim);
          font-size: 17px;
          max-width: 480px;
          margin: 0 auto;
        }
        .cta-packs {
          position: relative;
          display: flex;
          justify-content: center;
          gap: 20px;
          margin: 44px 0;
          flex-wrap: wrap;
        }
        .pack {
          position: relative;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 18px;
          padding: 26px 34px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          min-width: 160px;
        }
        .pack strong {
          font-family: var(--display);
          color: var(--text-h);
          font-size: 17px;
        }
        .pack span {
          color: var(--text-dim);
          font-size: 14px;
        }
        .pack-popular {
          border-color: var(--accent);
          background: rgba(255, 122, 51, 0.06);
        }
        .pack-badge {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          background: var(--accent);
          color: #1a0a02;
          font-family: var(--display);
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 4px 12px;
          border-radius: 999px;
          white-space: nowrap;
        }
        .cta-actions {
          position: relative;
          display: flex;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .cta-note {
          font-family: var(--display);
          font-size: 13.5px;
          font-weight: 600;
          color: var(--text-dim);
          display: inline-flex;
          align-items: center;
        }
        @media (max-width: 640px) {
          .cta-card { padding: 56px 22px; }
        }
      `}</style>
    </section>
  )
}
