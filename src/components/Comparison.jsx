import Reveal, { Stagger, StaggerItem } from './Reveal'
import { comparison } from '../data/content'
import { IconCheck, IconX, IconWarn } from './icons'

const iconFor = { yes: IconCheck, no: IconX, warn: IconWarn }
const classFor = { yes: 'ok', no: 'bad', warn: 'warn' }
const cols = comparison.columns.length + 1

export default function Comparison() {
  return (
    <section className="section comparison">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Comparison</span>
          <h2>HeadPro vs. the alternatives.</h2>
          <p>
            An honest look at how riders currently deal with helmet hygiene — and why none of it
            comes close to HeadPro.
          </p>
        </Reveal>

        <div className="comparison-scroll">
          <div className="comparison-grid" style={{ gridTemplateColumns: `1.4fr repeat(${cols - 1}, 1fr)` }}>
            <div className="grid-head" style={{ gridRow: 1, gridColumn: 1 }} />
            {comparison.columns.map((c, i) => (
              <div key={c} className={`grid-head ${i === 0 ? 'col-hero' : ''}`} style={{ gridRow: 1, gridColumn: i + 2 }}>
                {c}
              </div>
            ))}

            <Stagger className="comparison-body-wrap" staggerDelay={0.06}>
              {comparison.rows.map((row, ri) => (
                <StaggerItem
                  key={row.feature}
                  direction="up"
                  className="comparison-row-item"
                  style={{ gridRow: ri + 2, gridColumn: 1 }}
                >
                  {row.feature}
                </StaggerItem>
              ))}
            </Stagger>

            {comparison.rows.map((row, ri) =>
              row.values.map((v, i) => {
                const Icon = iconFor[v]
                return (
                  <div
                    key={`${row.feature}-${i}`}
                    className={`grid-cell ${i === 0 ? 'col-hero' : ''}`}
                    style={{ gridRow: ri + 2, gridColumn: i + 2 }}
                  >
                    <div className={`cell ${classFor[v]}`}>
                      <Icon width={15} height={15} />
                      <span>{row.notes[i]}</span>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>

        <Reveal className="comparison-verdict">
          <strong>The verdict:</strong> HeadPro is the only solution that delivers guaranteed
          hygiene, zero maintenance, and effortless use — every single time you ride.
        </Reveal>
      </div>

      <style>{`
        .comparison-scroll {
          overflow-x: auto;
          border-radius: 20px;
          border: 1px solid var(--border);
        }
        .comparison-grid {
          display: grid;
          min-width: 760px;
        }
        .grid-head {
          font-family: var(--display);
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-dim);
          background: var(--bg-soft);
          padding: 18px 20px;
          border-bottom: 1px solid var(--border);
        }
        .col-hero {
          background: rgba(255, 122, 51, 0.07) !important;
          color: var(--text-h) !important;
          font-weight: 700;
        }
        .comparison-body-wrap {
          display: contents;
        }
        .comparison-row-item {
          padding: 18px 20px;
          border-bottom: 1px solid var(--border);
          color: var(--text-h);
          font-weight: 600;
          font-size: 14.5px;
          white-space: nowrap;
          display: flex;
          align-items: center;
        }
        .comparison-row-cells {
          display: grid;
          grid-template-columns: subgrid;
        }
        .grid-cell {
          padding: 18px 20px;
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
        }
        .cell {
          display: flex;
          align-items: center;
          gap: 8px;
          white-space: nowrap;
        }
        .cell.ok { color: var(--ok); }
        .cell.bad { color: var(--bad); }
        .cell.warn { color: var(--warn); }
        .cell span {
          color: var(--text-dim);
          font-size: 13.5px;
        }
        .comparison-verdict {
          margin-top: 32px;
          padding: 24px 28px;
          border-radius: 16px;
          border-left: 3px solid var(--accent);
          background: var(--surface);
          font-size: 16px;
          color: var(--text);
        }
        .comparison-verdict strong {
          color: var(--text-h);
        }
      `}</style>
    </section>
  )
}
