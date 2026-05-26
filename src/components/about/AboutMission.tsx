"use client";
import Image from "next/image";

export default function AboutMission() {
  return (
    <section style={{ backgroundColor: "#f9fafb", padding: "80px 16px" }}>
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: "60px",
          flexWrap: "wrap",
        }}
      >
        {/* Image */}
        <div style={{ flex: "1 1 380px", display: "flex", justifyContent: "center" }}>
          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "440px",
              height: "340px",
              borderRadius: "20px",
              overflow: "hidden",
              border: "4px solid #2E7D32",
              boxShadow: "0 20px 60px rgba(46,125,50,0.15)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)";
              (e.currentTarget as HTMLDivElement).style.boxShadow = "0 30px 80px rgba(46,125,50,0.25)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 60px rgba(46,125,50,0.15)";
            }}
          >
            <Image
              src="/images/mission.webp"
              alt="Sai Krish Foundation Mission"
              fill
              style={{ objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to top, rgba(27,94,32,0.3), transparent)",
              }}
            />
          </div>
        </div>

        {/* Content */}
        <div
          style={{
            flex: "1 1 380px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          {/* Badge */}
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
              width: "fit-content",
            }}
          >
            Who We Are
          </span>

          {/* Heading */}
          <h2
            style={{
              fontSize: "2.2rem",
              fontWeight: "800",
              color: "#1B5E20",
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            Our Mission
          </h2>

          {/* Orange divider */}
          <div
            style={{
              width: "48px",
              height: "4px",
              backgroundColor: "#E65100",
              borderRadius: "999px",
            }}
          />

          <p style={{ color: "#374151", fontSize: "1rem", lineHeight: "1.8", margin: 0 }}>
            <span style={{ fontWeight: "700", color: "#1B5E20" }}>
              Sai Krish Foundation (NGO Section 8 Company)
            </span>{" "}
            is committed to social upliftment through free education support,
            women empowerment programs, women's sports, and free medical services.
          </p>

          <p style={{ color: "#374151", fontSize: "1rem", lineHeight: "1.8", margin: 0 }}>
            With a focus on sustainable development and community engagement,
            we aim to create lasting impact through our various initiatives —
            from providing educational resources to conducting health camps,
            raising awareness about global warming, and promoting modern
            organic agriculture farming. We are dedicated to improving lives
            across underserved communities.
          </p>

          {/* Highlight Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "10px",
              marginTop: "8px",
            }}
          >
            {[
              { label: "Free Education Support", icon: "📚" },
              { label: "Women Empowerment", icon: "👩‍🎓" },
              { label: "Free Medical Services", icon: "🏥" },
              { label: "Women's Sports", icon: "🏆" },
              { label: "Organic Agriculture", icon: "🌱" },
              { label: "Global Warming Awareness", icon: "🌍" },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  backgroundColor: "#F0FDF4",
                  border: "1px solid #BBF7D0",
                  borderRadius: "10px",
                  padding: "10px 14px",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 12px rgba(46,125,50,0.15)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                }}
              >
                <span style={{ fontSize: "18px" }}>{item.icon}</span>
                <span style={{ fontSize: "13px", color: "#166534", fontWeight: "600" }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
