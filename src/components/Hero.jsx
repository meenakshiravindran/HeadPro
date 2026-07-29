import { motion, useMotionTemplate, useMotionValue, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import StarField from './StarField'
import { IconArrow } from './icons'
import { SHOP_URL } from '../data/links'

const headline = 'Stay Fresh. Ride Clean. Every Single Time.'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.25])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -80])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.92])

  const mouseX = useMotionValue(50)
  const mouseY = useMotionValue(40)
  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${mouseX}% ${mouseY}%, rgba(255,150,80,0.16), transparent 70%)`

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100)
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100)
  }

  const words = headline.split(' ')

  return (
    <section id="top" ref={ref} className="hero">
      <div className="hero-sticky" onMouseMove={handleMouseMove}>
        <motion.video
          style={{ scale: videoScale }}
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          src="/media/product-video.mp4"
        />
        <motion.div className="hero-overlay" style={{ opacity: overlayOpacity }} />
        <motion.div className="hero-spotlight" style={{ background: spotlight }} />
        <StarField count={70} />

        <motion.div className="hero-content" style={{ y: contentY, opacity: contentOpacity }}>
          <motion.span
            className="eyebrow"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            India's Daily Hair Protection
          </motion.span>

          <h1 className="hero-headline">
            {words.map((w, i) => (
              <span key={i} className="word-mask">
                <motion.span
                  className="word"
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ delay: 0.35 + i * 0.07, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
          >
            HeadPro disposable head liners give you a fresh, hygienic helmet experience — whether
            you're commuting to work, hitting the highway, or renting a ride-share helmet.
          </motion.p>

          <motion.div
            className="hero-ctas"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
          >
            <a href={SHOP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Shop Now <IconArrow width={16} height={16} />
            </a>
            <Link to="/product" className="btn btn-ghost">
              See How It Works
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="scroll-cue"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          style={{ opacity: contentOpacity }}
        >
          <span>Scroll</span>
          <motion.div
            className="scroll-cue-line"
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>

      <style>{`
        .hero {
          position: relative;
          height: 260vh;
        }
        .hero-sticky {
          position: sticky;
          top: 0;
          height: 100vh;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #05060a;
        }
        .hero-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: saturate(1.05) contrast(1.05);
        }
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at 50% 30%, rgba(20,14,10,0.35), rgba(5,6,10,0.96) 78%),
            linear-gradient(180deg, rgba(5,6,10,0.5) 0%, rgba(5,6,10,0.55) 50%, rgba(5,6,10,0.98) 100%);
        }
        .hero-spotlight {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          mix-blend-mode: screen;
        }
        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 780px;
          padding: 0 24px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 26px;
        }
        .hero-headline {
          font-size: clamp(38px, 7vw, 84px);
          font-weight: 800;
          color: var(--text-h);
          text-shadow: 0 4px 40px rgba(0,0,0,0.5);
        }
        .word-mask {
          display: inline-block;
          overflow: hidden;
          vertical-align: top;
          margin-right: 0.24em;
        }
        .word {
          display: inline-block;
        }
        .hero-sub {
          font-size: clamp(16px, 2vw, 20px);
          color: var(--text);
          max-width: 620px;
          line-height: 1.55;
        }
        .hero-ctas {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          justify-content: center;
          margin-top: 6px;
        }
        .scroll-cue {
          position: absolute;
          bottom: 40px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          color: var(--text-dim);
          font-family: var(--display);
          font-size: 11px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }
        .scroll-cue-line {
          width: 1px;
          height: 34px;
          background: linear-gradient(180deg, var(--accent-2), transparent);
          transform-origin: top;
        }
        @media (max-width: 640px) {
          .hero { height: 220vh; }
        }
      `}</style>
    </section>
  )
}
