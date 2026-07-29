import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Reveal, { Stagger, StaggerItem } from './Reveal'
import { IconBox, IconShield, IconMessage, IconHelp, IconArrow } from './icons'

const cards = [
  {
    to: '/product',
    icon: IconBox,
    title: 'The Product',
    copy: 'Ultra-thin, breathable, disposable — see exactly how HeadPro works, step by step.',
  },
  {
    to: '/why-headpro',
    icon: IconShield,
    title: 'Why HeadPro',
    copy: "Built for India's climate, shared helmets, and daily rides. Here's the full case.",
  },
  {
    to: '/reviews',
    icon: IconMessage,
    title: 'Rider Stories',
    copy: 'Real reviews from real commuters, from Bengaluru traffic to Ladakh highways.',
  },
  {
    to: '/faq',
    icon: IconHelp,
    title: 'FAQ',
    copy: 'Fit, hygiene, safety, and everything else you were about to ask.',
  },
]

export default function Explore() {
  return (
    <section className="section explore">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Explore HeadPro</span>
          <h2>One habit. A few clicks to learn it all.</h2>
        </Reveal>

        <Stagger className="explore-grid" staggerDelay={0.1}>
          {cards.map((c) => {
            const Icon = c.icon
            return (
              <StaggerItem key={c.to} direction="up">
                <Link to={c.to} className="explore-card">
                  <motion.div className="explore-icon" whileHover={{ rotate: -6, scale: 1.06 }}>
                    <Icon width={26} height={26} />
                  </motion.div>
                  <h3>{c.title}</h3>
                  <p>{c.copy}</p>
                  <span className="explore-arrow">
                    Explore <IconArrow width={15} height={15} />
                  </span>
                </Link>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>

      <style>{`
        .explore-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }
        .explore-card {
          display: flex;
          flex-direction: column;
          height: 100%;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 30px;
          transition: transform 0.4s cubic-bezier(0.16,1,0.3,1), border-color 0.4s ease, background 0.4s ease;
        }
        .explore-card:hover {
          transform: translateY(-8px);
          border-color: rgba(255, 122, 51, 0.4);
          background: var(--surface-hover);
        }
        .explore-icon {
          width: 50px;
          height: 50px;
          border-radius: 14px;
          background: rgba(255, 122, 51, 0.1);
          color: var(--accent-2);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 22px;
        }
        .explore-card h3 {
          font-size: 19px;
          margin-bottom: 10px;
        }
        .explore-card p {
          color: var(--text-dim);
          font-size: 14.3px;
          line-height: 1.6;
          flex: 1;
        }
        .explore-arrow {
          margin-top: 20px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: var(--display);
          font-weight: 700;
          font-size: 13.5px;
          color: var(--accent-2);
        }
        @media (max-width: 900px) {
          .explore-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 560px) {
          .explore-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}
