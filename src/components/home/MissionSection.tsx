"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function MissionSection() {
  return (
    <>
      <style>{`
        .photo-inner img {
          transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1),
                      filter 0.6s ease !important;
        }
        .photo-inner:hover img {
          transform: scale(1.08) !important;
          filter: brightness(1.06) !important;
        }
      `}</style>

      <section className="w-full py-20 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left - Images */}
          <div className="flex flex-col gap-4">

            {/* Main Image */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              whileHover={{ y: -6 }}
              style={{
                borderRadius: "16px",
                overflow: "hidden",
                position: "relative",
                width: "100%",
                height: "clamp(260px, 30vw, 400px)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
              }}
            >
              <div className="photo-inner" style={{ width: "100%", height: "100%", position: "relative" }}>
                <Image
                  src="/images/child3.webp"
                  alt="Sai Krish Foundation Mission"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                  priority
                />
              </div>
            </motion.div>

            {/* Two Child Images */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
                whileHover={{ y: -5, boxShadow: "0 16px 40px rgba(240,129,19,0.22)" }}
                style={{
                  borderRadius: "14px",
                  overflow: "hidden",
                  position: "relative",
                  width: "100%",
                  height: "clamp(140px, 15vw, 200px)",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.09)",
                }}
              >
                <div className="photo-inner" style={{ width: "100%", height: "100%", position: "relative" }}>
                  <Image
                    src="/images/child1.webp"
                    alt="Child Education Initiative"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.55 }}
                whileHover={{ y: -5, boxShadow: "0 16px 40px rgba(240,129,19,0.22)" }}
                style={{
                  borderRadius: "14px",
                  overflow: "hidden",
                  position: "relative",
                  width: "100%",
                  height: "clamp(140px, 15vw, 200px)",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.09)",
                }}
              >
                <div className="photo-inner" style={{ width: "100%", height: "100%", position: "relative" }}>
                  <Image
                    src="/images/child2.webp"
                    alt="Child Welfare Program"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-[2px]" style={{ background: "#f08113" }} />
              <span className="text-[11px] font-black uppercase tracking-[0.18em]" style={{ color: "#f08113" }}>
                About Us
              </span>
            </div>

            <h2
              className="text-[28px] md:text-[38px] lg:text-[44px] font-black leading-tight"
              style={{ color: "#0f172a" }}
            >
              Sai Krish Foundation
            </h2>

            <p className="text-[15px] md:text-[16px] text-gray-600 leading-relaxed">
              Sai Krish Foundation (NGO · Section 8 Company) is committed to social
              upliftment through free education support, women empowerment programs,
              women's sports, and free medical services.
            </p>

            <p className="text-[15px] md:text-[16px] text-gray-600 leading-relaxed">
              With a focus on sustainable development and community engagement, we aim
              to create lasting impact through our various initiatives — from providing
              educational resources to conducting health camps, global warming awareness,
              and modern organic agriculture farming. We are dedicated to improving lives.
            </p>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 font-black text-[13px] uppercase tracking-widest mt-2 transition-all duration-200 group w-fit"
              style={{ color: "#f08113" }}
            >
              Discover Our Story
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </Link>
          </motion.div>

        </div>
      </section>
    </>
  );
}