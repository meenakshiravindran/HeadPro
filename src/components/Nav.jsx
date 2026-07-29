import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import Logo from './Logo'
import { SHOP_URL } from '../data/links'

const links = [
  { to: '/', label: 'Home' },
  { to: '/product', label: 'Product' },
  { to: '/why-headpro', label: 'Why HeadPro' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/faq', label: 'FAQ' },
]

export default function Nav() {
  const { scrollYProgress } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setScrolled(v > 0.01)
  })

  return (
    <>
      <motion.div style={{ scaleX: scrollYProgress }} className="scroll-progress" />
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`nav ${scrolled ? 'nav-scrolled' : ''}`}
      >
        <div className="container nav-inner">
          <NavLink to="/" className="nav-logo-link" onClick={() => setMenuOpen(false)}>
            <Logo />
          </NavLink>

          <nav className="nav-links">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <a href={SHOP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary nav-cta">
            Shop Now
          </a>

          <button className="nav-burger" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">
            <span className={menuOpen ? 'open' : ''} />
            <span className={menuOpen ? 'open' : ''} />
          </button>
        </div>

        {menuOpen && (
          <motion.div
            className="nav-mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-mobile-link ${isActive ? 'nav-link-active' : ''}`}>
                {l.label}
              </NavLink>
            ))}
            <a href={SHOP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ marginTop: 8 }}>
              Shop Now
            </a>
          </motion.div>
        )}
      </motion.header>
      <style>{`
        .scroll-progress {
          position: fixed;
          top: 0; left: 0; right: 0;
          height: 3px;
          transform-origin: 0%;
          background: linear-gradient(90deg, var(--accent-2), var(--accent));
          z-index: 1000;
        }
        .nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 900;
          padding: 18px 0;
          transition: background 0.4s ease, padding 0.4s ease, backdrop-filter 0.4s ease;
        }
        .nav-scrolled {
          padding: 13px 0;
          background: rgba(7, 8, 13, 0.75);
          backdrop-filter: blur(14px);
          border-bottom: 1px solid var(--border);
        }
        .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }
        .nav-logo-link {
          flex-shrink: 0;
        }
        .nav-links {
          display: flex;
          gap: 30px;
          margin: 0 auto;
        }
        .nav-link {
          font-family: var(--display);
          font-weight: 600;
          font-size: 14.5px;
          color: var(--text-dim);
          position: relative;
          padding: 6px 0;
          transition: color 0.3s ease;
        }
        .nav-link:hover {
          color: var(--text-h);
        }
        .nav-link-active {
          color: var(--text-h);
        }
        .nav-link-active::after {
          content: '';
          position: absolute;
          left: 0; right: 0; bottom: -2px;
          height: 2px;
          background: linear-gradient(90deg, var(--accent-2), var(--accent));
          border-radius: 2px;
        }
        .nav-cta {
          padding: 11px 22px;
          font-size: 14px;
          flex-shrink: 0;
        }
        .nav-burger {
          display: none;
          flex-direction: column;
          gap: 6px;
          background: none;
          border: none;
          padding: 8px;
        }
        .nav-burger span {
          width: 22px;
          height: 2px;
          background: var(--text-h);
          transition: transform 0.3s ease, opacity 0.3s ease;
        }
        .nav-burger span.open:first-child {
          transform: translateY(4px) rotate(45deg);
        }
        .nav-burger span.open:last-child {
          transform: translateY(-4px) rotate(-45deg);
        }
        .nav-mobile {
          display: none;
        }
        @media (max-width: 860px) {
          .nav-links, .nav-cta { display: none; }
          .nav-burger { display: flex; }
          .nav-mobile {
            display: flex;
            flex-direction: column;
            gap: 4px;
            padding: 10px 24px 22px;
            overflow: hidden;
          }
          .nav-mobile-link {
            font-family: var(--display);
            font-weight: 600;
            font-size: 16px;
            color: var(--text-dim);
            padding: 12px 0;
            border-bottom: 1px solid var(--border);
          }
        }
      `}</style>
    </>
  )
}
