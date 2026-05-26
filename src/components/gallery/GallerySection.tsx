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
        .gallery-section {
          padding: 72px 16px;
          background-color: #fff;
          min-height: 60vh;
        }

        .gallery-header {
          text-align: center;
          margin-bottom: 52px;
        }

        .gallery-eyebrow {
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #E65100;
          margin: 0 0 10px;
        }

        .gallery-heading {
          font-size: clamp(1.6rem, 3.5vw, 2.4rem);
          font-weight: 800;
          color: #1a1a1a;
          margin: 0 0 16px;
          line-height: 1.2;
        }

        .gallery-subtext {
          font-size: clamp(0.95rem, 2vw, 1.05rem);
          color: #555;
          max-width: 480px;
          margin: 0 auto;
          line-height: 1.7;
        }

        .gallery-underline {
          width: 48px;
          height: 3px;
          background-color: #E65100;
          border-radius: 999px;
          margin: 18px auto 0;
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          max-width: 1100px;
          margin: 0 auto;
        }

        .gallery-item {
          position: relative;
          border-radius: 14px;
          overflow: hidden;
          aspect-ratio: 4/3;
          background-color: #f0f0f0;
          cursor: pointer;
        }

        .gallery-img-wrapper {
          width: 100%;
          height: 100%;
          overflow: hidden;
          position: relative;
        }

        .gallery-item img {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          transform-origin: center center;
          transition: filter 0.35s ease;
        }

        .gallery-item:hover img {
          filter: brightness(0.85);
        }

        .gallery-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(0,0,0,0.55) 0%,
            transparent 60%
          );
          opacity: 0;
          transition: opacity 0.35s ease;
          display: flex;
          align-items: flex-end;
          padding: 16px;
          z-index: 2;
        }

        .gallery-item:hover .gallery-overlay {
          opacity: 1;
        }

        .gallery-overlay-text {
          font-size: 0.88rem;
          font-weight: 700;
          color: #fff;
          letter-spacing: 0.03em;
        }

        /* Tablet */
        @media (max-width: 900px) {
          .gallery-section {
            padding: 60px 14px;
          }
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 14px;
          }
          .gallery-header {
            margin-bottom: 40px;
          }
        }

        /* Mobile */
        @media (max-width: 500px) {
          .gallery-section {
            padding: 40px 10px;
          }
          .gallery-header {
            margin-bottom: 28px;
          }
          .gallery-grid {
            grid-template-columns: repeat(1, 1fr);
            gap: 12px;
          }
          .gallery-item {
            aspect-ratio: 16/9;
            border-radius: 10px;
          }
          .gallery-overlay {
            opacity: 1;
          }
          .gallery-eyebrow {
            font-size: 0.75rem;
          }
        }
      `}</style>

      <section className="gallery-section">
        <div className="gallery-header">
          <p className="gallery-eyebrow">Our Moments</p>
          <h2 className="gallery-heading">Photo Gallery</h2>
          <p className="gallery-subtext">
            Glimpses of our programs, events, and community impact
          </p>
          <div className="gallery-underline" />
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <div key={index} className="gallery-item">
              <div className="gallery-img-wrapper">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  style={{
                    transform: `translate(-50%, -50%) rotate(${item.rotate})`,
                  }}
                />
              </div>
              <div className="gallery-overlay">
                <span className="gallery-overlay-text">{item.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
