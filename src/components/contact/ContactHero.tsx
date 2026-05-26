export default function ContactHero() {
  return (
    <section
      style={{
        minHeight: "80vh",
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('/images/contact-hero.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "0 16px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: "800",
            color: "#fff",
            margin: 0,
            lineHeight: 1.2,
          }}
        >
          Contact Us
        </h1>
        <div
          style={{
            width: "48px",
            height: "3px",
            backgroundColor: "#E65100",
            borderRadius: "999px",
          }}
        />
        <p
          style={{
            fontSize: "clamp(0.95rem, 2vw, 1.15rem)",
            color: "rgba(255,255,255,0.85)",
            margin: 0,
            maxWidth: "500px",
            lineHeight: 1.7,
          }}
        >
          Get in touch with Sai Krish Foundation
        </p>
      </div>
    </section>
  );
}
