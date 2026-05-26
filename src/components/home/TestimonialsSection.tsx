export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Anbalagan",
      role: "Community Member",
      quote:
        "The free library helped my child continue studies and open new horizons of knowledge.",
    },
    {
      name: "Murugesan",
      role: "Community Member",
      quote:
        "Medical camp was very helpful for our village. Free checkup and medicines saved many lives.",
    },
    {
      name: "Selvi",
      role: "Community Member",
      quote:
        "The women welfare program changed my life. I learned new skills and became independent.",
    },
  ];

  return (
    <section className="bg-gray-50 py-16 px-4 sm:px-8 lg:px-16">
      {/* Header */}
      <div className="text-center mb-12">
        <h2
          className="text-3xl sm:text-4xl font-bold mb-3"
          style={{ color: "#1565C0" }}
        >
          What People Say
        </h2>
        <div
          className="w-12 h-1 mx-auto rounded-full mb-4"
          style={{ backgroundColor: "#E65100" }}
        />
        <p className="text-gray-500 text-base sm:text-lg max-w-xl mx-auto">
          Hear from those whose lives were transformed
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4"
            style={{ borderLeft: "4px solid #2E7D32" }}
          >
            {/* Avatar + Name */}
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold text-white flex-shrink-0"
                style={{ backgroundColor: "#2E7D32" }}
              >
                {t.name.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-gray-800">{t.name}</p>
                <p className="text-sm text-gray-400">{t.role}</p>
              </div>
            </div>

            {/* Quote */}
            <p className="text-gray-600 text-sm italic leading-relaxed flex-1">
              "{t.quote}"
            </p>

            {/* Stars */}
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} style={{ color: "#F59E0B" }}>★</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
