import React, { useState, useEffect, useRef } from "react";
import emailjs from '@emailjs/browser';

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Contact");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Home", "About", "Projects", "Contact"];

  return (
    <>
      <nav style={{
        position: "fixed", top: scrolled ? "12px" : "20px", left: "50%",
        transform: "translateX(-50%)", zIndex: 1000,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 28px", height: "56px",
        width: scrolled ? "min(780px, 92vw)" : "min(860px, 94vw)",
        borderRadius: "100px",
        background: scrolled ? "rgba(3,5,10,0.88)" : "rgba(3,5,10,0.5)",
        border: scrolled ? "1px solid rgba(91,255,176,0.12)" : "1px solid rgba(255,255,255,0.06)",
        backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
        boxShadow: scrolled ? "0 8px 32px rgba(0,0,0,0.4)" : "none",
        transition: "all 0.4s cubic-bezier(.16,1,.3,1)",
      }}>
        <a href="/" style={{
          fontFamily: "'Clash Display', sans-serif", fontWeight: 700,
          fontSize: "1rem", color: "#5bffb0", textDecoration: "none",
          letterSpacing: "-0.02em", display: "flex", alignItems: "center", gap: "8px",
        }}>
          <span style={{
            width: "28px", height: "28px", borderRadius: "8px",
            background: "rgba(91,255,176,0.12)", border: "1px solid rgba(91,255,176,0.25)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem",
          }}>AP</span>
          Adarsh Pal
        </a>

        <div style={{ display: "flex", gap: "4px", alignItems: "center" }} className="nav-links-desktop">
          {links.map((l) => (
            <a key={l} href={l === "Home" ? "/" : `/${l.toLowerCase()}`}
              onClick={() => setActive(l)}
              style={{
                fontFamily: "'Space Mono', monospace", fontSize: "0.68rem",
                letterSpacing: "0.5px", padding: "8px 18px", borderRadius: "100px",
                textDecoration: "none",
                color: active === l ? "#000" : "#777",
                background: active === l ? "#5bffb0" : "transparent",
                border: active === l ? "none" : "1px solid transparent",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => { if (active !== l) e.currentTarget.style.color = "#ccc"; }}
              onMouseLeave={(e) => { if (active !== l) e.currentTarget.style.color = "#777"; }}
            >{l}</a>
          ))}
        </div>

        <a href="/contact" className="nav-cta" style={{
          fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: "0.78rem",
          padding: "9px 22px", borderRadius: "100px",
          background: "rgba(91,255,176,0.1)", border: "1px solid rgba(91,255,176,0.25)",
          color: "#5bffb0", textDecoration: "none", transition: "all 0.25s ease",
        }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "#5bffb0"; e.currentTarget.style.color = "#000"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(91,255,176,0.1)"; e.currentTarget.style.color = "#5bffb0"; }}
        >Hire Me ↗</a>

        <button className="nav-hamburger" onClick={() => setMenuOpen(!menuOpen)} style={{
          display: "none", background: "none", border: "none", cursor: "pointer",
          padding: "6px", flexDirection: "column", gap: "5px",
        }}>
          {[0,1,2].map((i) => (
            <span key={i} style={{
              display: "block", width: "22px", height: "2px",
              background: "#aaa", borderRadius: "2px",
              opacity: menuOpen && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>
      </nav>

      {menuOpen && (
        <div style={{
          position: "fixed", top: "80px", left: "16px", right: "16px", zIndex: 999,
          background: "rgba(6,8,18,0.97)", backdropFilter: "blur(24px)",
          borderRadius: "20px", border: "1px solid rgba(255,255,255,0.07)",
          padding: "20px", display: "flex", flexDirection: "column", gap: "4px",
        }}>
          {links.map((l) => (
            <a key={l} href={l === "Home" ? "/" : `/${l.toLowerCase()}`}
              onClick={() => { setActive(l); setMenuOpen(false); }}
              style={{
                fontFamily: "'Space Mono', monospace", fontSize: "0.8rem",
                color: active === l ? "#5bffb0" : "#888", textDecoration: "none",
                padding: "14px 18px", borderRadius: "12px",
                background: active === l ? "rgba(91,255,176,0.08)" : "transparent",
                borderLeft: active === l ? "2px solid #5bffb0" : "2px solid transparent",
              }}
            >{l}</a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 680px) {
          .nav-links-desktop { display: none !important; }
          .nav-cta { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }
      `}</style>
    </>
  );
}

// ─── CURSOR GLOW ──────────────────────────────────────────────────────────────
function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (ref.current) {
        ref.current.style.left = e.clientX + "px";
        ref.current.style.top = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <div ref={ref} style={{
      pointerEvents: "none", position: "fixed", zIndex: 9999,
      width: "380px", height: "380px", borderRadius: "50%",
      background: "radial-gradient(circle, rgba(91,255,176,0.055), transparent 70%)",
      transform: "translate(-50%, -50%)", transition: "left .12s ease, top .12s ease",
    }} />
  );
}

// ─── CONTACT FORM ─────────────────────────────────────────────────────────────
function ContactForm() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSend = () => {
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    emailjs.send(
      "service_9sua5u2",
      "template_g5mqnli",
      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      },
      "PyvWM84TDXeDBga4s"
    )
    .then(() => {
      setSent(true);
      setLoading(false);
    })
    .catch((error) => {
      console.log(error);
      alert("Failed to send message");
      setLoading(false);
    });
  };

  return (
    <div>
      {sent ? (
        <div style={{
          padding: "40px", borderRadius: "20px",
          border: "1px solid rgba(91,255,176,0.2)",
          background: "rgba(91,255,176,0.04)", textAlign: "center",
        }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "16px" }}>✅</div>
          <h3 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "1.4rem", color: "#5bffb0", margin: "0 0 8px" }}>
            Message Sent!
          </h3>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#666", fontSize: "0.9rem", margin: 0 }}>
            I'll get back to you soon.
          </p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          
          {/* NAME */}
          <div>
            <label style={{
              fontFamily: "'Space Mono', monospace", fontSize: "0.63rem", color: "#444",
              display: "block", marginBottom: "9px", letterSpacing: "2px", textTransform: "uppercase",
            }}>YOUR NAME</label>
            <input
              type="text"
              name="name"
              placeholder="What's your name?"
              value={formData.name}
              onChange={handleChange}
              style={{
                width: "100%", padding: "14px 18px", background: "#080812",
                border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", color: "#eee",
              }}
            />
          </div>

          {/* EMAIL */}
          <div>
            <label style={{
              fontFamily: "'Space Mono', monospace", fontSize: "0.63rem", color: "#444",
              display: "block", marginBottom: "9px", letterSpacing: "2px", textTransform: "uppercase",
            }}>YOUR EMAIL</label>
            <input
              type="email"
              name="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
              style={{
                width: "100%", padding: "14px 18px", background: "#080812",
                border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", color: "#eee",
              }}
            />
          </div>

          {/* MESSAGE */}
          <div>
            <label style={{
              fontFamily: "'Space Mono', monospace", fontSize: "0.63rem", color: "#444",
              display: "block", marginBottom: "9px", letterSpacing: "2px", textTransform: "uppercase",
            }}>MESSAGE</label>
            <textarea
              name="message"
              placeholder="Tell me about your project or opportunity..."
              rows={5}
              value={formData.message}
              onChange={handleChange}
              style={{
                width: "100%", padding: "14px 18px", background: "#080812",
                border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", color: "#eee",
              }}
            />
          </div>

          {/* BUTTON */}
          <button
            type="button"
            onClick={handleSend}
            style={{
              width: "max-content", padding: "14px 42px", borderRadius: "12px",
              background: "linear-gradient(135deg, #5bffb0, #4d9fff)", color: "#000",
              fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: "0.95rem",
              border: "none", cursor: "pointer",
            }}
          >
            {loading ? "Sending..." : "Send Message →"}
          </button>

        </div>
      )}
    </div>
  );
}
    

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function Contact() {
  return (
    <div style={{ backgroundColor: "#03050a", color: "white", minHeight: "100vh", overflowX: "hidden" }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@500;600;700&family=Space+Mono:wght@400;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; }
        body { margin: 0; padding: 0; font-family: 'Plus Jakarta Sans', sans-serif; scroll-behavior: smooth; -webkit-font-smoothing: antialiased; }
        h1, h2, h3 { font-family: 'Clash Display', sans-serif; margin: 0; }

        body::before {
          content: ''; position: fixed; inset: 0; z-index: 0; pointer-events: none;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
          opacity: 0.022;
        }

        .section-box {
          margin: 28px 20px; padding: 80px 8%;
          border-radius: 36px; border: 1px solid rgba(255,255,255,0.05);
          background: rgba(255,255,255,0.012); position: relative; overflow: hidden;
        }

        .glow-line {
          height: 1px;
          background: linear-gradient(90deg, transparent, #5bffb0, transparent);
          margin: 0 0 60px; opacity: .3;
        }

        @keyframes slideUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        .anim-0 { animation: slideUp .8s cubic-bezier(.16,1,.3,1) both; }
        .anim-1 { animation: slideUp .8s cubic-bezier(.16,1,.3,1) .12s both; }
        .anim-2 { animation: slideUp .8s cubic-bezier(.16,1,.3,1) .24s both; }
        .anim-3 { animation: slideUp .8s cubic-bezier(.16,1,.3,1) .36s both; }

        .contact-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: start;
        }
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr; }
          .section-box { padding: 60px 6%; }
        }

        .footer-text {
          font-family: 'Space Mono', monospace; font-size: 0.7rem;
          letter-spacing: 1.5px; opacity: 0.22;
        }
      `}</style>

      <CursorGlow />
      <Navbar />

      {/* ══ HERO ══════════════════════════════════════════════ */}
      <section style={{ paddingTop: "140px", paddingBottom: "20px", textAlign: "center", position: "relative" }}>
        <div style={{
          position: "absolute", top: "60px", left: "50%", transform: "translateX(-50%)",
          width: "500px", height: "200px", pointerEvents: "none",
          background: "radial-gradient(ellipse, rgba(91,255,176,0.06), transparent 70%)",
          filter: "blur(40px)",
        }} />

        <div className="anim-0" style={{ position: "relative" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "5px 16px 5px 8px", borderRadius: "100px",
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)",
            fontFamily: "'Space Mono', monospace", fontSize: "0.65rem",
            letterSpacing: "2px", color: "#444", marginBottom: "24px",
          }}>
            <span style={{
              width: "20px", height: "20px", borderRadius: "6px",
              background: "rgba(91,255,176,0.12)", border: "1px solid rgba(91,255,176,0.2)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "0.6rem", color: "#5bffb0",
            }}>04</span>
            GET IN TOUCH
          </div>
        </div>

        <h1 className="anim-1" style={{
          fontFamily: "'Clash Display', sans-serif",
          fontSize: "clamp(2.8rem, 6vw, 5rem)",
          fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1.0,
          margin: "0 auto 20px", maxWidth: "700px",
        }}>
          Let's{" "}
          <span style={{
            background: "linear-gradient(90deg, #5bffb0, #4d9fff)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
          }}>Connect.</span>
        </h1>

        <p className="anim-2" style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1rem",
          color: "#555", maxWidth: "460px", margin: "0 auto", lineHeight: 1.8,
        }}>
          Open to internships, collaborations, and full-time roles in Data Science &amp; Analytics.
        </p>
      </section>

      {/* ══ FORM + INFO ═══════════════════════════════════════ */}
      <section className="section-box anim-3" style={{ marginTop: "40px", marginBottom: "80px" }}>
        <div className="glow-line" />
        <div className="contact-grid">

          {/* LEFT — Form */}
          <div>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.68rem", letterSpacing: "2px", color: "#5bffb0" }}>[SEND A MESSAGE]</span>
            <h2 style={{
              fontFamily: "'Clash Display', sans-serif",
              fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
              marginTop: "12px", marginBottom: "36px", letterSpacing: "-0.03em",
            }}>Drop Me a Line</h2>
            <ContactForm />
          </div>

          {/* RIGHT — Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.68rem", letterSpacing: "2px", color: "#4d9fff" }}>[DIRECT CONTACT]</span>
            <h2 style={{
              fontFamily: "'Clash Display', sans-serif",
              fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
              marginBottom: "8px", letterSpacing: "-0.03em",
            }}>Reach Out</h2>

            {[
              { icon: "✉", label: "Email",    value: "adarsh2430343@gmail.com",  href: "mailto:adarsh2430343@gmail.com", color: "#5bffb0" },
              { icon: "📞", label: "Phone",    value: "+91 70804 43721",           href: "tel:+917080443721",              color: "#4d9fff" },
              { icon: "📍", label: "Location", value: "Kanpur, Uttar Pradesh",     href: null,                            color: "#ffd166" },
            ].map((item) => (
              <a key={item.label}
                href={item.href || undefined}
                style={{
                  display: "flex", alignItems: "center", gap: "16px",
                  padding: "18px 20px", borderRadius: "16px",
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  textDecoration: "none", transition: "all .25s ease",
                  cursor: item.href ? "pointer" : "default",
                }}
                onMouseEnter={(e) => { if (item.href) { e.currentTarget.style.borderColor = item.color + "44"; e.currentTarget.style.background = item.color + "08"; }}}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.background = "rgba(255,255,255,0.025)"; }}
              >
                <div style={{
                  width: "42px", height: "42px", borderRadius: "12px",
                  background: item.color + "12", border: `1px solid ${item.color}25`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.1rem", flexShrink: 0,
                }}>{item.icon}</div>
                <div>
                  <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", color: "#444", letterSpacing: "1.5px", textTransform: "uppercase", margin: "0 0 4px" }}>{item.label}</p>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.88rem", color: "#ccc", margin: 0, fontWeight: 500 }}>{item.value}</p>
                </div>
              </a>
            ))}

            {/* Social buttons */}
            <div style={{ display: "flex", gap: "10px", marginTop: "10px", flexWrap: "wrap" }}>
              {[
                { name: "LinkedIn ↗",  url: "https://www.linkedin.com/in/adarsh-pal-5428b9324", color: "#0a66c2", disabled: false },
                { name: "Instagram ↗", url: "https://instagram.com/YOUR_INSTA_ID",               color: "#e1306c", disabled: false },
                { name: "GitHub",      url: null,                                                  color: "#888",    disabled: true  },
                { name: "Email ↗",     url: "mailto:adarsh2430343@gmail.com",                     color: "#5bffb0", disabled: false },
              ].map((s) => (
                <a key={s.name}
                  href={s.disabled ? undefined : s.url}
                  target={s.url && !s.url.startsWith("mailto") && !s.disabled ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  style={{
                    padding: "10px 20px", borderRadius: "100px",
                    border: "1px solid rgba(255,255,255,0.09)", color: "#555",
                    textDecoration: "none", fontFamily: "'Space Mono', monospace",
                    fontSize: "0.62rem", letterSpacing: "1px",
                    transition: "all .25s", opacity: s.disabled ? 0.3 : 1,
                    pointerEvents: s.disabled ? "none" : "auto",
                  }}
                  onMouseEnter={(e) => { if (!s.disabled) { e.currentTarget.style.borderColor = s.color; e.currentTarget.style.color = s.color; }}}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.09)"; e.currentTarget.style.color = "#555"; }}
                >{s.name}</a>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: "40px 8%", display: "flex", justifyContent: "space-between",
        alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.04)",
        flexWrap: "wrap", gap: "12px",
      }}>
        <span className="footer-text">ADARSH PAL // 2026 // BUILT WITH REACT</span>
        <span className="footer-text">BCA FINAL YEAR · DATA SCIENCE &amp; ANALYTICS</span>
      </footer>

    </div>
  );
}