import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      className="relative w-full flex items-center justify-center text-white text-center px-6 overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('/images/hero.png')",
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
        minHeight: "calc(100vh - 80px)",
      }}
    >
      {/* Push content to bottom so it doesn't cover the face */}
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-4 py-12 mt-auto">

        <h1
          className="font-bold leading-snug tracking-tight"
          style={{ fontSize: "clamp(1.6rem, 5vw, 3.75rem)" }}
        >
          Empowering Communities <br />
          Through Women Welfare <br />
          &amp; Health Care, Sports, <br />
          Agriculture &amp; Global Warming
        </h1>

        <p
          className="text-gray-200 mt-1"
          style={{ fontSize: "clamp(0.95rem, 2.5vw, 1.25rem)" }}
        >
          Building a brighter and healthier future for society
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-4">
          <Link
            href="/about"
            className="min-w-[120px] px-6 py-3 rounded-full border-2 border-white text-white font-semibold backdrop-blur-sm bg-white/10 hover:bg-white hover:text-black active:scale-95 transition-all duration-200"
            style={{ fontSize: "clamp(0.8rem, 2vw, 1rem)" }}
          >
            Learn More
          </Link>
          <Link
            href="/contact"
            className="min-w-[120px] px-6 py-3 rounded-full border-2 border-white text-white font-semibold backdrop-blur-sm bg-white/10 hover:bg-white hover:text-black active:scale-95 transition-all duration-200"
            style={{ fontSize: "clamp(0.8rem, 2vw, 1rem)" }}
          >
            Contact Us
          </Link>
          <Link
            href="/donate"
            className="min-w-[120px] px-6 py-3 rounded-full border-2 border-white text-white font-semibold backdrop-blur-sm bg-white/10 hover:bg-white hover:text-black active:scale-95 transition-all duration-200"
            style={{ fontSize: "clamp(0.8rem, 2vw, 1rem)" }}
          >
            Donate Now
          </Link>
        </div>

      </div>
    </section>
  );
}