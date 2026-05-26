"use client";

const values = [
  {
    icon: "🤝",
    title: "Compassion",
    description:
      "We treat every person with dignity and respect, understanding their unique needs and circumstances.",
  },
  {
    icon: "🔍",
    title: "Transparency",
    description:
      "Our operations are guided by accountability to all stakeholders and the communities we serve.",
  },
  {
    icon: "♻️",
    title: "Sustainability",
    description:
      "We create long-term solutions that empower communities to become self-reliant and independent.",
  },
  {
    icon: "💡",
    title: "Innovation",
    description:
      "We constantly seek new approaches to address social challenges and improve service delivery.",
  },
];

export default function AboutValues() {
  return (
    <>
      <style>{`
        .values-section {
          background-color: #fff;
          padding: 72px 16px;
        }

        .values-container {
          max-width: 1080px;
          margin: 0 auto;
          background: linear-gradient(135deg, #1B5E20 0%, #2E7D32 60%, #388E3C 100%);
          border-radius: 24px;
          padding: 56px 48px;
          position: relative;
          overflow: hidden;
        }

        .values-bg-circle-1 {
          position: absolute;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.04);
          top: -80px;
          right: -80px;
          pointer-events: none;
        }

        .values-bg-circle-2 {
          position: absolute;
          width: 200px;
          height: 200px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.04);
          bottom: -60px;
          left: -40px;
          pointer-events: none;
        }

        .values-header {
          margin-bottom: 40px;
          position: relative;
        }

        .values-title {
          font-size: 2rem;
          font-weight: 800;
          color: #fff;
          margin: 0 0 10px;
        }

        .values-underline {
          width: 44px;
          height: 3px;
          background-color: #E65100;
          border-radius: 999px;
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
          position: relative;
        }

        .value-card {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 20px;
          border-radius: 14px;
          background-color: rgba(255, 255, 255, 0.07);
          border: 1px solid rgba(255, 255, 255, 0.12);
          transition: transform 0.25s ease, background-color 0.25s ease;
          cursor: default;
        }

        .value-card:hover {
          transform: translateY(-4px);
          background-color: rgba(255, 255, 255, 0.12);
        }

        .value-icon {
          font-size: 24px;
        }

        .value-heading {
          font-size: 1rem;
          font-weight: 700;
          color: #fff;
          margin: 0;
        }

        .value-description {
          font-size: 0.88rem;
          color: rgba(255, 255, 255, 0.75);
          line-height: 1.7;
          margin: 0;
        }

        /* Tablet */
        @media (max-width: 768px) {
          .values-container {
            padding: 40px 28px;
            border-radius: 18px;
          }

          .values-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }

          .values-title {
            font-size: 1.6rem;
          }
        }

        /* Mobile */
        @media (max-width: 480px) {
          .values-section {
            padding: 48px 12px;
          }

          .values-container {
            padding: 32px 20px;
            border-radius: 16px;
          }

          .values-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .values-title {
            font-size: 1.4rem;
          }

          .value-card {
            padding: 16px;
          }
        }
      `}</style>

      <section className="values-section">
        <div className="values-container">
          {/* Background circles */}
          <div className="values-bg-circle-1" />
          <div className="values-bg-circle-2" />

          {/* Header */}
          <div className="values-header">
            <h2 className="values-title">Our Values</h2>
            <div className="values-underline" />
          </div>

          {/* Values Grid */}
          <div className="values-grid">
            {values.map((value) => (
              <div key={value.title} className="value-card">
                <span className="value-icon">{value.icon}</span>
                <h3 className="value-heading">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
