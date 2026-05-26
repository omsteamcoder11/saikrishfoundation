"use client";

import { useState } from "react";
import Image from "next/image";

export default function DonateUPI() {
  const [copied, setCopied] = useState(false);
  const upiId = "saikrishfoundation@sbi";

  const handleCopy = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section style={{ padding: "80px 16px", backgroundColor: "#F8F9FB" }}>
      <div style={{ maxWidth: "520px", margin: "0 auto" }}>

        {/* Card */}
        <div style={{
          backgroundColor: "#fff",
          borderRadius: "24px",
          padding: "48px 40px",
          boxShadow: "0 4px 32px rgba(0,0,0,0.08)",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "24px",
        }}>

          {/* Heading */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <p style={{
              fontSize: "0.78rem",
              fontWeight: "700",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#E65100",
              margin: 0,
            }}>
              Support Us
            </p>
            <h2 style={{
              fontSize: "clamp(1.4rem, 3vw, 2rem)",
              fontWeight: "800",
              color: "#0F172A",
              margin: 0,
            }}>
              Support Our Cause
            </h2>
            <p style={{
              fontSize: "0.92rem",
              color: "#64748B",
              margin: 0,
              lineHeight: 1.7,
            }}>
              Your contribution helps <strong style={{ color: "#0F172A" }}>Sai Krish Foundation</strong> make a difference.
            </p>
          </div>

          {/* QR Code Box */}
          <div style={{
            backgroundColor: "#F8F9FB",
            borderRadius: "16px",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "14px",
            width: "100%",
          }}>
            {/* QR Image */}
            <div style={{
              width: "200px",
              height: "200px",
              backgroundColor: "#fff",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid #E5E7EB",
              overflow: "hidden",
            }}>
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=${upiId}&pn=SaiKrishFoundation&cu=INR`}
                alt="UPI QR Code"
                width={200}
                height={200}
                style={{ display: "block" }}
              />
            </div>

            <p style={{
              fontSize: "0.82rem",
              fontWeight: "700",
              color: "#64748B",
              margin: 0,
              letterSpacing: "0.05em",
            }}>
              UPI ID: <span style={{ color: "#0F172A" }}>{upiId}</span>
            </p>

            <p style={{
              fontSize: "0.78rem",
              fontWeight: "600",
              color: "#E65100",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              margin: 0,
            }}>
              Scan to Pay
            </p>
          </div>

          {/* Copy UPI ID */}
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "8px" }}>
            <p style={{
              fontSize: "0.75rem",
              fontWeight: "700",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#94A3B8",
              margin: 0,
            }}>
              UPI ID
            </p>
            <div style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              border: "1.5px solid #E5E7EB",
              borderRadius: "10px",
              padding: "12px 16px",
              backgroundColor: "#FAFAFA",
            }}>
              <span style={{
                fontSize: "0.95rem",
                fontWeight: "600",
                color: "#1E293B",
              }}>
                {upiId}
              </span>
              <button
                onClick={handleCopy}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "4px",
                  color: copied ? "#2E7D32" : "#64748B",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  fontSize: "0.82rem",
                  fontWeight: "600",
                }}
              >
                {copied ? (
                  <>✅ Copied</>
                ) : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                    </svg>
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Accepted On */}
          <p style={{
            fontSize: "0.8rem",
            color: "#94A3B8",
            margin: 0,
          }}>
            Accepted on: GPay, PhonePe, Paytm, BHIM
          </p>

        </div>
      </div>
    </section>
  );
}
