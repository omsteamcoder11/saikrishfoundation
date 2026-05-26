import Link from "next/link";

const termsSections = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    content: "By accessing or using the services provided by Sai Krish Foundation, including but not limited to our website, programs, and events, you agree to comply with and be bound by these Terms & Conditions. If you do not agree with any part of these terms, please do not use our services.",
    list: null,
  },
  {
    id: "services",
    title: "2. Services and Programs",
    content: "Sai Krish Foundation provides various charitable services including:",
    list: [
      "Free education support for underprivileged students",
      "Women empowerment programs and skill development initiatives",
      "Women's sports development and training",
      "Free healthcare services and medical camps",
      "Global warming awareness and community engagement",
      "Modern organic agriculture farming initiatives",
    ],
  },
  {
    id: "donations",
    title: "3. Donations and Contributions",
    content: "When making donations to Sai Krish Foundation:",
    list: [
      "All donations are voluntary and non-refundable",
      "Donations will be used for charitable purposes as per our mission",
      "Tax exemption certificates will be provided as per applicable laws",
      "We ensure transparent utilization of all funds received",
    ],
  },
  {
    id: "volunteer",
    title: "4. Volunteer Engagement",
    content: "Volunteers associated with Sai Krish Foundation agree to:",
    list: [
      "Follow the foundation's code of conduct and guidelines",
      "Respect the dignity and privacy of beneficiaries",
      "Commit to assigned responsibilities sincerely",
      "Maintain confidentiality of sensitive information",
    ],
  },
  {
    id: "intellectual",
    title: "5. Intellectual Property",
    content: "All content on our website, including text, graphics, logos, and images, is the property of Sai Krish Foundation and is protected by copyright laws. You may not reproduce, distribute, or modify any content without prior written consent.",
    list: null,
  },
  {
    id: "liability",
    title: "6. Limitation of Liability",
    content: "Sai Krish Foundation shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services or participation in our programs, to the fullest extent permitted by law.",
    list: null,
  },
];

export default function TermsAndConditions() {
  return (
    <main className="w-full bg-[#FCFCFD] min-h-screen text-slate-800 antialiased selection:bg-orange-100 selection:text-orange-900">

      {/* Premium Minimal Header */}
      <section className="w-full pt-20 pb-16 px-6 md:px-12 lg:px-20 bg-white border-b border-slate-100">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-orange-600 mb-6 group transition-colors duration-200"
          >
            <span className="transform group-hover:-translate-x-1 transition-transform duration-200">←</span> Back to Home
          </Link>
          <p className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-3">
            Legal Document
          </p>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Terms & Conditions
          </h1>
          <p className="text-slate-400 text-xs md:text-sm mt-3 font-medium">
            Last updated: May 2026
          </p>
          <p className="text-slate-500 text-base md:text-lg mt-6 leading-relaxed max-w-3xl font-normal">
            Welcome to Sai Krish Foundation. By accessing or using our services,
            you agree to be bound by these Terms & Conditions. Please read them carefully.
          </p>
        </div>
      </section>

      {/* Main Container Workspace */}
      <section className="w-full py-16 px-6 md:px-12 lg:px-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-16 items-start">
          
          {/* LEFT SIDEBAR - Desktop Sticky Navigation Hub */}
          <aside className="hidden lg:block sticky top-8 self-start border-l-2 border-slate-100 pl-4 py-1">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-4 pl-2">
              On This Page
            </p>
            <nav className="flex flex-col gap-2.5">
              {termsSections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="text-xs font-medium text-slate-500 hover:text-orange-600 pl-2 py-0.5 border-l-2 border-transparent hover:border-orange-500 transition-all duration-150 block truncate"
                >
                  {sec.title.split(". ")[1]}
                </a>
              ))}
              <a
                href="#contact"
                className="text-xs font-medium text-slate-500 hover:text-orange-600 pl-2 py-0.5 border-l-2 border-transparent hover:border-orange-500 transition-all duration-150 block"
              >
                Contact Info
              </a>
            </nav>
          </aside>

          {/* RIGHT SIDEBAR - Main Content Card */}
          <div className="flex flex-col gap-12 bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-sm">
            {termsSections.map((section) => (
              <div 
                key={section.id} 
                id={section.id} 
                className="scroll-mt-10 flex flex-col gap-4 pb-10 border-b border-slate-100 last:border-none last:pb-0"
              >
                <h2 className="text-lg md:text-xl font-bold text-slate-900 tracking-tight">
                  {section.title}
                </h2>
                
                {section.content && (
                  <p className="text-[15px] text-slate-600 leading-relaxed font-normal">
                    {section.content}
                  </p>
                )}
                
                {section.list && (
                  <ul className="flex flex-col gap-3 mt-1">
                    {section.list.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3.5 text-[15px] text-slate-600 leading-relaxed"
                      >
                        <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-orange-500/70 shrink-0" />
                        <span className="flex-1">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {/* Contact Details Information Card */}
            <div id="contact" className="scroll-mt-10 pt-4 flex flex-col gap-5">
              <h2 className="text-lg md:text-xl font-bold text-slate-900 tracking-tight">
                7. Contact Information
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed">
                For any questions regarding these Terms & Conditions, please contact us:
              </p>
              
              <div className="bg-slate-50/70 border border-slate-100 p-6 rounded-2xl flex flex-col gap-4 text-[14px]">
                <div>
                  <p className="font-bold text-slate-900 text-base mb-1">Sai Krish Foundation</p>
                  <p className="leading-relaxed text-slate-500 font-medium">
                    2/768, Anumarpatti Bus Stop, Laxmi Kanth Illam,<br />
                    Vandiyur Main Road, Madurai - 625020,<br />
                    Tamil Nadu, India
                  </p>
                </div>
                
                <div className="h-px bg-slate-200/60 my-1" />

                <div className="flex flex-col gap-2 font-semibold">
                  <a 
                    href="mailto:saikrishfoundation@gmail.com"
                    className="text-orange-600 hover:text-orange-700 hover:underline transition-all w-fit"
                  >
                    saikrishfoundation@gmail.com
                  </a>
                  <a 
                    href="tel:+917092653252" 
                    className="text-slate-600 hover:text-orange-600 transition-colors w-fit"
                  >
                    +91 70926 53252
                  </a>
                  <a 
                    href="tel:+917708480360" 
                    className="text-slate-600 hover:text-orange-600 transition-colors w-fit"
                  >
                    +91 77084 80360
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Navigation Arrow */}
            <div className="pt-4 border-t border-slate-100 lg:hidden">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-orange-600 transition-colors duration-200"
              >
                ← Back to Home
              </Link>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
