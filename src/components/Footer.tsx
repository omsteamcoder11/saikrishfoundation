import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#0B1120] text-gray-300">

      {/* Main Footer */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Column 1 - Brand */}
          <div className="flex flex-col gap-5 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="relative shrink-0 overflow-hidden" style={{ width: 72, height: 59 }}>
                <Image
                  src="/images/logo.webp"
                  alt="Sai Krish Foundation"
                  fill
                  sizes="72px"
                  style={{ objectFit: "contain", transform: "scale(1.35)" }}
                />
              </div>
              <div className="flex flex-col leading-tight gap-1 -ml-1">
                <span className="text-white font-black text-[15px] uppercase tracking-wide">
                  Sai Krish Foundation
                </span>
                <span
                  className="text-[10px] font-bold uppercase tracking-widest inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full w-fit"
                  style={{ color: "#2e9e3d", backgroundColor: "rgba(46,158,61,0.12)" }}
                >
                  NGO · Section 8 Company
                </span>
              </div>
            </div>

            <p className="text-gray-400 text-[13px] leading-relaxed">
              Committed to social upliftment through free education, women
              empowerment, sports, and free medical services across Tamil Nadu.
            </p>

            {/* CIN */}
            <div className="flex flex-col gap-1 border-l-2 border-gray-800 pl-3">
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                CIN
              </span>
              <span className="text-gray-300 font-bold text-[12px] tracking-wider">
                U88900TN2026NPL193276
              </span>
            </div>

            {/* Donate Button */}
            <Link
              href="/donate"
              className="group inline-flex items-center justify-center gap-2 text-white font-black text-[12px] uppercase tracking-widest px-6 py-3 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-orange-900/30 hover:-translate-y-0.5 active:scale-95 w-fit"
              style={{ background: "linear-gradient(135deg, #f08113 0%, #d45d00 100%)" }}
            >
              <span className="transition-transform duration-200 group-hover:scale-110">♥</span>
              Donate Now
            </Link>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-black text-[12px] uppercase tracking-widest pb-2 border-b border-gray-800">
              Quick Links
            </h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Programs", href: "/programs" },
                { label: "Gallery", href: "/gallery" },
                { label: "Contact", href: "/contact" },
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Terms & Conditions", href: "/terms" },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="group text-[13px] text-gray-400 hover:text-white transition-colors duration-200 w-fit flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-gray-700 group-hover:bg-[#f08113] transition-colors duration-200" />
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3 - Offices */}
          <div className="flex flex-col gap-5">
            <h4 className="text-white font-black text-[12px] uppercase tracking-widest pb-2 border-b border-gray-800">
              Our Offices
            </h4>

            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-black uppercase tracking-widest" style={{ color: "#f08113" }}>
                Registration Office
              </span>
              <p className="text-gray-400 text-[13px] leading-relaxed">
                PKM Nagar, Vandiyur,<br />
                Madurai - 625020
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-black uppercase tracking-widest" style={{ color: "#f08113" }}>
                Office Address
              </span>
              <p className="text-gray-400 text-[13px] leading-relaxed">
                2/768, Anumarpatti Bus Stop,<br />
                Laxmi Kanth Illam,<br />
                Vandiyur Main Road,<br />
                Madurai - 625020
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-black uppercase tracking-widest" style={{ color: "#f08113" }}>
                Branch Office
              </span>
              <p className="text-gray-400 text-[13px] leading-relaxed">
                Sameerviyas Nagar,<br />
                Thalamuthunagar Main (East),<br />
                Tuticorin - 628002
              </p>
            </div>
          </div>

          {/* Column 4 - Contact */}
          <div className="flex flex-col gap-5">
            <h4 className="text-white font-black text-[12px] uppercase tracking-widest pb-2 border-b border-gray-800">
              Contact Us
            </h4>

            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-black uppercase tracking-widest" style={{ color: "#f08113" }}>
                Phone
              </span>

              <a  href="tel:+917092653252"
                className="text-[13px] text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-2"
              >
                +91 70926 53252
              </a>

               <a href="tel:+917708480360"
                className="text-[13px] text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-2"
              >
                +91 77084 80360
              </a>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-black uppercase tracking-widest" style={{ color: "#f08113" }}>
                Email
              </span>

             <a   href="mailto:saikrishfoundation@gmail.com"
                className="text-[13px] text-gray-400 hover:text-white transition-colors duration-200 break-all"
              >
                saikrishfoundation@gmail.com
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
     {/* Bottom Bar */}
<div className="border-t border-gray-800">
  <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
    <p className="text-[11px] text-gray-500">
      © 2025 Sai Krish Foundation. All rights reserved.
    </p>
    <p className="text-[11px] text-gray-500">
      CIN: U88900TN2026NPL193276
    </p>
  </div>
  <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20 pb-4 flex justify-center sm:justify-end">
    <p className="text-[11px] text-gray-600">
      Developed by{" "}
      
       <a href="https://orangemegasoftware.com"
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-400 hover:text-white transition-colors duration-200 font-semibold"
      >
        OMS
      </a>
    </p>
  </div>
</div>

    </footer>
  );
}