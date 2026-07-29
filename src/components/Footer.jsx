import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Logo size={30} />
        </div>
        <p className="footer-legal">
          © 2026 HeadPro India. All rights reserved. · Made in India 🇮🇳 · hello@headpro.in
        </p>
        <div className="footer-links">
          <a href="#top">Instagram</a>
          <a href="#top">YouTube</a>
          <a href="#top">WhatsApp</a>
        </div>
        <p className="footer-disclaimer">
          HeadPro is a hygiene product. It is not a safety device and does not replace a certified
          helmet.
        </p>
      </div>

      <style>{`
        .site-footer {
          border-top: 1px solid var(--border);
          padding: 56px 0 40px;
          background: var(--bg-soft);
        }
        .footer-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 16px;
        }
        .footer-brand {
          font-family: var(--display);
          font-weight: 800;
          font-size: 22px;
          color: var(--text-h);
        }
        .footer-legal {
          color: var(--text-dim);
          font-size: 13.5px;
        }
        .footer-links {
          display: flex;
          gap: 20px;
        }
        .footer-links a {
          color: var(--text-dim);
          font-size: 13.5px;
          transition: color 0.3s ease;
        }
        .footer-links a:hover {
          color: var(--accent-2);
        }
        .footer-disclaimer {
          color: var(--text-dim);
          font-size: 12px;
          font-style: italic;
          max-width: 480px;
          opacity: 0.7;
          margin-top: 8px;
        }
      `}</style>
    </footer>
  )
}
