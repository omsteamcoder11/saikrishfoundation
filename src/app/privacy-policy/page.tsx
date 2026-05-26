import Link from "next/link";

const policySections = [
  {
    id: "collection",
    title: "1. Information We Collect",
    content: null,
    list: [
      "Name and contact information (email, phone number, address)",
      "Demographic information for program eligibility",
      "Donation history and payment information",
      "Volunteer application details and preferences",
      "Communication preferences and feedback",
    ],
  },
  {
    id: "usage",
    title: "2. How We Use Your Information",
    content: "We use the collected information for:",
    list: [
      "Processing donations and providing tax receipts",
      "Communicating about our programs and events",
      "Managing volunteer registrations and activities",
      "Improving our services and website experience",
      "Sending newsletters and updates (with consent)",
      "Complying with legal and regulatory requirements",
    ],
  },
  {
    id: "sharing",
    title: "3. Information Sharing and Disclosure",
    content: "We do not sell, trade, or rent your personal information. We may share information only:",
    list: [
      "With your explicit consent",
      "With trusted service providers who assist in our operations",
      "When required by law or to protect our legal rights",
      "In an aggregated, anonymized format for reporting purposes",
    ],
  },
  {
    id: "security",
    title: "4. Data Security",
    content: "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.",
    list: null,
  },
  {
    id: "rights",
    title: "5. Your Rights",
    content: "You have the right to:",
    list: [
      "Access your personal information",
      "Correct inaccurate or incomplete information",
      "Request deletion of your information",
      "Opt-out of marketing communications",
      "Withdraw consent at any time",
    ],
  },
  {
    id: "cookies",
    title: "6. Cookies and Tracking",
    content: "Our website may use cookies to enhance user experience. You can choose to disable cookies through your browser settings, though this may affect website functionality.",
    list: null,
  },
  {
    id: "children",
    title: "7. Children's Privacy",
    content: "We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child, please contact us immediately.",
    list: null,
  },
  {
    id: "changes",
    title: "8. Changes to This Policy",
    content: "We may update this Privacy Policy periodically. We will notify you of any significant changes by posting the new policy on this page with an updated effective date.",
    list: null,
  },
];

export default function PrivacyPolicy() {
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
            Privacy Policy
          </h1>
          <p className="text-slate-400 text-xs md:text-sm mt-3 font-medium">
            Last updated: May 2026
          </p>
          <p className="text-slate-500 text-base md:text-lg mt-6 leading-relaxed max-w-3xl font-normal">
            At Sai Krish Foundation, we are committed to protecting your privacy.
            This policy explains how we collect, use, and safeguard your information
            when you visit our website or interact with our foundation.
          </p>
        </div>
      </section>

      {/* Main Container Workspace */}
      <section className="w-full py-16 px-6 md:px-12 lg:px-20">
        <div className="max-w-5xl mx-auto grid grid-columns-1 lg:grid-cols-[240px_1fr] gap-16 items-start">
          
          {/* LEFT SIDEBAR - Desktop Navigation Hub (Hidden on mobile for UX spacing) */}
          <aside className="hidden lg:block sticky top-8 self-start border-l-2 border-slate-100 pl-4 py-1">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-4 pl-2">
              On This Page
            </p>
            <nav className="flex flex-col gap-2.5">
              {policySections.map((sec) => (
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
                Contact Us
              </a>
            </nav>
          </aside>

          {/* RIGHT SIDEBAR - Main Content Body */}
          <div className="flex flex-col gap-12 bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-sm">
            {policySections.map((section) => (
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

            {/* Contact Details Wrapper */}
            <div id="contact" className="scroll-mt-10 pt-4 flex flex-col gap-5">
              <h2 className="text-lg md:text-xl font-bold text-slate-900 tracking-tight">
                9. Contact Us
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed">
                If you have questions about this Privacy Policy or our data practices,
                please reach out to us:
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

          </div>
        </div>
      </section>
    </main>
  );
}
