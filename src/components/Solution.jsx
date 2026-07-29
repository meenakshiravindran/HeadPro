import { motion } from 'framer-motion'
import productImg from '../assets/product-liner.png'
import Reveal, { Stagger, StaggerItem } from './Reveal'
import { solutionAttributes } from '../data/content'
import { IconCheck } from './icons'

export default function Solution() {
  return (
    <section className="section solution" id="solution">
      <div className="container solution-grid">
        <Reveal direction="left" className="solution-visual">
          <div className="solution-glow" />
          <motion.img
            src={productImg}
            alt="HeadPro disposable helmet liner"
            initial={{ scale: 0.82, rotate: -6, opacity: 0 }}
            whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="solution-img"
          />
        </Reveal>

        <div className="solution-copy">
          <Reveal direction="right">
            <span className="eyebrow">Introducing HeadPro</span>
            <h2 className="solution-title">A Fresh Helmet Experience, Every Single Ride.</h2>
            <p className="solution-body">
              HeadPro is India's first premium disposable helmet head liner — a feather-light,
              breathable, hygienic cap you wear under your helmet. It takes three seconds to put
              on, creates a clean barrier between your scalp and the helmet, and gets responsibly
              discarded after use. No washing. No reusing. No compromises.
            </p>
          </Reveal>

          <Stagger className="solution-attrs" staggerDelay={0.08}>
            {solutionAttributes.map((a) => (
              <StaggerItem key={a.title} direction="up" className="solution-attr">
                <span className="attr-check">
                  <IconCheck width={14} height={14} />
                </span>
                <div>
                  <strong>{a.title}</strong>
                  <span> — {a.copy}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>

      <style>{`
        .solution-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 72px;
          align-items: center;
        }
        .solution-visual {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .solution-glow {
          position: absolute;
          width: 340px;
          height: 340px;
          background: radial-gradient(circle, var(--accent-glow), transparent 70%);
          filter: blur(30px);
          z-index: 0;
        }
        .solution-img {
          position: relative;
          z-index: 1;
          width: min(100%, 380px);
          filter: drop-shadow(0 30px 60px rgba(0,0,0,0.6));
        }
        .solution-title {
          font-size: clamp(30px, 4vw, 44px);
          margin-top: 16px;
        }
        .solution-body {
          margin-top: 20px;
          color: var(--text-dim);
          font-size: 17px;
          line-height: 1.7;
          max-width: 520px;
        }
        .solution-attrs {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-top: 40px;
        }
        .solution-attr {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          font-size: 15.5px;
          color: var(--text);
        }
        .solution-attr strong {
          color: var(--text-h);
        }
        .solution-attr span {
          color: var(--text-dim);
        }
        .attr-check {
          flex-shrink: 0;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: rgba(255, 122, 51, 0.14);
          color: var(--accent-2);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 2px;
        }
        @media (max-width: 900px) {
          .solution-grid {
            grid-template-columns: 1fr;
            gap: 48px;
          }
        }
      `}</style>
    </section>
  )
}
