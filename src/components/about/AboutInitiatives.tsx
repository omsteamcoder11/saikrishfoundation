"use client";

const initiatives = [
  {
    icon: "📚",
    title: "Education",
    description:
      "We provide free books, learning materials, and educational support to children in underserved communities, ensuring every child has access to quality education.",
    color: "#2E7D32",
    bg: "#F0FDF4",
    border: "#BBF7D0",
  },
  {
    icon: "👩‍🎓",
    title: "Women Welfare",
    description:
      "Our women empowerment programs focus on skill development, financial independence, and self-help groups to uplift women across our communities.",
    color: "#1565C0",
    bg: "#EFF6FF",
    border: "#BFDBFE",
  },
  {
    icon: "🏥",
    title: "Healthcare",
    description:
      "We conduct regular medical camps providing free health checkups, medicines, and awareness programs in rural and urban communities.",
    color: "#E65100",
    bg: "#FFF7ED",
    border: "#FED7AA",
  },
  {
    icon: "🏆",
    title: "Women's Sports",
    description:
      "We train and coach women and girls in various sports disciplines, building confidence, discipline, and a path to professional athletics.",
    color: "#7B1FA2",
    bg: "#FAF5FF",
    border: "#E9D5FF",
  },
  {
    icon: "🌱",
    title: "Organic Agriculture",
    description:
      "We promote modern organic farming techniques to help rural farmers grow sustainable, chemical-free crops and improve their livelihoods.",
    color: "#2E7D32",
    bg: "#F0FDF4",
    border: "#BBF7D0",
  },
  {
    icon: "🌍",
    title: "Global Warming Awareness",
    description:
      "We educate communities about climate change and environmental conservation, inspiring local action for a sustainable and greener future.",
    color: "#0277BD",
    bg: "#E0F7FA",
    border: "#B2EBF2",
  },
];

export default function AboutInitiatives() {
  return (
    <section style={{ backgroundColor: "#fff", padding: "80px 16px" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "56px" }}>
        <span
          style={{
            display: "inline-block",
            backgroundColor: "#E8F5E9",
            color: "#2E7D32",
            fontSize: "11px",
            fontWeight: "700",
            padding: "6px 16px",
            borderRadius: "999px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: "16px",
          }}
        >
          What We Do
        </span>
        <h2
          style={{
            fontSize: "2.2rem",
            fontWeight: "800",
            color: "#1B5E20",
            margin: "0 0 12px 0",
          }}
        >
          Our Key Initiatives
        </h2>
        <div
          style={{
            width: "48px",
            height: "4px",
            backgroundColor: "#E65100",
            borderRadius: "999px",
            margin: "0 auto 16px",
          }}
        />
        <p style={{ color: "#6B7280", fontSize: "1rem", maxWidth: "520px", margin: "0 auto" }}>
          Driven by compassion and community, here is how we create real change
        </p>
      </div>

      {/* Cards Grid */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "24px",
        }}
      >
        {initiatives.map((item) => (
          <div
            key={item.title}
            style={{
              backgroundColor: item.bg,
              border: `1px solid ${item.border}`,
              borderLeft: `4px solid ${item.color}`,
              borderRadius: "16px",
              padding: "28px 24px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              transition: "transform 0.25s ease, box-shadow 0.25s ease",
              cursor: "default",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
              (e.currentTarget as HTMLDivElement).style.boxShadow = `0 12px 32px ${item.border}`;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span
                style={{
                  fontSize: "28px",
                  backgroundColor: "#fff",
                  borderRadius: "12px",
                  padding: "8px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                }}
              >
                {item.icon}
              </span>
              <h3
                style={{
                  fontSize: "1.1rem",
                  fontWeight: "700",
                  color: item.color,
                  margin: 0,
                }}
              >
                {item.title}
              </h3>
            </div>
            <p style={{ color: "#4B5563", fontSize: "0.92rem", lineHeight: "1.75", margin: 0 }}>
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
