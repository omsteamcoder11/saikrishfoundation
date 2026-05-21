import {
  BookOpen,
  Users,
  Stethoscope,
  Trophy,
  Sprout,
} from "lucide-react";

const programs = [
  {
    title: "Free Library",
    description: "Free books for students and reading awareness programs",
    icon: BookOpen,
    gradient: "from-[#1565C0] to-[#1976D2]",
    badge: "Education",
  },
  {
    title: "Women Welfare",
    description: "Skill development training and self-help group support",
    icon: Users,
    gradient: "from-[#E65100] to-[#EF6C00]",
    badge: "Welfare",
  },
  {
    title: "Free Medical Camp",
    description: "Free health checkups and basic medicine distribution",
    icon: Stethoscope,
    gradient: "from-[#2E7D32] to-[#388E3C]",
    badge: "Healthcare",
  },
  {
    title: "Free Women Sports Academy",
    description: "Sports training and coaching for women and girls",
    icon: Trophy,
    gradient: "from-[#1565C0] to-[#0288D1]",
    badge: "Sports",
  },
  {
    title: "Free Organic Agriculture Farming",
    description: "Training in organic farming and sustainable agriculture",
    icon: Sprout,
    gradient: "from-[#2E7D32] to-[#558B2F]",
    badge: "Agriculture",
  },
];

export default function CorePrograms() {
  return (
    <section className="bg-gray-50 py-20 px-4 sm:px-8 lg:px-16">
      {/* Header */}
      <div className="text-center mb-14">
        <span
          className="inline-block text-xs font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase"
          style={{ backgroundColor: "#E3F2FD", color: "#1565C0" }}
        >
          What We Do
        </span>
        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
          style={{ color: "#1565C0" }}
        >
          Our Core Programs
        </h2>
        <div
          className="w-16 h-1 mx-auto rounded-full mb-4"
          style={{ backgroundColor: "#E65100" }}
        />
        <p className="text-gray-500 text-base sm:text-lg max-w-xl mx-auto">
          Making a difference in our community
        </p>
      </div>

      {/* Cards Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {programs.map((program) => {
          const Icon = program.icon;
          return (
            <div
              key={program.title}
              className="group bg-white rounded-3xl shadow-md overflow-hidden flex flex-col border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Gradient Icon Area */}
              <div
                className={`bg-gradient-to-br ${program.gradient} flex items-center justify-center h-52 relative`}
              >
                <span className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {program.badge}
                </span>
                <div className="bg-white/20 rounded-2xl p-5">
                  <Icon className="text-white w-12 h-12" strokeWidth={1.5} />
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex flex-col flex-1 gap-4">
                <h3
                  className="text-lg font-bold transition-colors duration-200"
                  style={{ color: "#1565C0" }}
                >
                  {program.title}
                </h3>
                <p className="text-gray-500 text-sm flex-1 leading-relaxed">
                  {program.description}
                </p>
                <button
                  className="w-full text-white text-sm font-semibold px-6 py-3 rounded-xl transition-all duration-200 text-center shadow-sm active:scale-95 hover:opacity-90"
                  style={{ backgroundColor: "#2E7D32" }}
                >
                  Learn More
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* View More Button */}
      <div className="flex justify-center mt-12">
        <button
          className="inline-flex items-center gap-2 text-white font-semibold px-10 py-4 rounded-xl transition-all duration-200 text-sm sm:text-base shadow-lg active:scale-95 hover:opacity-90"
          style={{ backgroundColor: "#E65100" }}
        >
          View More Programs
          <span className="text-xl leading-none">→</span>
        </button>
      </div>
    </section>
  );
}