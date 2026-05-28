import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center text-white text-center px-4"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('/images/hero1.webp')",
        backgroundSize: "cover",
       backgroundPosition: "center 20%", 
        backgroundRepeat: "no-repeat",
        
      }}
    >
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-6">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
          Empowering Communities <br />
          Through Women Welfare <br />
          &amp; Health Care, Sports, <br />
          Agriculture &amp; Global Warming
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-10">
          Building a brighter and healthier future for society
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-4">
          <Link
            href="/about"
            className="min-w-[130px] px-8 py-3 rounded-full border-2 border-white text-white text-sm sm:text-base font-semibold backdrop-blur-sm bg-white/10 hover:bg-white hover:text-black active:scale-95 transition-all duration-200 shadow-md hover:shadow-xl"
          >
            Learn More
          </Link>
          <Link
            href="/contact"
            className="min-w-[130px] px-8 py-3 rounded-full border-2 border-white text-white text-sm sm:text-base font-semibold backdrop-blur-sm bg-white/10 hover:bg-white hover:text-black active:scale-95 transition-all duration-200 shadow-md hover:shadow-xl"
          >
            Contact Us
          </Link>
          <Link
            href="/donate"
            className="min-w-[130px] px-8 py-3 rounded-full border-2 border-white text-white text-sm sm:text-base font-semibold backdrop-blur-sm bg-white/10 hover:bg-white hover:text-black active:scale-95 transition-all duration-200 shadow-md hover:shadow-xl"
          >
            Donate Now
          </Link>
        </div>
      </div>
    </section>
  );
}
