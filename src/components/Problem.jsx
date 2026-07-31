import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { problems } from '../data/content'

export default function Problem() {
  const ref = useRef(null)
  const trackRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const [maxShift, setMaxShift] = useState(0)

  useEffect(() => {
    function measure() {
      if (!trackRef.current) return
      const trackWidth = trackRef.current.scrollWidth
      const viewportWidth = window.innerWidth
      setMaxShift(Math.max(trackWidth - viewportWidth + 24, 0))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const trackX = useTransform(scrollYProgress, [0.08, 0.92], [0, -(maxShift || 0.01)])
  const headOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0.35])

  const sectionStyle = maxShift > 0 ? { height: `calc(100vh + ${Math.round(maxShift * 1.4)}px)` } : undefined

  return (
    <section ref={ref} className="problem" style={sectionStyle}>
      <div className="problem-sticky">
        <div className="container">
          <motion.div className="section-head problem-head" style={{ opacity: headOpacity }}>
            <span className="eyebrow">The Forgotten Step</span>
            <h2>
              You wouldn't share a toothbrush.
              <br />
              Why share a helmet liner?
            </h2>
          </motion.div>
        </div>

        <motion.div className="problem-track" ref={trackRef} style={{ x: trackX }}>
          {problems.map((p, i) => (
            <div className="problem-card" key={p.title}>
              <div className="problem-photo">
                <img src={p.image} alt="" loading="lazy" />
              </div>
              <div className="problem-card-body">
                <span className="problem-index">0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.copy}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .problem {
          position: relative;
          height: 320vh;
          background: var(--bg);
        }
        .problem-sticky {
          position: sticky;
          top: 0;
          height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          overflow: hidden;
          padding-top: clamp(20px, 5vh, 60px);
        }
        .problem-head {
          margin-bottom: clamp(16px, 3.5vh, 56px);
        }
        .problem-head h2 {
          font-size: clamp(24px, 4vw, 46px);
        }
        .problem-track {
          display: flex;
          gap: 32px;
          padding: clamp(16px, 3.5vh, 40px) 24px 0 24px;
          width: max-content;
        }
        .problem-card {
          position: relative;
          width: min(70vw, 460px);
          min-height: clamp(300px, 54vh, 460px);
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 24px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          backdrop-filter: blur(6px);
        }
        .problem-photo {
          height: clamp(100px, 18vh, 200px);
          flex-shrink: 0;
        }
        .problem-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: saturate(1.05) brightness(0.9);
        }
        .problem-card-body {
          padding: clamp(16px, 3vh, 32px) clamp(20px, 3vw, 36px) clamp(18px, 3vh, 36px);
          display: flex;
          flex-direction: column;
          gap: clamp(8px, 1.5vh, 16px);
        }
        .problem-index {
          font-family: var(--display);
          font-size: 14px;
          font-weight: 700;
          color: var(--accent);
          letter-spacing: 0.1em;
        }
        .problem-card h3 {
          font-size: 23px;
        }
        .problem-card p {
          color: var(--text-dim);
          font-size: 15.5px;
          line-height: 1.6;
        }
        @media (max-width: 700px) {
          .problem { height: 280vh; }
          .problem-card { min-height: 420px; }
          .problem-photo { height: 160px; }
          .problem-card-body { padding: 24px 26px 28px; }
        }
      `}</style>
    </section>
  )
}
