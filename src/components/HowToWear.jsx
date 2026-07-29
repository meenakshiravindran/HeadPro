import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { steps, tips, whoCanWear } from '../data/content'
import { IconCheck } from './icons'
import Reveal from './Reveal'

function useStepProgress(scrollYProgress, index, total) {
  const start = index / total
  const mid = (index + 0.5) / total
  const end = (index + 1) / total
  const opacity = useTransform(scrollYProgress, [start, mid, end], [0.25, 1, 0.25])
  const scale = useTransform(scrollYProgress, [start, mid, end], [0.92, 1, 0.92])
  return { opacity, scale }
}

function Step({ step, index, total, scrollYProgress }) {
  const { opacity, scale } = useStepProgress(scrollYProgress, index, total)
  const fillStart = index / total
  const dotOpacity = useTransform(scrollYProgress, [fillStart - 0.05, fillStart + 0.02], [0.3, 1])

  return (
    <motion.div className="htw-step" style={{ opacity, scale }}>
      <motion.div className="htw-dot" style={{ opacity: dotOpacity }}>
        {index + 1}
      </motion.div>
      <h3>{step.title}</h3>
      <p>{step.copy}</p>
    </motion.div>
  )
}

export default function HowToWear() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const lineScale = useTransform(scrollYProgress, [0.05, 0.9], [0, 1])

  return (
    <>
      <section ref={ref} className="howto" id="how-it-works">
        <div className="howto-sticky">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">3 Easy Steps</span>
              <h2>Wearing HeadPro takes less time than buckling your strap.</h2>
            </div>

            <div className="htw-rail">
              <div className="htw-line-track">
                <motion.div className="htw-line-fill" style={{ scaleX: lineScale }} />
              </div>
              <div className="htw-steps">
                {steps.map((s, i) => (
                  <Step key={s.title} step={s} index={i} total={steps.length} scrollYProgress={scrollYProgress} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <style>{`
          .howto {
            position: relative;
            height: 220vh;
            background: var(--bg-soft);
          }
          .howto-sticky {
            position: sticky;
            top: 0;
            height: 100vh;
            display: flex;
            align-items: center;
            overflow: hidden;
            padding-top: 88px;
          }
          .htw-rail {
            position: relative;
            margin-top: 64px;
          }
          .htw-line-track {
            position: absolute;
            top: 26px;
            left: 8%;
            right: 8%;
            height: 2px;
            background: var(--border);
          }
          .htw-line-fill {
            height: 100%;
            width: 100%;
            transform-origin: left;
            background: linear-gradient(90deg, var(--accent-2), var(--accent));
          }
          .htw-steps {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 24px;
            position: relative;
          }
          .htw-step {
            text-align: center;
            padding: 0 12px;
          }
          .htw-dot {
            width: 54px;
            height: 54px;
            margin: 0 auto 22px;
            border-radius: 50%;
            background: var(--bg);
            border: 2px solid var(--accent);
            color: var(--accent-2);
            font-family: var(--display);
            font-weight: 800;
            font-size: 19px;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .htw-step h3 {
            font-size: 22px;
            margin-bottom: 8px;
          }
          .htw-step p {
            color: var(--text-dim);
            font-size: 15px;
            max-width: 260px;
            margin: 0 auto;
          }
          @media (max-width: 800px) {
            .howto { height: auto; }
            .howto-sticky { position: relative; height: auto; padding: 90px 0; overflow: visible; }
            .htw-steps { grid-template-columns: 1fr; gap: 40px; }
            .htw-line-track { display: none; }
          }
        `}</style>
      </section>

      <section className="section howto-extra">
        <div className="container htw-extra">
          <Reveal direction="left" className="htw-tips">
            <h4>Tips for first-time users</h4>
            <ul>
              {tips.map((t) => (
                <li key={t}>
                  <IconCheck width={14} height={14} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal direction="right" className="htw-who">
            <h4>Who can wear it?</h4>
            <ul>
              {whoCanWear.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        <style>{`
          .howto-extra {
            padding-top: 0;
          }
          .htw-extra {
            display: grid;
            grid-template-columns: 1.2fr 1fr;
            gap: 28px;
          }
          .htw-tips, .htw-who {
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: 18px;
            padding: 32px;
          }
          .htw-tips h4, .htw-who h4 {
            font-size: 15px;
            font-family: var(--display);
            color: var(--text-h);
            margin-bottom: 18px;
            text-transform: uppercase;
            letter-spacing: 0.06em;
          }
          .htw-tips ul, .htw-who ul {
            list-style: none;
            margin: 0;
            padding: 0;
            display: flex;
            flex-direction: column;
            gap: 14px;
          }
          .htw-tips li {
            display: flex;
            gap: 10px;
            align-items: flex-start;
            font-size: 14.5px;
            color: var(--text-dim);
          }
          .htw-tips li svg {
            flex-shrink: 0;
            margin-top: 3px;
            color: var(--accent-2);
          }
          .htw-who li {
            font-size: 14.5px;
            color: var(--text-dim);
            padding-left: 16px;
            position: relative;
          }
          .htw-who li::before {
            content: '';
            position: absolute;
            left: 0;
            top: 9px;
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: var(--accent);
          }
          @media (max-width: 800px) {
            .htw-extra { grid-template-columns: 1fr; }
          }
        `}</style>
      </section>
    </>
  )
}
