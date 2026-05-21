"use client";

const galleryItems = [
  { src: "/images/gallery1.jpg", alt: "Free Library Program" },
  { src: "/images/gallery2.jpg", alt: "Women Welfare Event" },
  { src: "/images/gallery3.jpg", alt: "Free Medical Camp" },
  { src: "/images/gallery4.jpg", alt: "Women Sports Academy" },
  { src: "/images/gallery5.jpg", alt: "Organic Agriculture" },
  { src: "/images/gallery6.jpg", alt: "Community Outreach" },
  { src: "/images/gallery7.jpg", alt: "Education Initiative" },
  { src: "/images/gallery8.jpg", alt: "Health Awareness" },
  { src: "/images/gallery9.jpg", alt: "Sports Training" },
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

        .gallery-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
          display: block;
        }

        .gallery-item:hover img {
          transform: scale(1.07);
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
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 14px;
          }
        }

        /* Mobile */
        @media (max-width: 500px) {
          .gallery-section {
            padding: 48px 12px;
          }

          .gallery-header {
            margin-bottom: 36px;
          }

          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 10px;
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
              <img src={item.src} alt={item.alt} loading="lazy" />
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