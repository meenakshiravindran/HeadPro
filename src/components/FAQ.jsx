import { motion } from 'framer-motion'
import { useState } from 'react'
import Reveal from './Reveal'
import { faqs } from '../data/content'
import { IconArrow } from './icons'

export default function FAQ({ hideIntro = false }) {
  const [open, setOpen] = useState(0)

  return (
    <section className="section faq">
      <div className="container faq-grid">
        {hideIntro ? (
          <Reveal direction="left" className="faq-photo">
            <img src="/images/tourist-scooter.jpg" alt="Rider with helmet" loading="lazy" />
          </Reveal>
        ) : (
          <Reveal direction="left" className="faq-head">
            <span className="eyebrow">FAQ</span>
            <h2>Questions, answered.</h2>
            <p>Everything you need to know before your first ride with HeadPro.</p>
          </Reveal>
        )}

        <div className="faq-list">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal key={f.q} direction="up" delay={i * 0.05} className="faq-item">
                <button className="faq-question" onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span>{f.q}</span>
                  <motion.span animate={{ rotate: isOpen ? 90 : 0 }} transition={{ duration: 0.3 }}>
                    <IconArrow width={18} height={18} />
                  </motion.span>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="faq-answer-wrap"
                >
                  <p className="faq-answer">{f.a}</p>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>

      <style>{`
        .faq-grid {
          display: grid;
          grid-template-columns: 0.8fr 1.2fr;
          gap: 60px;
        }
        .faq-photo {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          min-height: 100%;
        }
        .faq-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .faq-item {
          border: 1px solid var(--border);
          border-radius: 16px;
          background: var(--surface);
          overflow: hidden;
        }
        .faq-question {
          width: 100%;
          background: none;
          border: none;
          color: var(--text-h);
          font-family: var(--display);
          font-size: 16.5px;
          font-weight: 600;
          padding: 22px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          text-align: left;
        }
        .faq-question span:first-child {
          padding-right: 20px;
        }
        .faq-question svg {
          flex-shrink: 0;
          color: var(--accent);
        }
        .faq-answer-wrap {
          overflow: hidden;
        }
        .faq-answer {
          padding: 0 24px 22px;
          color: var(--text-dim);
          font-size: 15px;
          line-height: 1.65;
        }
        @media (max-width: 800px) {
          .faq-grid { grid-template-columns: 1fr; gap: 32px; }
        }
      `}</style>
    </section>
  )
}
