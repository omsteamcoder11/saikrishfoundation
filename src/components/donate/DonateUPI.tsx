"use client";

import { useState } from "react";

export default function DonateUPI() {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(null), 2000);
  };

  const bankDetails: { label: string; value: string }[] = [
    { label: "Account Name", value: "SAI KRISH FOUNDATION" },
    { label: "Account Number", value: "50200121771744" },
    { label: "IFSC Code", value: "HDFC0002615" },
    { label: "Branch", value: "KK Nagar Branch, Madurai" },
    { label: "GPay Number", value: "7092653252" },
  ];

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
              Transfer directly to our bank account below.
            </p>
          </div>

          {/* Bank Icon */}
          <div style={{
            width: "64px",
            height: "64px",
            borderRadius: "50%",
            backgroundColor: "#FFF3E0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#E65100" strokeWidth="2">
              <rect x="3" y="10" width="18" height="11" rx="1"/>
              <path d="M3 10l9-7 9 7"/>
              <line x1="12" y1="10" x2="12" y2="21"/>
              <line x1="7" y1="10" x2="7" y2="21"/>
              <line x1="17" y1="10" x2="17" y2="21"/>
            </svg>
          </div>

          {/* Bank Details */}
          <div style={{
            backgroundColor: "#F8F9FB",
            borderRadius: "16px",
            padding: "24px",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}>
            {bankDetails.map(({ label, value }) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  border: "1.5px solid #E5E7EB",
                  borderRadius: "10px",
                  padding: "12px 16px",
                  backgroundColor: "#fff",
                  textAlign: "left",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{
                    fontSize: "0.72rem",
                    fontWeight: "700",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#94A3B8",
                  }}>
                    {label}
                  </span>
                  <span style={{
                    fontSize: "0.95rem",
                    fontWeight: "600",
                    color: "#1E293B",
                  }}>
                    {value}
                  </span>
                </div>

                {/* Copy button only for specific fields */}
                {["Account Number", "IFSC Code", "GPay Number"].includes(label) && (
                  <button
                    onClick={() => handleCopy(value, label)}
                    aria-label={copied === label ? "Copied" : `Copy ${label}`}
                    title={copied === label ? "Copied" : "Copy"}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: "6px",
                      color: copied === label ? "#2E7D32" : "#64748B",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {copied === label ? (
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                      </svg>
                    )}
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Footer note */}
          <p style={{
            fontSize: "0.8rem",
            color: "#94A3B8",
            margin: 0,
          }}>
            Accepted via: NEFT, RTGS, IMPS, GPay
          </p>

        </div>
      </div>
    </section>
  );
}