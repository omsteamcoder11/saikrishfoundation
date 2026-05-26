export default function AboutHero() {
  return (
   <section
  className="relative flex items-center justify-center text-white text-center px-4 sm:px-8"
  style={{
    minHeight: "80vh",
  backgroundImage:
  "linear-gradient(rgba(0,0,0,0.60), rgba(0,0,0,0.60)), url('/images/about-hero.webp')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
      {/* Overlay gradient bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.3))",
        }}
      />

      <div className="relative max-w-3xl mx-auto flex flex-col items-center gap-5">
        {/* Badge */}
        <span
          className="inline-block text-xs font-semibold px-4 py-1.5 rounded-full tracking-widest uppercase"
          style={{ backgroundColor: "rgba(255,255,255,0.15)", color: "#fff" }}
        >
          Sai Krish Foundation
        </span>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight drop-shadow-lg">
          About Us
        </h1>

        {/* Divider */}
        <div
          className="w-16 h-1 rounded-full"
          style={{ backgroundColor: "#E65100" }}
        />

        {/* Subtitle */}
        <p className="text-base sm:text-lg lg:text-xl text-gray-200 font-light max-w-xl leading-relaxed">
          Learn more about our mission, vision and the values that drive us to
          build a brighter future for society
        </p>
      </div>
    </section>
  );
}
