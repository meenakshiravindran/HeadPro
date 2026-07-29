import { trustSignals } from '../data/content'

export default function Marquee() {
  const items = [...trustSignals, ...trustSignals]

  return (
    <div className="marquee">
      <div className="marquee-track">
        {[0, 1].map((set) => (
          <div className="marquee-set" key={set} aria-hidden={set === 1}>
            {items.map((item, i) => (
              <span className="marquee-item" key={`${set}-${i}`}>
                {item}
                <span className="marquee-dot">●</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <style>{`
        .marquee {
          position: relative;
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          background: var(--bg-soft);
          padding: 22px 0;
          overflow: hidden;
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee-scroll 32s linear infinite;
        }
        .marquee-set {
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }
        .marquee-item {
          display: flex;
          align-items: center;
          gap: 20px;
          font-family: var(--display);
          font-weight: 600;
          font-size: 15px;
          color: var(--text-dim);
          white-space: nowrap;
          padding: 0 20px;
        }
        .marquee-dot {
          color: var(--accent);
          font-size: 8px;
        }
        @keyframes marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}
