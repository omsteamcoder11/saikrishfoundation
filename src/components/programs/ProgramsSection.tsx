"use client";

import { BookOpen, Heart, Stethoscope, Trophy, Leaf } from "lucide-react";

const programs = [
  {
    icon: BookOpen,
    title: "Free Library",
    description: "Providing books and learning resources to underprivileged students, fostering a culture of reading and education.",
    color: "#1565C0",
    bg: "#E3F2FD",
  },
  {
    icon: Heart,
    title: "Women Welfare",
    description: "Empowering women through skill development, motivation classes, and economic independence initiatives.",
    color: "#6A1B9A",
    bg: "#F3E5F5",
  },
  {
    icon: Stethoscope,
    title: "Free Medical Camp",
    description: "Delivering essential healthcare services and medical support to underserved communities.",
    color: "#C62828",
    bg: "#FFEBEE",
  },
  {
    icon: Trophy,
    title: "Free Women Sports Academy",
    description: "Encouraging women to excel in sports by providing free coaching, training, and sports facilities.",
    color: "#E65100",
    bg: "#FFF3E0",
  },
  {
    icon: Leaf,
    title: "Free Organic Agriculture Farming",
    description: "Promoting sustainable organic farming practices to support farmers and ensure food security.",
    color: "#2E7D32",
    bg: "#E8F5E9",
  },
];

function ProgramCard({ program }: { program: typeof programs[0] }) {
  const Icon = program.icon;
  return (
    <div className="program-card">
      <div className="program-icon-wrap" style={{ backgroundColor: program.bg }}>
        <Icon size={26} color={program.color} strokeWidth={1.8} />
      </div>
      <h3 className="program-title">{program.title}</h3>
      <p className="program-desc">{program.description}</p>
    </div>
  );
}

export default function ProgramsSection() {
  return (
    <>
      <style>{`
        .programs-section {
          padding: 72px 16px;
          background-color: #fff;
        }

        .programs-header {
          text-align: center;
          margin-bottom: 52px;
        }

        .programs-eyebrow {
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #E65100;
          margin: 0 0 10px;
        }

        .programs-heading {
          font-size: clamp(1.6rem, 3.5vw, 2.4rem);
          font-weight: 800;
          color: #1a1a1a;
          margin: 0 0 14px;
          line-height: 1.2;
        }

        .programs-subtext {
          font-size: clamp(0.95rem, 2vw, 1.05rem);
          color: #555;
          max-width: 480px;
          margin: 0 auto;
          line-height: 1.7;
        }

        .programs-underline {
          width: 48px;
          height: 3px;
          background-color: #E65100;
          border-radius: 999px;
          margin: 18px auto 0;
        }

        /* Row 1: 3 cards */
        .programs-row-1 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          max-width: 1100px;
          margin: 0 auto 24px;
        }

        /* Row 2: 2 cards centered */
        .programs-row-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
          max-width: 733px;
          margin: 0 auto;
        }

        .program-card {
          background-color: #fafafa;
          border: 1px solid #efefef;
          border-radius: 16px;
          padding: 32px 28px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          transition: box-shadow 0.2s ease, transform 0.2s ease;
          cursor: default;
        }

        .program-card:hover {
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.10);
          transform: translateY(-4px);
        }

        .program-icon-wrap {
          width: 52px;
          height: 52px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .program-title {
          font-size: 1rem;
          font-weight: 700;
          color: #1a1a1a;
          margin: 0;
          line-height: 1.3;
        }

        .program-desc {
          font-size: 0.92rem;
          color: #666;
          margin: 0;
          line-height: 1.7;
        }

        /* Tablet */
        @media (max-width: 900px) {
          .programs-row-1,
          .programs-row-2 {
            grid-template-columns: repeat(2, 1fr);
            max-width: 100%;
          }
        }

        /* Mobile */
        @media (max-width: 520px) {
          .programs-section {
            padding: 48px 12px;
          }

          .programs-header {
            margin-bottom: 36px;
          }

          .programs-row-1,
          .programs-row-2 {
            grid-template-columns: 1fr;
            max-width: 100%;
            gap: 16px;
          }

          .program-card {
            padding: 24px 20px;
          }
        }
      `}</style>

      <section className="programs-section">
        <div className="programs-header">
          <p className="programs-eyebrow">What We Do</p>
          <h2 className="programs-heading">Our Core Programs</h2>
          <p className="programs-subtext">Making a difference in our community</p>
          <div className="programs-underline" />
        </div>

        {/* Row 1 — 3 cards */}
        <div className="programs-row-1">
          {programs.slice(0, 3).map((program, index) => (
            <ProgramCard key={index} program={program} />
          ))}
        </div>

        {/* Row 2 — 2 cards centered */}
        <div className="programs-row-2">
          {programs.slice(3).map((program, index) => (
            <ProgramCard key={index + 3} program={program} />
          ))}
        </div>
      </section>
    </>
  );
}
