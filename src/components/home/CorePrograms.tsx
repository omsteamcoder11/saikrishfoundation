import {
  BookOpen,
  Users,
  Stethoscope,
  Trophy,
  Sprout,
} from "lucide-react";
import { CSSProperties } from "react";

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
          margin: 0 auto;
        }

        .fp-card {
          background: #fff;
          border-radius: 24px;
          padding: 40px 28px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 16px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.07);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          position: relative;
          border: 1px solid #eef1f5;
          overflow: hidden;
        }

        .fp-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: var(--accent-color);
          opacity: 0.7;
          transition: opacity 0.3s ease;
        }

        .fp-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 24px 56px rgba(0,0,0,0.12);
        }

        .fp-card:hover::before {
          opacity: 1;
        }

        .fp-icon-circle {
          width: 88px;
          height: 88px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.1rem;
          position: relative;
          transition: transform 0.35s ease;
          isolation: isolate;
        }

        .fp-card:hover .fp-icon-circle {
          transform: scale(1.08) rotate(-4deg);
        }

        .fp-icon-circle::before {
          content: '';
          position: absolute;
          inset: -6px;
          border-radius: 50%;
          background: conic-gradient(from 0deg, var(--accent-color), transparent 40%, var(--accent-color) 100%);
          opacity: 0.55;
          animation: spin 8s linear infinite;
          z-index: -1;
        }

        .fp-icon-circle::after {
          content: '';
          position: absolute;
          inset: -1px;
          border-radius: 50%;
          background: #fff;
          z-index: -1;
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
          font-size: 1.1rem;
          font-weight: 800;
          color: #0a2a4a;
          margin: 0;
          line-height: 1.3;
        }

        .fp-desc {
          font-size: 0.9rem;
          color: #6b7280;
          line-height: 1.7;
          margin: 0;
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
            padding: 32px 22px;
          }
          .fp-icon-circle {
            width: 72px;
            height: 72px;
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
            const cardStyle = {
              "--accent-color": program.color,
            } as CSSProperties;

            const iconStyle = {
              backgroundColor: program.lightColor,
              "--accent-color": program.color,
            } as CSSProperties;

            return (
              <div key={program.title} className="fp-card" style={cardStyle}>
                {/* Icon Circle */}
                <div className="fp-icon-circle" style={iconStyle}>
                  <span>{program.emoji}</span>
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
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}