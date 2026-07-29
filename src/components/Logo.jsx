export default function Logo({ withWordmark = true, size = 34, className = '' }) {
  return (
    <span className={`logo ${className}`}>
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="logoGrad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffb454" />
            <stop offset="1" stopColor="#ff7a33" />
          </linearGradient>
        </defs>
        <path
          d="M24 4C13 4 5 12 5 22c0 11 8.5 18.5 17.4 21.7a2.4 2.4 0 0 0 3.2 0C34.5 40.5 43 33 43 22 43 12 35 4 24 4Z"
          fill="url(#logoGrad)"
          fillOpacity="0.14"
          stroke="url(#logoGrad)"
          strokeWidth="1.6"
        />
        <path
          d="M15 21.5c0-5.5 4-9 9-9s9 3.5 9 9"
          stroke="url(#logoGrad)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M13.5 22.5h21c.6 0 1 .6.8 1.2-1 3-3 7.3-10.4 7.3-7.3 0-10.9-4.3-12.2-7.3-.3-.6.2-1.2.8-1.2Z"
          fill="url(#logoGrad)"
        />
      </svg>
      {withWordmark && (
        <span className="logo-word">
          Head<span className="glow-text">Pro</span>
        </span>
      )}
      <style>{`
        .logo {
          display: inline-flex;
          align-items: center;
          gap: 9px;
        }
        .logo-word {
          font-family: var(--display);
          font-weight: 800;
          font-size: 20px;
          color: var(--text-h);
          letter-spacing: -0.02em;
        }
      `}</style>
    </span>
  )
}
