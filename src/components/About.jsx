import Reveal from './Reveal'

export default function About() {
  return (
    <section className="section about">
      <div className="container about-grid">
        <Reveal direction="left" className="about-photo">
          <img src="/images/rider-profile.jpg" alt="Rider wearing a helmet" loading="lazy" />
          <div className="about-photo-glow" />
        </Reveal>

        <Reveal direction="right" className="about-copy">
          <span className="eyebrow">About HeadPro</span>
          <h2>
            Personal hygiene shouldn't stop <span className="glow-text">at the helmet strap.</span>
          </h2>
          <p>
            Born in India, built for India's roads, our team of product designers and material
            scientists developed HeadPro after observing how millions of riders navigate the daily
            discomfort of unhygienic helmets — and finding no satisfying solution in the market.
          </p>
          <p>
            We believe that the small moments of self-care matter. Riding is one of India's most
            universal experiences — from the chai-delivery boy in Pune to the IT professional in
            Bengaluru to the adventure biker in Himachal. HeadPro is for all of them.
          </p>
        </Reveal>
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 64px;
          align-items: center;
        }
        .about-photo {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          aspect-ratio: 4 / 5;
        }
        .about-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .about-photo-glow {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 55%, rgba(7,8,13,0.65) 100%);
          pointer-events: none;
        }
        .about-copy h2 {
          font-size: clamp(28px, 4vw, 42px);
          margin: 18px 0 26px;
        }
        .about-copy p {
          color: var(--text-dim);
          font-size: 17px;
          line-height: 1.75;
          margin-bottom: 16px;
        }
        @media (max-width: 800px) {
          .about-grid { grid-template-columns: 1fr; gap: 36px; }
          .about-photo { aspect-ratio: 16 / 10; }
        }
      `}</style>
    </section>
  )
}
