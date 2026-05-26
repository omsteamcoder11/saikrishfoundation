export default function ImpactSection() {
  const stats = [
    { number: "500+", label: "Students Benefited" },
    { number: "200+", label: "Women Empowered" },
    { number: "50+", label: "Medical Camps" },
    { number: "100+", label: "Volunteers" },
  ];

  return (
    <section
      className="relative py-20 px-4 sm:px-8 lg:px-16 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #1B5E20 0%, #2E7D32 50%, #388E3C 100%)",
      }}
    >
      {/* Subtle Background Circles */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute rounded-full"
          style={{
            width: "350px", height: "350px",
            backgroundColor: "rgba(255,255,255,0.05)",
            top: "-100px", left: "-100px",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: "250px", height: "250px",
            backgroundColor: "rgba(255,255,255,0.05)",
            bottom: "-80px", right: "-60px",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: "150px", height: "150px",
            backgroundColor: "rgba(230,81,0,0.10)",
            bottom: "-30px", left: "40%",
          }}
        />
      </div>

      {/* Header */}
      <div className="relative text-center mb-14">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
          Our Impact
        </h2>
        <div
          className="w-16 h-1 mx-auto rounded-full mb-4"
          style={{ backgroundColor: "#E65100" }}
        />
        <p className="text-green-100 text-base sm:text-lg max-w-xl mx-auto">
          Making a real difference in lives and communities
        </p>
      </div>

      {/* Stats Grid */}
      <div className="relative max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center justify-center text-center rounded-2xl py-10 px-4 hover:-translate-y-1 transition-all duration-300"
            style={{
              backgroundColor: "rgba(255,255,255,0.10)",
              border: "1px solid rgba(255,255,255,0.18)",
            }}
          >
            <span className="text-4xl sm:text-5xl font-extrabold text-white mb-2 leading-none">
              {stat.number}
            </span>
            <span className="text-sm font-semibold text-green-100">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
