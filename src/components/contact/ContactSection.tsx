"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const contactItems = [
  {
    icon: MapPin,
    title: "Registration Office",
    lines: ["68, Anumarpatti Bus Stop,", "Leksumi Kanth Il, Vandiyur Main Road,", "Madurai - 625020"],
    color: "#1565C0",
    bg: "#EFF6FF",
    mapUrl: "https://www.google.com/maps/search/68+Anumarpatti+Bus+Stop+Vandiyur+Main+Road+Madurai+625020",
  },
  {
    icon: MapPin,
    title: "Branch Office",
    lines: ["Sameerviyas Nagar,", "Thalamuthunagar Main (East),", "Tuticorin - 628002"],
    color: "#2E7D32",
    bg: "#F0FDF4",
    mapUrl: "https://www.google.com/maps/search/Sameerviyas+Nagar+Thalamuthunagar+Main+East+Tuticorin+628002",
  },
  {
    icon: Phone,
    title: "Phone",
    lines: ["7092653252", "7708480360"],
    color: "#E65100",
    bg: "#FFF7ED",
    mapUrl: null,
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["saikrishfoundation@gmail.com"],
    color: "#6A1B9A",
    bg: "#FAF5FF",
    mapUrl: null,
  },
  {
    icon: Clock,
    title: "Working Hours",
    lines: ["Mon - Sat: 9:00 AM – 6:00 PM"],
    color: "#0F766E",
    bg: "#F0FDFA",
    mapUrl: null,
  },
];

function ContactItem({ item }: { item: typeof contactItems[0] }) {
  const [hovered, setHovered] = useState(false);
  const Icon = item.icon;

  return (
    <div
      style={{ display: "flex", alignItems: "flex-start", gap: "18px" }}
    >
      <div style={{
        width: "44px",
        height: "44px",
        borderRadius: "12px",
        backgroundColor: item.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}>
        <Icon size={20} color={item.color} strokeWidth={2} />
      </div>

      <div style={{ paddingTop: "2px" }}>
        <p style={{
          fontSize: "0.75rem",
          fontWeight: "700",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "#CBD5E1",
          margin: "0 0 5px 0",
        }}>
          {item.title}
        </p>

        <div
          onMouseEnter={() => item.mapUrl && setHovered(true)}
          onMouseLeave={() => item.mapUrl && setHovered(false)}
          style={{ cursor: item.mapUrl ? "pointer" : "default" }}
        >
          {item.lines.map((line, i) => (
            <p key={i} style={{
              fontSize: "0.97rem",
              color: "#1E293B",
              margin: 0,
              lineHeight: 1.65,
              fontWeight: "500",
            }}>
              {line}
            </p>
          ))}

          {item.mapUrl && hovered && (
            
         <a    href={item.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                marginTop: "6px",
                fontSize: "0.82rem",
                fontWeight: "600",
                color: "#E65100",
                textDecoration: "none",
              }}
            >
              View on Google Maps →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `*New Message from Website*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Phone:* ${formData.phone}%0A*Message:* ${formData.message}`;
    window.open(`https://wa.me/917092653252?text=${message}`, "_blank");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const getInputStyle = (key: string): React.CSSProperties => ({
    width: "100%",
    padding: "12px 16px",
    borderRadius: "10px",
    border: focused === key ? "1.5px solid #E65100" : "1.5px solid #E5E7EB",
    fontSize: "0.95rem",
    color: "#111",
    backgroundColor: "#fff",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "inherit",
    transition: "border-color 0.2s",
  });

  return (
    <section style={{ padding: "80px 16px", backgroundColor: "#F8F9FB" }}>
      <div style={{ maxWidth: "1080px", margin: "0 auto" }}>

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <p style={{
            fontSize: "0.78rem",
            fontWeight: "700",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#E65100",
            marginBottom: "10px",
          }}>
            Reach Us
          </p>
          <h2 style={{
            fontSize: "clamp(1.6rem, 3vw, 2.3rem)",
            fontWeight: "800",
            color: "#0F172A",
            margin: "0 0 12px 0",
          }}>
            Get In Touch
          </h2>
          <p style={{
            fontSize: "0.98rem",
            color: "#64748B",
            maxWidth: "400px",
            margin: "0 auto",
            lineHeight: 1.7,
          }}>
            We'd love to hear from you. Reach out anytime.
          </p>
          <div style={{
            width: "40px",
            height: "3px",
            backgroundColor: "#E65100",
            borderRadius: "999px",
            margin: "16px auto 0",
          }} />
        </div>

        {/* Two Column */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "48px",
          alignItems: "start",
        }}>

          {/* LEFT */}
          <div>
            <h3 style={{
              fontSize: "1.1rem",
              fontWeight: "700",
              color: "#0F172A",
              margin: "0 0 6px 0",
            }}>
              Contact Information
            </h3>
            <p style={{
              fontSize: "0.88rem",
              color: "#94A3B8",
              margin: "0 0 36px 0",
              lineHeight: 1.6,
            }}>
              Find us at our offices or reach out directly.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
              {contactItems.map((item, index) => (
                <ContactItem key={index} item={item} />
              ))}
            </div>
          </div>

          {/* RIGHT — Form */}
          <div style={{
            backgroundColor: "#fff",
            borderRadius: "20px",
            padding: "36px 32px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
          }}>
            <h3 style={{
              fontSize: "1.1rem",
              fontWeight: "700",
              color: "#0F172A",
              margin: "0 0 4px 0",
            }}>
              Send Us a Message
            </h3>
            <p style={{
              fontSize: "0.88rem",
              color: "#94A3B8",
              margin: "0 0 28px 0",
              lineHeight: 1.6,
            }}>
              Fill the form and we'll respond via WhatsApp.
            </p>

            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: "18px" }}
            >
              {[
                { label: "Full Name", key: "name", type: "text", placeholder: "Your full name", required: true },
                { label: "Email Address", key: "email", type: "email", placeholder: "Your email address", required: true },
                { label: "Phone Number", key: "phone", type: "tel", placeholder: "Your phone number", required: false },
              ].map((field) => (
                <div key={field.key}>
                  <label style={{
                    fontSize: "0.82rem",
                    fontWeight: "600",
                    color: "#374151",
                    display: "block",
                    marginBottom: "7px",
                  }}>
                    {field.label}{field.required && <span style={{ color: "#E65100" }}> *</span>}
                  </label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    required={field.required}
                    value={formData[field.key as keyof typeof formData]}
                    onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                    onFocus={() => setFocused(field.key)}
                    onBlur={() => setFocused(null)}
                    style={getInputStyle(field.key)}
                  />
                </div>
              ))}

              <div>
                <label style={{
                  fontSize: "0.82rem",
                  fontWeight: "600",
                  color: "#374151",
                  display: "block",
                  marginBottom: "7px",
                }}>
                  Message <span style={{ color: "#E65100" }}>*</span>
                </label>
                <textarea
                  placeholder="Write your message..."
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  style={{ ...getInputStyle("message"), resize: "vertical" }}
                />
              </div>

              <button
                type="submit"
                style={{
                  backgroundColor: "#25D366",
                  color: "#fff",
                  border: "none",
                  borderRadius: "10px",
                  padding: "14px 28px",
                  fontSize: "0.95rem",
                  fontWeight: "700",
                  cursor: "pointer",
                  width: "100%",
                  letterSpacing: "0.03em",
                  marginTop: "4px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Send via WhatsApp
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
