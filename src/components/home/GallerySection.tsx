"use client";

import { useState } from "react";

const galleryItems = [
  { src: "/images/gallery1.webp", alt: "Free Library Program", rotated: true },
  { src: "/images/gallery2.webp", alt: "Women Welfare Event", rotated: true },
  { src: "/images/gallery3.webp", alt: "Free Medical Camp", rotated: true },
  { src: "/images/gallery4.webp", alt: "Women Sports Academy", rotated: true },
  { src: "/images/gallery5.webp", alt: "Organic Agriculture", rotated: true },
  { src: "/images/gallery7.webp", alt: "Community Outreach", rotated: true },
  { src: "/images/gallery8.webp", alt: "Education Initiative", rotated: true },
];

export default function GallerySection() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string; rotated: boolean } | null>(null);

  return (
    <>
      <style>{`
        .gs-section {
          padding: 60px 16px;
          background-color: #ffffff;
        }

        .gs-header {
          text-align: center;
          margin-bottom: 32px;
        }

        .gs-eyebrow {
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #E65100;
          margin: 0 0 10px;
        }

        .gs-heading {
          font-size: clamp(1.6rem, 3.5vw, 2.4rem);
          font-weight: 800;
          color: #1a1a1a;
          margin: 0 0 14px;
          line-height: 1.2;
        }

        .gs-subtext {
          font-size: clamp(0.92rem, 2vw, 1.05rem);
          color: #666;
          max-width: 460px;
          margin: 0 auto 16px;
          line-height: 1.7;
        }

        .gs-underline {
          width: 48px;
          height: 3px;
          background-color: #E65100;
          border-radius: 999px;
          margin: 16px auto 0;
        }

        .gs-instruction {
          text-align: center;
          font-size: 1.05rem;
          color: #4a5568;
          font-weight: 500;
          margin-bottom: 24px;
        }

        .gs-grid {
          display: grid;
          max-width: 1200px;
          margin: 0 auto;
          gap: 24px;
          grid-template-columns: repeat(3, 1fr);
        }

        .gs-item {
          border-radius: 12px;
          border: 3.5px solid #5cdca5;
          overflow: hidden;
          position: relative;
          aspect-ratio: 4/3;
          background: #f7f9fa;
          cursor: pointer;
          opacity: 0;
          transform: translateY(24px);
          animation: gsFadeIn 0.6s ease forwards;
        }

        .gs-item:nth-child(1) { animation-delay: 0s; }
        .gs-item:nth-child(2) { animation-delay: 0.08s; }
        .gs-item:nth-child(3) { animation-delay: 0.14s; }
        .gs-item:nth-child(4) { animation-delay: 0.2s; }
        .gs-item:nth-child(5) { animation-delay: 0.26s; }
        .gs-item:nth-child(6) { animation-delay: 0.32s; }
        .gs-item:nth-child(7) { animation-delay: 0.38s; }

        @keyframes gsFadeIn {
          to { opacity: 1; transform: translateY(0); }
        }

        .gs-img-wrap {
          position: absolute;
          inset: 0;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .gs-img-wrap img.normal {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          transition: transform 0.5s ease, filter 0.4s ease;
        }

        .gs-img-wrap img.rotated {
          position: absolute;
          width: 140%;
          height: 140%;
          object-fit: cover;
          object-position: center;
          transform: rotate(-90deg);
          transition: transform 0.5s ease, filter 0.4s ease;
        }

        .gs-item:hover .gs-img-wrap img.normal {
          filter: brightness(0.6);
          transform: scale(1.05);
        }

        .gs-item:hover .gs-img-wrap img.rotated {
          filter: brightness(0.6);
          transform: rotate(-90deg) scale(1.05);
        }

        .gs-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: 2;
          background: rgba(0,0,0,0.15);
        }

        .gs-item:hover .gs-overlay {
          opacity: 1;
        }

        .gs-overlay-btn {
          background: rgba(255,255,255,0.25);
          border: 2px solid rgba(255,255,255,0.95);
          color: #ffffff;
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          padding: 10px 24px;
          border-radius: 999px;
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          text-transform: uppercase;
          pointer-events: none;
          transform: translateY(10px);
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .gs-item:hover .gs-overlay-btn {
          transform: translateY(0);
        }

        .gs-btn-wrap {
          text-align: center;
          margin-top: 44px;
        }

        .gs-btn {
          display: inline-block;
          background-color: #E65100;
          color: #fff;
          font-weight: 700;
          font-size: 0.95rem;
          padding: 13px 34px;
          border-radius: 999px;
          text-decoration: none;
          transition: background-color 0.3s ease, transform 0.2s ease;
        }

        .gs-btn:hover {
          background-color: #bf360c;
          transform: scale(1.04);
        }

        /* Lightbox */
        .gs-lightbox {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(0,0,0,0.92);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: lbFadeIn 0.25s ease;
        }

        @keyframes lbFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .gs-lightbox-inner {
          position: relative;
          max-width: 90vw;
          max-height: 90vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .gs-lightbox-inner img {
          max-width: 90vw;
          max-height: 88vh;
          object-fit: contain;
          border-radius: 12px;
          box-shadow: 0 24px 80px rgba(0,0,0,0.6);
        }

        .gs-lightbox-inner img.rotated {
          transform: rotate(-90deg);
          max-width: 80vh;
          max-height: 90vw;
        }

        .gs-lightbox-close {
          position: fixed;
          top: 20px;
          right: 24px;
          width: 42px;
          height: 42px;
          background: rgba(255,255,255,0.15);
          border: 2px solid rgba(255,255,255,0.5);
          border-radius: 50%;
          color: #fff;
          font-size: 1.4rem;
          line-height: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.2s ease;
          backdrop-filter: blur(4px);
        }

        .gs-lightbox-close:hover {
          background: rgba(255,255,255,0.3);
        }

        .gs-lightbox-caption {
          position: fixed;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%);
          color: rgba(255,255,255,0.85);
          font-size: 0.9rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          background: rgba(0,0,0,0.4);
          padding: 6px 18px;
          border-radius: 999px;
          backdrop-filter: blur(4px);
          white-space: nowrap;
        }

        @media (max-width: 992px) {
          .gs-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
          }
        }

        @media (max-width: 600px) {
          .gs-section { padding: 40px 12px; }
          .gs-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .gs-item {
            aspect-ratio: 4/3;
            border-radius: 10px;
          }
        }
      `}</style>

      <section className="gs-section">
        <div className="gs-header">
          <p className="gs-eyebrow">Our Moments</p>
          <h2 className="gs-heading">Photo Gallery</h2>
          <p className="gs-subtext">
            Glimpses of our programs, events, and community impact
          </p>
          <div className="gs-underline" />
        </div>

        <p className="gs-instruction">Click on any image to view in full screen</p>

        <div className="gs-grid">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="gs-item"
              onClick={() => setLightbox(item)}
            >
              <div className="gs-img-wrap">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className={item.rotated ? "rotated" : "normal"}
                />
              </div>
              <div className="gs-overlay">
                <span className="gs-overlay-btn">Click to View</span>
              </div>
            </div>
          ))}
        </div>

        <div className="gs-btn-wrap">
          <a href="/gallery" className="gs-btn">View Full Gallery →</a>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="gs-lightbox"
          onClick={() => setLightbox(null)}
        >
          <div
            className="gs-lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              className={lightbox.rotated ? "rotated" : ""}
            />
          </div>

          <button
            className="gs-lightbox-close"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            ✕
          </button>

        </div>
      )}
    </>
  );
}