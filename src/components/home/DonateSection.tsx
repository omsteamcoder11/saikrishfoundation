"use client";

export default function DonateSection() {
  const handleVolunteer = () => {
    window.location.href = "/contact";
  };

  const handleDonate = () => {
    const phone = "917092653252";
    const message = encodeURIComponent("Hello Sai Krish Foundation, I would like to donate. Please guide me.");
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
  };

  return (
    <section className="bg-gray-50 py-8 px-4 sm:px-8 lg:px-16">
      <div
        className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden px-5 sm:px-10 lg:px-14 py-8 sm:py-10 text-center"
        style={{
          background: "linear-gradient(135deg, #8B2500 0%, #BF360C 50%, #D84315 100%)",
        }}
      >
        {/* Background Circles */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute rounded-full"
            style={{
              width: "250px",
              height: "250px",
              backgroundColor: "rgba(255,255,255,0.04)",
              top: "-70px",
              left: "-70px",
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              width: "180px",
              height: "180px",
              backgroundColor: "rgba(255,255,255,0.04)",
              bottom: "-50px",
              right: "-40px",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative">
          {/* Title */}
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold text-white mb-3 leading-tight">
            Join Hands With Us To Build a Better Society
          </h2>

          {/* Divider */}
          <div
            className="w-12 h-1 mx-auto rounded-full mb-3"
            style={{ backgroundColor: "#1B5E20" }}
          />

          {/* Subtitle */}
          <p className="text-red-100 text-sm sm:text-base mb-6 max-w-xl mx-auto">
            Your support can make a real difference in the lives of those in need
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <button
              onClick={handleVolunteer}
              className="px-6 sm:px-7 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-95 hover:shadow-md"
              style={{ backgroundColor: "#fff", color: "#BF360C" }}
            >
              Become a Volunteer
            </button>
            <button
              onClick={handleDonate}
              className="px-6 sm:px-7 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-95 hover:shadow-md"
              style={{ backgroundColor: "#1B5E20", color: "#fff" }}
            >
              Donate Now
            </button>
          </div>

          {/* Rewards */}
          <div
            className="rounded-xl py-4 px-4 sm:px-6"
            style={{
              backgroundColor: "rgba(0,0,0,0.18)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            {/* Rewards Title */}
            <p className="text-red-100 font-semibold mb-3 text-xs uppercase tracking-widest">
              Rewards for Donors
            </p>

            {/* Reward Description */}
            <p className="text-white text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
              Special valuable gifts and an excellent donor certificate will be presented to
              volunteers and to those who donate to our charitable organization.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}