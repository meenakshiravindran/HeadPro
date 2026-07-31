import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import StarField from './StarField'
import Reveal from './Reveal'
import ReviewArt from './ReviewArt'
import { reviews } from '../data/content'

const AUTO_MS = 3000
const n = reviews.length

function offsetFor(index, active) {
  let raw = index - active
  if (raw > n / 2) raw -= n
  if (raw < -n / 2) raw += n
  return raw
}

const positions = {
  0: { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, zIndex: 5, filter: 'blur(0px)' },
  1: { x: 245, y: 34, rotate: 9, scale: 0.84, opacity: 0.55, zIndex: 4, filter: 'blur(1.5px)' },
  '-1': { x: -245, y: 34, rotate: -9, scale: 0.84, opacity: 0.55, zIndex: 4, filter: 'blur(1.5px)' },
  2: { x: 450, y: 70, rotate: 15, scale: 0.7, opacity: 0.25, zIndex: 3, filter: 'blur(2.5px)' },
  '-2': { x: -450, y: 70, rotate: -15, scale: 0.7, opacity: 0.25, zIndex: 3, filter: 'blur(2.5px)' },
}

function stateFor(offset) {
  if (positions[offset]) return positions[offset]
  const sign = offset > 0 ? 1 : -1
  return { x: sign * 560, y: 70, rotate: sign * 18, scale: 0.6, opacity: 0, zIndex: 1, filter: 'blur(3px)' }
}

export default function Reviews({ hideIntro = false }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    if (paused) return undefined
    timerRef.current = setInterval(() => {
      setActive((a) => (a + 1) % n)
    }, AUTO_MS)
    return () => clearInterval(timerRef.current)
  }, [paused])

  return (
    <section className="section reviews">
      <StarField count={110} />
      <div className="container reviews-container">
        {!hideIntro && (
          <Reveal className="section-head reviews-head">
            <span className="eyebrow">10,000+ Riders</span>
            <h2>What riders are saying.</h2>
            <p>Real moments, real freshness — from Bengaluru traffic to Ladakh highways.</p>
          </Reveal>
        )}

        <div className="reviews-stage">
          {reviews.map((r, i) => {
            const offset = offsetFor(i, active)
            const s = stateFor(offset)
            const isActive = offset === 0
            return (
              <motion.div
                key={r.name + r.city}
                className={`review-card ${isActive ? 'is-active' : ''}`}
                animate={{ x: s.x, y: s.y, rotate: s.rotate, scale: s.scale, opacity: s.opacity, zIndex: s.zIndex, filter: s.filter }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setActive(i)}
                onMouseEnter={() => isActive && setPaused(true)}
                onMouseLeave={() => isActive && setPaused(false)}
              >
                <div className="review-art">
                  <ReviewArt index={i} />
                  <span className="review-quote-mark">&ldquo;</span>
                  <div className="review-art-glow" />
                </div>
                <div className="review-body">
                  <p>{r.quote}</p>
                  <div className="review-meta">
                    <span className="review-name">{r.name.toUpperCase()}</span>
                    <span className="review-city">{r.city.toUpperCase()}</span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="reviews-dots">
          {reviews.map((r, i) => (
            <button
              key={r.name + r.city}
              className={`dot ${i === active ? 'dot-active' : ''}`}
              onClick={() => setActive(i)}
              aria-label={`Show review ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <style>{`
        .reviews {
          position: relative;
          background: radial-gradient(ellipse at 50% 0%, #14100c 0%, #07080d 60%);
          overflow: hidden;
        }
        .reviews-container {
          position: relative;
          z-index: 2;
        }
        .reviews-head {
          text-align: center;
          margin-left: auto;
          margin-right: auto;
        }
        .reviews-head p {
          margin-left: auto;
          margin-right: auto;
        }
        .reviews-stage {
          position: relative;
          height: 640px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 40px;
        }
        .review-card {
          position: absolute;
          width: 300px;
          height: 560px;
          display: flex;
          flex-direction: column;
          background: rgba(15, 14, 20, 0.85);
          border: 1px solid var(--border);
          border-radius: 22px;
          overflow: hidden;
          cursor: pointer;
          backdrop-filter: blur(8px);
        }
        .review-card.is-active {
          border-color: var(--accent);
          box-shadow: 0 30px 70px -20px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,122,51,0.25);
          cursor: default;
        }
        .review-art {
          position: relative;
          flex: 1;
          min-height: 0;
          background: #0c0d13;
          display: flex;
          align-items: flex-start;
          padding: 18px 22px;
          overflow: hidden;
        }
        .review-art-photo {
          position: absolute;
          inset: 0;
        }
        .review-art-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: saturate(1.05) brightness(0.85);
        }
        .review-art::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(7,8,13,0.15) 0%, rgba(7,8,13,0.75) 100%);
        }
        .review-art-glow {
          position: absolute;
          width: 180px;
          height: 180px;
          right: -60px;
          bottom: -80px;
          background: radial-gradient(circle, var(--accent-glow), transparent 70%);
          filter: blur(10px);
          z-index: 1;
        }
        .review-quote-mark {
          position: relative;
          z-index: 2;
          font-family: var(--display);
          font-size: 64px;
          color: var(--accent);
          opacity: 0.9;
          line-height: 1;
          text-shadow: 0 2px 12px rgba(0,0,0,0.6);
        }
        .review-body {
          flex-shrink: 0;
          height: 176px;
          padding: 22px 22px 20px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .review-body p {
          font-size: 15.5px;
          color: var(--text-h);
          line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .review-meta {
          display: flex;
          justify-content: space-between;
          font-family: var(--display);
          font-size: 11.5px;
          letter-spacing: 0.08em;
          color: var(--text-dim);
        }
        .review-name {
          color: var(--accent-2);
          font-weight: 700;
        }
        .reviews-dots {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-top: 44px;
        }
        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          border: none;
          background: var(--border);
          padding: 0;
          transition: background 0.3s ease, transform 0.3s ease;
        }
        .dot-active {
          background: var(--accent);
          transform: scale(1.35);
        }
        @media (max-width: 700px) {
          .reviews-stage { height: 520px; }
          .review-card { width: 240px; height: 460px; }
          .review-body { height: 160px; padding: 18px 18px 16px; }
          .review-body p { font-size: 14.5px; -webkit-line-clamp: 4; }
        }
      `}</style>
    </section>
  )
}
