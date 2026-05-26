import {
  BookOpen,
  Users,
  Stethoscope,
  Trophy,
  Sprout,
} from "lucide-react";

const programs = [
  {
    title: "Free Library",
    description: "Free books for students and reading awareness programs",
    icon: BookOpen,
    color: "#116ec7",
    lightColor: "#e8f1fc",
    emoji: "📚",
    badge: "Education",
  },
  {
    title: "Women Welfare",
    description: "Skill development training and self-help group support",
    icon: Users,
    color: "#f08113",
    lightColor: "#fff3e8",
    emoji: "👩‍🎓",
    badge: "Welfare",
  },
  {
    title: "Free Medical Camp",
    description: "Free health checkups and basic medicine distribution",
    icon: Stethoscope,
    color: "#2e9e3d",
    lightColor: "#e8f5ea",
    emoji: "🏥",
    badge: "Healthcare",
  },
  {
    title: "Free Women Sports Academy",
    description: "Sports training and coaching for women and girls",
    icon: Trophy,
    color: "#116ec7",
    lightColor: "#e8f1fc",
    emoji: "🏆",
    badge: "Sports",
  },
  {
    title: "Free Organic Agriculture",
    description: "Training in organic farming and sustainable agriculture",
    icon: Sprout,
    color: "#2e9e3d",
    lightColor: "#e8f5ea",
    emoji: "🌱",
    badge: "Agriculture",
  },
];

export default function CorePrograms() {
  return (
    <>
      <style>{`
        .fp-section {
          background: #ffffff;
          padding: 80px 16px;
          overflow: hidden;
        }

        .fp-header {
          text-align: center;
          margin-bottom: 56px;
        }

        .fp-eyebrow {
          display: inline-block;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #116ec7;
          background: #e8f1fc;
          padding: 6px 18px;
          border-radius: 999px;
          margin-bottom: 14px;
        }

        .fp-heading {
          font-size: clamp(1.8rem, 4vw, 2.6rem);
          font-weight: 900;
          color: #0a2a4a;
          margin: 0 0 14px;
          line-height: 1.2;
        }

        .fp-underline {
          width: 52px;
          height: 4px;
          background: linear-gradient(90deg, #116ec7, #2e9e3d);
          border-radius: 999px;
          margin: 0 auto 14px;
        }

        .fp-subtext {
          font-size: 1rem;
          color: #6b7280;
          max-width: 420px;
          margin: 0 auto;
          line-height: 1.7;
        }

        .fp-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
          max-width: 1080px;
          margin: 0 auto 52px;
        }

        .fp-card {
          background: #fff;
          border-radius: 24px;
          padding: 36px 28px 28px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 14px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.07);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          position: relative;
          border: 1.5px solid #f0f4f8;
        }

        .fp-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 24px 56px rgba(0,0,0,0.11);
        }

        .fp-icon-circle {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          margin-bottom: 4px;
          position: relative;
        }

        .fp-icon-circle::after {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 2px dashed;
          opacity: 0.3;
          animation: spin 10s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .fp-badge {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 4px 14px;
          border-radius: 999px;
        }

        .fp-title {
          font-size: 1.05rem;
          font-weight: 800;
          color: #0a2a4a;
          margin: 0;
          line-height: 1.3;
        }

        .fp-desc {
          font-size: 0.88rem;
          color: #6b7280;
          line-height: 1.7;
          margin: 0;
          flex: 1;
        }

        .fp-btn {
          margin-top: 8px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 700;
          padding: 10px 22px;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          transition: transform 0.2s ease, opacity 0.2s ease;
          color: #fff;
          width: 100%;
          justify-content: center;
        }

        .fp-btn:hover {
          opacity: 0.88;
          transform: scale(1.03);
        }

        .fp-view-more {
          display: flex;
          justify-content: center;
        }

        .fp-view-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 15px;
          font-weight: 700;
          color: #fff;
          background: linear-gradient(135deg, #116ec7, #2e9e3d);
          border: none;
          padding: 14px 40px;
          border-radius: 999px;
          cursor: pointer;
          transition: opacity 0.2s ease, transform 0.2s ease;
          box-shadow: 0 8px 24px rgba(17,110,199,0.2);
        }

        .fp-view-btn:hover {
          opacity: 0.92;
          transform: translateY(-2px);
        }

        /* Tablet */
        @media (max-width: 900px) {
          .fp-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
        }

        /* Mobile */
        @media (max-width: 540px) {
          .fp-section {
            padding: 52px 12px;
          }
          .fp-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .fp-card {
            padding: 28px 20px 22px;
          }
          .fp-icon-circle {
            width: 68px;
            height: 68px;
            font-size: 1.7rem;
          }
        }
      `}</style>

      <section className="fp-section">
        {/* Header */}
        <div className="fp-header">
          <span className="fp-eyebrow">What We Do</span>
          <h2 className="fp-heading">Our Core Programs</h2>
          <div className="fp-underline" />
          <p className="fp-subtext">Making a difference in our community</p>
        </div>

        {/* Cards */}
        <div className="fp-grid">
          {programs.map((program) => {
            return (
              <div key={program.title} className="fp-card">
                {/* Icon Circle */}
                <div
                  className="fp-icon-circle"
                  style={{
                    backgroundColor: program.lightColor,
                    borderColor: program.color,
                  }}
                >
                  <span>{program.emoji}</span>
                  <style>{`
                    .fp-icon-circle::after {
                      border-color: ${program.color};
                    }
                  `}</style>
                </div>

                {/* Badge */}
                <span
                  className="fp-badge"
                  style={{
                    backgroundColor: program.lightColor,
                    color: program.color,
                  }}
                >
                  {program.badge}
                </span>

                {/* Title */}
                <h3 className="fp-title">{program.title}</h3>

                {/* Description */}
                <p className="fp-desc">{program.description}</p>

                {/* Button */}
                <button
                  className="fp-btn"
                  style={{ backgroundColor: program.color }}
                >
                  Learn More →
                </button>
              </div>
            );
          })}
        </div>

        {/* View More */}
        <div className="fp-view-more">
          <button className="fp-view-btn">
            View More Programs →
          </button>
        </div>
      </section>
    </>
  );
}
