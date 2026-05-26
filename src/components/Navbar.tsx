"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Program", href: "/programs" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className="sticky top-0 z-50 transition-all duration-300 bg-white"
        style={{
          boxShadow: scrolled
            ? "0 4px 20px -2px rgba(0, 0, 0, 0.05)"
            : "0 1px 0px #f3f4f6",
        }}
      >
        <nav className="max-w-[1440px] mx-auto px-4 md:px-12 lg:px-16 flex items-center justify-between h-[90px]">

          {/* Brand / Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 focus:outline-none group min-w-0">
            <div
              className="shrink-0 relative"
              style={{ width: 100, height: 100 }}
            >
              <Image
                src="/images/logo.webp"
                alt="Sai Krish Foundation"
                fill
                sizes="100px"
                style={{ objectFit: "contain" }}
                priority
              />
            </div>
            <div className="flex flex-col leading-tight min-w-0">
              <span
                className="font-black text-[13px] md:text-[17px] lg:text-[19px] uppercase tracking-wide truncate"
                style={{ color: "#116ec7", letterSpacing: "0.02em" }}
              >
                Sai Krish Foundation
              </span>
              <span
                className="text-[8px] md:text-[9.5px] lg:text-[10.5px] font-bold uppercase mt-0.5 truncate"
                style={{ color: "#2e9e3d", letterSpacing: "0.08em" }}
              >
                NGO &middot; Section 8 Company
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center justify-end flex-1 gap-10 xl:gap-14">
            <ul className="flex items-center gap-8 xl:gap-10 text-[15.5px] font-semibold tracking-wide">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="relative py-2 transition-colors duration-200 block"
                    >
                      <span className={isActive ? "text-[#116ec7] font-bold" : "text-gray-600 hover:text-[#116ec7]"}>
                        {link.label}
                      </span>
                      {isActive && (
                        <span
                          className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full"
                          style={{ background: "#116ec7" }}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/donate"
              className="inline-flex items-center gap-2 text-white font-black text-[14px] rounded-xl transition-all duration-200 active:scale-95 shadow-sm"
              style={{
                background: "linear-gradient(135deg, #f08113 0%, #d45d00 100%)",
                padding: "12px 28px",
                letterSpacing: "0.06em",
                whiteSpace: "nowrap",
                textTransform: "uppercase",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.opacity = "0.95";
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-0.5px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.opacity = "1";
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width={14} height={14}>
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              Donate Now
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden flex flex-col justify-center items-center w-11 h-11 rounded-xl transition-colors focus:outline-none shrink-0"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close Menu" : "Open Menu"}
          >
            <span
              className={`block w-5 h-[2.5px] rounded-full transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[7.5px]" : ""}`}
              style={{ background: "#116ec7" }}
            />
            <span
              className={`block w-[14px] h-[2.5px] rounded-full my-[5px] transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`}
              style={{ background: "#116ec7" }}
            />
            <span
              className={`block w-5 h-[2.5px] rounded-full transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7.5px]" : ""}`}
              style={{ background: "#116ec7" }}
            />
          </button>
        </nav>
      </header>

      {/* Mobile Backdrop */}
      <div
        onClick={() => setMenuOpen(false)}
        className={`lg:hidden fixed inset-0 z-30 bg-slate-900/30 backdrop-blur-sm transition-opacity duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation Menu"
        className={`lg:hidden fixed top-0 right-0 z-40 h-full w-[300px] bg-white flex flex-col transition-transform duration-300 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ boxShadow: "-10px 0 40px rgba(0,0,0,0.08)" }}
      >
        {/* Drawer Header */}
        <div
          className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: "1px solid #f3f4f6" }}
        >
          <div className="flex items-center gap-3">
            <div className="relative shrink-0" style={{ width: 52, height: 52 }}>
              <Image
                src="/images/logo.webp"
                alt="Logo"
                fill
                sizes="52px"
                style={{ objectFit: "contain" }}
              />
            </div>
            <div className="leading-tight">
              <p className="font-black text-[14px] uppercase tracking-wide" style={{ color: "#116ec7" }}>
                Sai Krish Foundation
              </p>
              <p className="text-[9px] font-bold uppercase mt-0.5" style={{ color: "#2e9e3d", letterSpacing: "0.06em" }}>
                NGO &middot; Section 8 Company
              </p>
            </div>
          </div>
          <button
            onClick={() => setMenuOpen(false)}
            className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-gray-100 transition text-gray-400 text-2xl focus:outline-none"
          >
            &times;
          </button>
        </div>

        {/* Drawer Links */}
        <ul className="flex flex-col px-3 py-4 gap-1 flex-1 overflow-y-auto overscroll-contain">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-[15px] font-bold transition-all ${
                    isActive ? "text-[#116ec7] bg-[#f0f7ff]" : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Drawer Footer */}
        <div className="px-4 py-6 border-t border-gray-100">
          <Link
            href="/donate"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center gap-2 w-full text-white font-extrabold text-[14px] py-3.5 rounded-xl transition-all uppercase tracking-wider"
            style={{ background: "linear-gradient(135deg, #f08113 0%, #d45d00 100%)" }}
          >
            Donate Now
          </Link>
        </div>
      </div>
    </>
  );
}
