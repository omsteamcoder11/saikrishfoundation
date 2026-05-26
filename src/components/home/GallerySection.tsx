"use client";

const galleryItems = [
  { src: "/images/gallery1.webp", alt: "Free Library Program", rotate: "-90deg" },
  { src: "/images/gallery2.webp", alt: "Women Welfare Event", rotate: "-90deg" },
  { src: "/images/gallery3.webp", alt: "Free Medical Camp", rotate: "-90deg" },
  { src: "/images/gallery4.webp", alt: "Women Sports Academy", rotate: "-90deg" },
  { src: "/images/gallery5.webp", alt: "Organic Agriculture", rotate: "-90deg" },
  { src: "/images/gallery7.webp", alt: "Community Outreach", rotate: "-90deg" },
  { src: "/images/gallery8.webp", alt: "Education Initiative", rotate: "-90deg" },
];

export default function GallerySection() {
  return (
    <>
      <style>{`
        .gs-section {
          padding: 72px 16px;
          background-color: #f9f9f9;
        }

        .gs-header {
          text-align: center;
          margin-bottom: 48px;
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
          margin: 0 auto;
          line-height: 1.7;
        }

        .gs-underline {
          width: 48px;
          height: 3px;
          background-color: #E65100;
          border-radius: 999px;
          margin: 16px auto 0;
        }

        .gs-grid {
          display: grid;
          max-width: 1100px;
          margin: 0 auto;
          gap: 14px;
          grid-template-columns: repeat(4, 1fr);
        }

        .gs-item-featured {
          grid-column: span 2;
          grid-row: span 2;
          border-radius: 16px;
          overflow: hidden;
          position: relative;
          aspect-ratio: 1/1;
          background: #e0e0e0;
          cursor: pointer;
        }

        .gs-item {
          border-radius: 16px;
          overflow: hidden;
          position: relative;
          aspect-ratio: 4/3;
          background: #e0e0e0;
          cursor: pointer;
        }

        .gs-item,
        .gs-item-featured {
          opacity: 0;
          transform: translateY(24px);
          animation: gsFadeIn 0.6s ease forwards;
        }

        .gs-item:nth-child(1) { animation-delay: 0s; }
        .gs-item:nth-child(2) { animation-delay: 0.1s; }
        .gs-item:nth-child(3) { animation-delay: 0.15s; }
        .gs-item:nth-child(4) { animation-delay: 0.2s; }
        .gs-item:nth-child(5) { animation-delay: 0.25s; }
        .gs-item:nth-child(6) { animation-delay: 0.3s; }
        .gs-item:nth-child(7) { animation-delay: 0.35s; }

        @keyframes gsFadeIn {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .gs-img-wrap {
          position: absolute;
          inset: 0;
          overflow: hidden;
          border-radius: 16px;
        }

        .gs-img-wrap img {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform 0.5s ease, filter 0.4s ease;
        }

        .gs-item:hover .gs-img-wrap img,
        .gs-item-featured:hover .gs-img-wrap img {
          filter: brightness(0.82);
        }

        .gs-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 65%);
          opacity: 0;
          transition: opacity 0.35s ease;
          display: flex;
          align-items: flex-end;
          padding: 14px 16px;
          z-index: 2;
          border-radius: 16px;
        }

        .gs-item:hover .gs-overlay,
        .gs-item-featured:hover .gs-overlay {
          opacity: 1;
        }

        .gs-overlay-text {
          font-size: 0.85rem;
          font-weight: 700;
          color: #fff;
          letter-spacing: 0.03em;
          transform: translateY(6px);
          transition: transform 0.35s ease;
        }

        .gs-item:hover .gs-overlay-text,
        .gs-item-featured:hover .gs-overlay-text {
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

        @media (max-width: 900px) {
          .gs-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }
          .gs-item-featured {
            grid-column: span 2;
            grid-row: span 1;
            aspect-ratio: 16/7;
          }
        }

        @media (max-width: 500px) {
          .gs-section {
            padding: 48px 12px;
          }
          .gs-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 10px;
          }
          .gs-item-featured {
            grid-column: span 2;
            grid-row: span 1;
            aspect-ratio: 16/8;
          }
          .gs-item {
            aspect-ratio: 1/1;
            border-radius: 12px;
          }
          .gs-overlay {
            opacity: 1;
          }
          .gs-overlay-text {
            transform: translateY(0);
            font-size: 0.75rem;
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

        <div className="gs-grid">
          {/* Featured */}
          <div className="gs-item-featured">
            <div className="gs-img-wrap">
              <img
                src={galleryItems[0].src}
                alt={galleryItems[0].alt}
                loading="lazy"
                style={{
                  transform: `translate(-50%, -50%) rotate(${galleryItems[0].rotate}) scale(1.38)`,
                }}
              />
            </div>
            <div className="gs-overlay">
              <span className="gs-overlay-text">{galleryItems[0].alt}</span>
            </div>
          </div>

          {/* Rest */}
          {galleryItems.slice(1).map((item, index) => (
            <div key={index} className="gs-item">
              <div className="gs-img-wrap">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  style={{
                    transform: `translate(-50%, -50%) rotate(${item.rotate}) scale(1.38)`,
                  }}
                />
              </div>
              <div className="gs-overlay">
                <span className="gs-overlay-text">{item.alt}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="gs-btn-wrap">
          <a href="/gallery" className="gs-btn">
            View Full Gallery →
          </a>
        </div>
      </section>
    </>
  );
}