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
    return () => window.removeEventListener("scroll", onScroll);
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
        className="sticky top-0 z-40 bg-white transition-shadow duration-300"
        style={{
          boxShadow: scrolled
            ? "0 2px 16px rgba(0,0,0,0.08)"
            : "0 1px 0 #e5e7eb",
        }}
      >
        <nav className="max-w-[1440px] mx-auto px-3 sm:px-8 lg:px-16 flex items-center justify-between h-[72px] sm:h-[80px] md:h-[88px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 shrink min-w-0 focus:outline-none">
            <div className="relative shrink-0 w-[68px] h-[45px] sm:w-[100px] sm:h-[67px] lg:w-[120px] lg:h-[80px]">
              <Image
                src="/images/logo.webp"
                alt="Sai Krish Foundation"
                fill
                sizes="120px"
                style={{ objectFit: "contain" }}
                priority
              />
            </div>
            <div className="flex flex-col leading-tight min-w-0">
              <span
                className="font-black text-[14px] sm:text-[16px] lg:text-[19px] uppercase tracking-wide truncate"
                style={{ color: "#116ec7" }}
              >
                Sai Krish Foundation
              </span>
              <span
                className="text-[8px] sm:text-[9px] lg:text-[10px] font-bold uppercase tracking-widest mt-0.5 truncate"
                style={{ color: "#2e9e3d" }}
              >
                NGO &middot; Section 8 Company
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <ul className="hidden lg:flex items-center gap-2 xl:gap-3 text-[15px] font-semibold">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="relative px-4 py-2.5 block rounded-lg transition-all duration-200 hover:bg-blue-50/70 group"
                  >
                    <span
                      className={
                        isActive
                          ? "text-[#116ec7] font-bold"
                          : "text-gray-500 group-hover:text-[#116ec7]"
                      }
                    >
                      {link.label}
                    </span>
                    <span
                      className={`absolute bottom-1 left-4 right-4 h-[2px] rounded-full transition-transform duration-300 origin-left ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                      style={{ background: "#116ec7" }}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop Donate Button */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 text-white font-black text-[13px] uppercase tracking-widest rounded-xl transition-all duration-200 active:scale-95 hover:opacity-90"
              style={{
                background: "linear-gradient(135deg, #f08113 0%, #d45d00 100%)",
                padding: "11px 26px",
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width={13} height={13}>
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              Donate Now
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden w-10 h-10 shrink-0 flex flex-col justify-center items-center gap-[5px] rounded-lg focus:outline-none"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close Menu" : "Open Menu"}
            aria-expanded={menuOpen}
          >
            <span
              className={`block h-[2px] rounded-full transition-all duration-300 origin-center ${
                menuOpen ? "w-5 rotate-45 translate-y-[7px]" : "w-5"
              }`}
              style={{ background: "#116ec7" }}
            />
            <span
              className={`block h-[2px] rounded-full transition-all duration-300 ${
                menuOpen ? "w-0 opacity-0" : "w-3.5 opacity-100"
              }`}
              style={{ background: "#116ec7" }}
            />
            <span
              className={`block h-[2px] rounded-full transition-all duration-300 origin-center ${
                menuOpen ? "w-5 -rotate-45 -translate-y-[7px]" : "w-5"
              }`}
              style={{ background: "#116ec7" }}
            />
          </button>
        </nav>
      </header>

      {/* Mobile Backdrop */}
      <div
        onClick={() => setMenuOpen(false)}
        className={`lg:hidden fixed inset-0 z-30 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation Menu"
        className={`lg:hidden fixed top-0 right-0 z-50 h-full w-[280px] sm:w-[320px] bg-white flex flex-col transition-transform duration-300 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ boxShadow: "-8px 0 32px rgba(0,0,0,0.1)" }}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 h-[72px] sm:h-[80px] md:h-[88px]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="relative shrink-0" style={{ width: 62, height: 41 }}>
              <Image
                src="/images/logo.webp"
                alt="Logo"
                fill
                sizes="62px"
                style={{ objectFit: "contain" }}
              />
            </div>
            <div className="min-w-0">
              <p className="font-black text-[13px] uppercase tracking-wide truncate" style={{ color: "#116ec7" }}>
                Sai Krish Foundation
              </p>
              <p className="text-[8px] font-bold uppercase tracking-widest mt-0.5 truncate" style={{ color: "#2e9e3d" }}>
                NGO &middot; Section 8 Company
              </p>
            </div>
          </div>
        </div>

        {/* Drawer Links */}
        <ul className="flex flex-col px-3 py-3 gap-1 flex-1 overflow-y-auto">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="relative flex items-center px-4 py-3 rounded-xl text-[14px] font-bold transition-all duration-200 hover:bg-blue-50/70 group overflow-hidden"
                >
                  <span
                    className={`absolute left-0 top-1/2 -translate-y-1/2 w-[3px] rounded-full transition-all duration-300 ${
                      isActive ? "h-6 opacity-100" : "h-0 opacity-0 group-hover:h-4 group-hover:opacity-100"
                    }`}
                    style={{ background: "#116ec7" }}
                  />
                  <span
                    className={`pl-3 ${
                      isActive ? "text-[#116ec7]" : "text-gray-600 group-hover:text-[#116ec7]"
                    }`}
                  >
                    {link.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Drawer Donate */}
        <div className="px-4 py-5 border-t border-gray-100">
          <Link
            href="/donate"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center gap-2 w-full text-white font-extrabold text-[13px] py-3.5 rounded-xl transition-all uppercase tracking-widest active:scale-95"
            style={{ background: "linear-gradient(135deg, #f08113 0%, #d45d00 100%)" }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width={13} height={13}>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            Donate Now
          </Link>
        </div>
      </div>
    </>
  );
}