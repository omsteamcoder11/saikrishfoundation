"use client";

const stats = [
  { number: "500+", label: "Students", icon: "🎓" },
  { number: "300+", label: "Tuition", icon: "📚" },
  { number: "150+", label: "Jobs", icon: "💼" },
  { number: "200+", label: "Women", icon: "👩" },
];

export default function ProgramsImpact() {
  return (
    <>
      <style>{`
        .impact-section {
          background-color: #F8F9FB;
          padding: 72px 16px;
        }

        .impact-header {
          text-align: center;
          margin-bottom: 48px;
        }

        .impact-eyebrow {
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #E65100;
          margin: 0 0 10px;
        }

        .impact-heading {
          font-size: clamp(1.5rem, 3vw, 2.2rem);
          font-weight: 800;
          color: #1a1a1a;
          margin: 0 0 16px;
          line-height: 1.2;
        }

        .impact-underline {
          width: 48px;
          height: 3px;
          background-color: #E65100;
          border-radius: 999px;
          margin: 0 auto;
        }

        .impact-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          max-width: 1000px;
          margin: 0 auto;
        }

        .stat-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          padding: 36px 20px;
          border-radius: 20px;
          background-color: #fff;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
          border: 1px solid #f0f0f0;
          transition: all 0.25s ease;
          cursor: default;
          position: relative;
          overflow: hidden;
        }

        .stat-card::before {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 3px;
          background-color: #E65100;
          transform: scaleX(0);
          transition: transform 0.25s ease;
          border-radius: 0 0 20px 20px;
        }

        .stat-card:hover {
          background-color: #E65100;
          box-shadow: 0 12px 36px rgba(230, 81, 0, 0.22);
          transform: translateY(-6px);
          border-color: transparent;
        }

        .stat-card:hover::before {
          transform: scaleX(0);
        }

        .stat-icon {
          font-size: 2.2rem;
          line-height: 1;
        }

        .stat-number {
          font-size: clamp(2rem, 4vw, 2.8rem);
          font-weight: 800;
          color: #1a1a1a;
          line-height: 1;
          transition: color 0.25s ease;
        }

        .stat-card:hover .stat-number {
          color: #fff;
        }

        .stat-label {
          font-size: 0.82rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #888;
          transition: color 0.25s ease;
        }

        .stat-card:hover .stat-label {
          color: rgba(255, 255, 255, 0.85);
        }

        /* Tablet */
        @media (max-width: 768px) {
          .impact-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
          }
        }

        /* Mobile */
        @media (max-width: 420px) {
          .impact-section {
            padding: 48px 12px;
          }

          .impact-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }

          .stat-card {
            padding: 28px 16px;
          }
        }
      `}</style>

      <section className="impact-section">
        <div className="impact-header">
          <p className="impact-eyebrow">Our Impact</p>
          <h2 className="impact-heading">Numbers That Speak</h2>
          <div className="impact-underline" />
        </div>

        <div className="impact-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <span className="stat-icon">{stat.icon}</span>
              <span className="stat-number">{stat.number}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
