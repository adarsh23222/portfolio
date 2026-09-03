import React, { useEffect, useState, useRef } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active,   setActive]   = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Home", "About", "Projects", "Contact"];

  return (
    <>
      <nav style={{
        position:       "fixed",
        top:            scrolled ? "12px" : "20px",
        left:           "50%",
        transform:      "translateX(-50%)",
        zIndex:         1000,
        display:        "flex",
        alignItems:     "center",
        justifyContent: "space-between",
        padding:        "0 28px",
        height:         "56px",
        width:          scrolled ? "min(780px, 92vw)" : "min(860px, 94vw)",
        borderRadius:   "100px",
        background:     scrolled ? "rgba(3,5,10,0.88)" : "rgba(3,5,10,0.5)",
        border:         scrolled ? "1px solid rgba(91,255,176,0.12)" : "1px solid rgba(255,255,255,0.06)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        boxShadow:      scrolled ? "0 8px 32px rgba(0,0,0,0.4)" : "none",
        transition:     "all 0.4s cubic-bezier(.16,1,.3,1)",
      }}>
        <a href="/" style={{
          fontFamily: "'Clash Display', sans-serif", fontWeight: 700,
          fontSize: "1rem", color: "#5bffb0", textDecoration: "none",
          letterSpacing: "-0.02em", display: "flex", alignItems: "center", gap: "8px",
        }}>
          <span style={{
            width: "28px", height: "28px", borderRadius: "8px",
            background: "rgba(91,255,176,0.12)", border: "1px solid rgba(91,255,176,0.25)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "0.75rem",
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
                color:      active === l ? "#000" : "#777",
                background: active === l ? "#5bffb0" : "transparent",
                border:     active === l ? "none" : "1px solid transparent",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => { if (active !== l) { e.currentTarget.style.color = "#ccc"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}}
              onMouseLeave={(e) => { if (active !== l) { e.currentTarget.style.color = "#777"; e.currentTarget.style.borderColor = "transparent"; }}}
            >{l}</a>
          ))}
        </div>

        <a href="/contact" className="nav-cta" style={{
          fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: "0.78rem",
          padding: "9px 22px", borderRadius: "100px",
          background: "rgba(91,255,176,0.1)", border: "1px solid rgba(91,255,176,0.25)",
          color: "#5bffb0", textDecoration: "none", letterSpacing: "0.01em", transition: "all 0.25s ease",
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
              background: "#aaa", borderRadius: "2px", transition: "all 0.3s ease",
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
                transition: "all 0.2s ease",
              }}
            >{l}</a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 680px) {
          .nav-links-desktop { display: none !important; }
          .nav-cta           { display: none !important; }
          .nav-hamburger     { display: flex !important; }
        }
      `}</style>
    </>
  );
}

// ─── HOOKS ────────────────────────────────────────────────────────────────────
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// ─── DATA ─────────────────────────────────────────────────────────────────────
const SKILLS = [
  { name: "Python",              level: 85, color: "#5bffb0" },
  { name: "Data Analysis",       level: 80, color: "#4d9fff" },
  { name: "Machine Learning",    level: 75, color: "#ff6b9d" },
  { name: "SQL",                 level: 78, color: "#ffd166" },
  { name: "Power BI / Tableau",  level: 70, color: "#5bffb0" },
  { name: "Statistics",          level: 82, color: "#4d9fff" },
];

const FEATURED_PROJECTS = [
  { num: "01", title: "Project Coming Soon", desc: "Details will be added shortly.", tags: [], accent: "#5bffb0" },
  { num: "02", title: "Project Coming Soon", desc: "Details will be added shortly.", tags: [], accent: "#4d9fff" },
  { num: "03", title: "Project Coming Soon", desc: "Details will be added shortly.", tags: [], accent: "#ff6b9d" },
  { num: "04", title: "Project Coming Soon", desc: "Details will be added shortly.", tags: [], accent: "#ffd166" },
  { num: "05", title: "Project Coming Soon", desc: "Details will be added shortly.", tags: [], accent: "#5bffb0" },
  { num: "06", title: "Project Coming Soon", desc: "Details will be added shortly.", tags: [], accent: "#4d9fff" },
  { num: "07", title: "Project Coming Soon", desc: "Details will be added shortly.", tags: [], accent: "#ff6b9d" },
];

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────
function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (ref.current) {
        ref.current.style.left = e.clientX + "px";
        ref.current.style.top  = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return <div ref={ref} className="cursor-glow" />;
}

function SkillBar({ skill, delay }) {
  const ref = useRef(null);
  const [animated, setAnimated] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !animated) setTimeout(() => setAnimated(true), delay); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [animated, delay]);

  return (
    <div ref={ref}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.82rem", color: "#ddd", letterSpacing: "0.5px" }}>{skill.name}</span>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.75rem", color: skill.color, fontWeight: "700" }}>{skill.level}%</span>
      </div>
      <div style={{ background: "rgba(255,255,255,0.07)", borderRadius: "100px", height: "6px", overflow: "hidden" }}>
        <div style={{
          height: "100%", borderRadius: "100px",
          background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`,
          width: animated ? `${skill.level}%` : "0%",
          transition: "width 1.4s cubic-bezier(.16,1,.3,1)",
          boxShadow: `0 0 10px ${skill.color}66`,
        }} />
      </div>
    </div>
  );
}

// ─── PROFILE CARD ─────────────────────────────────────────────────────────────
function ProfileCard() {
  const iconBase = {
    width: "36px", height: "36px", borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.1)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "'Space Mono', monospace", fontSize: "0.65rem",
    color: "#777", textDecoration: "none", transition: "all .25s ease",
    background: "rgba(255,255,255,0.03)",
  };

  return (
    <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "flex-start", width: "100%" }}>
      {/* Gradient border wrapper */}
      <div style={{
        position: "relative",
        padding: "2px",
        borderRadius: "28px",
        background: "linear-gradient(135deg, rgba(91,255,176,0.4) 0%, rgba(77,159,255,0.2) 50%, rgba(255,255,255,0.05) 100%)",
        boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 60px rgba(91,255,176,0.07)",
        width: "fit-content",
      }}>
        {/* Inner card */}
        <div style={{
          borderRadius: "26px",
          padding: "28px 24px 22px",
          background: "linear-gradient(160deg, #0b0f1a 0%, #070a12 100%)",
          width: "300px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}>

          {/* Top inner glow */}
          <div style={{
            position: "absolute", top: "-40px", left: "50%", transform: "translateX(-50%)",
            width: "180px", height: "80px",
            background: "radial-gradient(ellipse, rgba(91,255,176,0.1), transparent 70%)",
            pointerEvents: "none",
          }} />

          {/* Label */}
          <p style={{
            fontFamily: "'Space Mono', monospace", fontSize: "0.6rem",
            letterSpacing: "3px", color: "#334433", textTransform: "uppercase",
            marginBottom: "18px", position: "relative", margin: "0 0 18px",
          }}>— PROFILE —</p>

          {/* Circle photo */}
          <div style={{
            width: "130px", height: "130px", borderRadius: "50%",
            margin: "0 auto 20px",
            padding: "3px",
            background: "linear-gradient(135deg, #5bffb0 0%, #4d9fff 60%, rgba(91,255,176,0.3) 100%)",
            boxShadow: "0 0 36px rgba(91,255,176,0.28), 0 8px 24px rgba(0,0,0,0.5)",
          }}>
            <div style={{
              width: "100%", height: "100%", borderRadius: "50%",
              overflow: "hidden", background: "#0a0a14",
              border: "2px solid #070a12",
            }}>
              <img
                src="/adarsh.jpg"
                alt="Adarsh Pal"
                style={{
                  width: "100%", height: "100%",
                  objectFit: "cover", objectPosition: "top",
                  display: "block",
                }}
              />
            </div>
          </div>

          {/* Name */}
          <h3 style={{
            fontFamily: "'Clash Display', sans-serif", fontWeight: 700,
            fontSize: "1.15rem", color: "#eee", letterSpacing: "-0.02em",
            margin: "0 0 8px",
          }}>Adarsh Pal</h3>

          {/* Role badge */}
          <div style={{
            display: "inline-block", padding: "4px 14px", borderRadius: "100px",
            background: "rgba(91,255,176,0.08)", border: "1px solid rgba(91,255,176,0.18)",
            fontFamily: "'Space Mono', monospace", fontSize: "0.58rem",
            color: "#5bffb0", letterSpacing: "1px", marginBottom: "20px",
          }}>BCA Final Year · Data Science</div>

          {/* Divider */}
          <div style={{
            height: "1px",
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent)",
            margin: "0 0 16px",
          }} />

          {/* Contact rows */}
          {[
            { icon: "✉", text: "adarsh2430343@gmail.com" },
            { icon: "📍", text: "Kanpur, Uttar Pradesh" },
            { icon: "📞", text: "+91 70804 43721" },
          ].map((item) => (
            <div key={item.icon} style={{
              display: "flex", alignItems: "center", gap: "10px",
              padding: "9px 12px", borderRadius: "10px",
              background: "rgba(255,255,255,0.025)",
              border: "1px solid rgba(255,255,255,0.04)",
              marginBottom: "8px", textAlign: "left",
            }}>
              <span style={{ fontSize: "0.75rem", opacity: 0.7, flexShrink: 0 }}>{item.icon}</span>
              <span style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "0.76rem", color: "#888", fontWeight: 500,
                wordBreak: "break-all", lineHeight: 1.4,
              }}>{item.text}</span>
            </div>
          ))}

          {/* Social icons */}
          <div style={{ display: "flex", justifyContent: "center", gap: "10px", margin: "16px 0" }}>
            <a
              href="https://www.linkedin.com/in/adarsh-pal-5428b9324"
              target="_blank" rel="noopener noreferrer"
              style={iconBase}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#0a66c2";
                e.currentTarget.style.color = "#0a66c2";
                e.currentTarget.style.background = "rgba(10,102,194,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.color = "#777";
                e.currentTarget.style.background = "rgba(255,255,255,0.03)";
              }}
            >in</a>

            <div style={{ ...iconBase, opacity: 0.35, cursor: "not-allowed" }}>gh</div>
          </div>

          {/* Download CV */}
          <a href="/cv.pdf" download style={{ display: "block", textDecoration: "none" }}>
            <button
              style={{
                width: "100%", padding: "12px 0", borderRadius: "12px",
                background: "linear-gradient(135deg, #5bffb0, #4d9fff)",
                color: "#000", fontFamily: "'Clash Display', sans-serif",
                fontWeight: 700, fontSize: "0.85rem", border: "none",
                cursor: "pointer", letterSpacing: "0.02em",
                transition: "opacity .25s, transform .25s, box-shadow .25s",
                boxShadow: "0 4px 20px rgba(91,255,176,0.2)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = "0.88";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 10px 28px rgba(91,255,176,0.35)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = "1";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(91,255,176,0.2)";
              }}
            >Download CV ↓</button>
          </a>

        </div>
      </div>
    </div>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function Home() {
  const [particlesInit, setParticlesInit] = useState(false);

  useScrollReveal();

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setParticlesInit(true));
  }, []);

  const particlesOptions = {
    fullScreen: { enable: false },
    particles: {
      number: { value: 180, density: { enable: true, area: 800 } },
      color: { value: ["#5bffb0", "#ffffff", "#4d9fff"] },
      shape: { type: "circle" },
      opacity: { value: { min: 0.05, max: 0.3 } },
      size:    { value: { min: 1,    max: 3   } },
      move: {
        enable: true, speed: 1.4, direction: "none",
        random: true, outModes: { default: "out" },
        attract: { enable: true, rotateX: 600, rotateY: 1200 },
      },
    },
    interactivity: {
      events: { onHover: { enable: true, mode: "bubble" } },
      modes:  { bubble: { size: 7, distance: 110, duration: 2, opacity: 0.85 } },
    },
  };

  return (
    <div style={{ backgroundColor: "#03050a", color: "white", minHeight: "100vh", overflowX: "hidden" }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@500;600;700&family=Space+Mono:wght@400;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; }
        body {
          margin: 0; padding: 0;
          font-family: 'Plus Jakarta Sans', sans-serif;
          scroll-behavior: smooth;
          -webkit-font-smoothing: antialiased;
        }
        h1, h2, h3 { font-family: 'Clash Display', sans-serif; margin: 0; letter-spacing: -0.02em; }

        body::before {
          content: ''; position: fixed; inset: 0; z-index: 0; pointer-events: none;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
          opacity: 0.025;
        }

        .section-box {
          margin: 32px 20px; padding: 100px 8%;
          border-radius: 36px; border: 1px solid rgba(255,255,255,0.05);
          background: rgba(255,255,255,0.015); position: relative; overflow: hidden;
          transition: border-color 0.4s ease;
        }

        .reveal { opacity: 0; transform: translateY(36px); transition: opacity .8s cubic-bezier(.16,1,.3,1), transform .8s cubic-bezier(.16,1,.3,1); }
        .reveal.is-visible { opacity: 1; transform: translateY(0); }
        .reveal-delay-1 { transition-delay: .1s; }
        .reveal-delay-2 { transition-delay: .22s; }
        .reveal-delay-3 { transition-delay: .34s; }
        .reveal-delay-4 { transition-delay: .46s; }

        .cursor-glow {
          pointer-events: none; position: fixed; z-index: 9999;
          width: 380px; height: 380px; border-radius: 50%;
          background: radial-gradient(circle, rgba(91,255,176,0.06), transparent 70%);
          transform: translate(-50%, -50%); transition: left .12s ease, top .12s ease;
        }

        .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
        @media (max-width: 900px) {
          .two-col { grid-template-columns: 1fr; }
          .section-box { padding: 70px 6%; }
        }

        .glow-line { height: 1px; background: linear-gradient(90deg, transparent, #5bffb0, transparent); margin: 0 0 70px; opacity: .35; }

        .tag {
          display: inline-block; padding: 5px 14px; border-radius: 100px;
          background: rgba(255,255,255,0.06); color: #888;
          font-family: 'Space Mono', monospace; font-size: 0.65rem;
          letter-spacing: 1px; margin-right: 8px; margin-top: 8px;
          transition: background .2s, color .2s;
        }
        .tag:hover { background: rgba(91,255,176,0.1); color: #5bffb0; }

        .project-card {
          border: 1px solid rgba(255,255,255,0.07); border-radius: 22px; padding: 36px;
          background: rgba(255,255,255,0.025);
          transition: border-color .3s, background .3s, transform .3s;
          position: relative; overflow: hidden;
        }
        .project-card:hover { border-color: rgba(91,255,176,0.2); background: rgba(91,255,176,0.03); transform: translateY(-6px); }
        .project-card::after {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(105deg, transparent 40%, rgba(91,255,176,0.04) 50%, transparent 60%);
          transform: translateX(-100%); transition: transform 0.5s ease;
        }
        .project-card:hover::after { transform: translateX(100%); }

        .btn-primary {
          display: inline-flex; align-items: center; gap: 9px; padding: 14px 32px;
          border-radius: 100px; background: #5bffb0; color: #000;
          font-family: 'Clash Display', sans-serif; font-weight: 700; font-size: 0.92rem;
          letter-spacing: 0.02em; border: none; cursor: pointer; text-decoration: none;
          transition: box-shadow .3s, transform .2s;
        }
        .btn-primary:hover { box-shadow: 0 0 36px rgba(91,255,176,0.45); transform: translateY(-2px); }

        .btn-outline {
          display: inline-flex; align-items: center; gap: 9px; padding: 14px 32px;
          border-radius: 100px; border: 1px solid rgba(255,255,255,0.12); color: #aaa;
          text-decoration: none; font-family: 'Clash Display', sans-serif;
          font-weight: 600; font-size: 0.92rem; transition: border-color .3s, color .3s;
        }
        .btn-outline:hover { border-color: #5bffb0; color: #5bffb0; }

        .send-btn {
          padding: 15px 42px; border-radius: 12px;
          background: linear-gradient(135deg, #5bffb0, #4d9fff); color: #000;
          font-family: 'Clash Display', sans-serif; font-weight: 700; font-size: 1rem;
          border: none; cursor: pointer; transition: opacity .3s, transform .2s, box-shadow .3s;
          letter-spacing: 0.02em;
        }
        .send-btn:hover { opacity: .88; transform: translateY(-2px); box-shadow: 0 12px 28px rgba(91,255,176,.35); }

        .custom-input {
          width: 100%; padding: 15px 18px; background: #080812;
          border: 1px solid rgba(255,255,255,0.09); border-radius: 12px; color: #eee;
          font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.95rem; outline: none; transition: .3s;
        }
        .custom-input::placeholder { color: #444; }
        .custom-input:focus { border-color: #5bffb0; background: #0b0b1a; box-shadow: 0 0 0 3px rgba(91,255,176,.08); color: #fff; }

        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(50px); } to { opacity: 1; transform: translateY(0); } }
        .anim-0 { animation: slideUp .9s cubic-bezier(.16,1,.3,1) both; }
        .anim-1 { animation: slideUp .9s cubic-bezier(.16,1,.3,1) .15s both; }
        .anim-2 { animation: slideUp .9s cubic-bezier(.16,1,.3,1) .3s both; }

        .stagger > * { opacity: 0; transform: translateY(24px); animation: slideUp 0.7s cubic-bezier(.16,1,.3,1) forwards; }
        .stagger > *:nth-child(1) { animation-delay: 0.05s; }
        .stagger > *:nth-child(2) { animation-delay: 0.15s; }
        .stagger > *:nth-child(3) { animation-delay: 0.25s; }
        .stagger > *:nth-child(4) { animation-delay: 0.35s; }

        @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
        .shimmer-text {
          background: linear-gradient(90deg, #5bffb0 0%, #fff 40%, #4d9fff 60%, #5bffb0 100%);
          background-size: 200% auto; -webkit-background-clip: text;
          -webkit-text-fill-color: transparent; background-clip: text;
          animation: shimmer 4s linear infinite;
        }

        .badge-pulse { position: relative; }
        .badge-pulse::before {
          content: ''; position: absolute; inset: -4px; border-radius: 100px;
          border: 1px solid rgba(91,255,176,0.4); animation: pulseRing 2s ease-out infinite;
        }
        @keyframes pulseRing { 0% { transform: scale(1); opacity: 0.6; } 100% { transform: scale(1.55); opacity: 0; } }

        .stat-item { transition: transform 0.3s cubic-bezier(.16,1,.3,1); cursor: default; }
        .stat-item:hover { transform: translateY(-6px); }
        .stat-item:hover .stat-val { color: #fff; }

        @keyframes scrollBounce { 0%, 100% { transform: translateY(0); opacity: 1; } 50% { transform: translateY(8px); opacity: 0.4; } }
        .scroll-indicator { animation: scrollBounce 2s ease-in-out infinite; }

        .about-img-wrap img { transition: transform 0.6s cubic-bezier(.16,1,.3,1); }
        .about-img-wrap:hover img { transform: scale(1.04); }

        .project-num { font-family: 'Space Mono', monospace; font-size: 0.68rem; letter-spacing: 2px; margin-bottom: 14px; }
        .project-title { font-family: 'Clash Display', sans-serif; font-size: 1.2rem; margin-bottom: 12px; letter-spacing: -0.01em; }
        .project-desc { font-family: 'Plus Jakarta Sans', sans-serif; color: #666; line-height: 1.82; font-size: 0.9rem; }
        .project-link { font-family: 'Space Mono', monospace; font-size: 0.67rem; color: #444; letter-spacing: 0.5px; transition: color .2s; }
        .project-link:hover { color: #5bffb0; }

        .footer-text { font-family: 'Space Mono', monospace; font-size: 0.7rem; letter-spacing: 1.5px; opacity: 0.25; }

        .coming-soon-badge {
          display: inline-block; padding: 3px 10px; border-radius: 100px;
          background: rgba(91,255,176,0.06); border: 1px solid rgba(91,255,176,0.12);
          font-family: 'Space Mono', monospace; font-size: 0.6rem;
          color: #5bffb0; letter-spacing: 1px; margin-bottom: 12px;
        }
      `}</style>

      <CursorGlow />
      <Navbar />

      {/* ══ 1. HERO ══════════════════════════════════════════ */}
      <section className="section-box" style={{ paddingTop: "120px", minHeight: "95vh" }}>
        <div className="two-col" style={{ alignItems: "flex-start", gap: "40px" }}>

          {/* LEFT */}
          <div>
            <div className="anim-0">
              <div className="badge-pulse" style={{
                display: "inline-block", padding: "6px 16px", borderRadius: "20px",
                background: "rgba(91,255,176,0.08)", border: "1px solid rgba(91,255,176,0.15)",
                color: "#5bffb0", fontFamily: "'Space Mono', monospace",
                fontSize: "0.7rem", letterSpacing: "1.5px", marginBottom: "28px",
              }}>
                ● &nbsp;AVAILABLE FOR WORK
              </div>
            </div>

            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.15rem", fontWeight: 600, color: "#aaa", marginBottom: "12px", letterSpacing: "0.01em" }} className="anim-1">
              Hi, I'm Adarsh Pal,
            </p>

            <h1 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "clamp(2.6rem, 5.5vw, 4.2rem)", fontWeight: 700, color: "#5bffb0", lineHeight: 1.05, marginBottom: "22px", letterSpacing: "-0.03em" }} className="anim-1">
              BCA Final Year<br />
              <span className="shimmer-text">Student</span>
            </h1>

            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "1.02rem", color: "#777", lineHeight: 1.82, maxWidth: "500px", marginBottom: "40px", fontWeight: 400 }} className="anim-2">
              I'm a Data Science &amp; Analytics enthusiast in my final year of BCA.
              I love building intelligent systems, exploring data patterns, and
              turning raw numbers into meaningful insights using Python, ML, and SQL.
            </p>

            {/* STATS */}
            <div className="stagger" style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
              {[
                { val: "2+",  label: "Years of Learning" },
                { val: "7+",  label: "Projects Built"    },
                { val: "5+",  label: "Technologies"      },
              ].map((item) => (
                <div key={item.label} className="stat-item">
                  <div style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "2.2rem", fontWeight: 700, color: "#5bffb0", letterSpacing: "-0.03em", lineHeight: 1, marginBottom: "6px" }}>{item.val}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.78rem", color: "#555", fontWeight: 500 }}>{item.label}</div>
                </div>
              ))}
            </div>

            {/* SCROLL INDICATOR */}
            <div className="scroll-indicator" style={{ marginTop: "60px", display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{
                width: "28px", height: "44px", borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.12)",
                display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "6px",
              }}>
                <div style={{
                  width: "4px", height: "10px", borderRadius: "2px", background: "#5bffb0",
                  animation: "scrollBounce 2s ease-in-out infinite",
                }} />
              </div>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.62rem", color: "#444", letterSpacing: "1.5px" }}>SCROLL DOWN</span>
            </div>
          </div>

          {/* RIGHT — PROFILE CARD */}
          <ProfileCard />

        </div>
      </section>

      {/* ══ 2. ABOUT ═════════════════════════════════════════ */}
      <section className="section-box reveal">
        <div className="glow-line" />
        <div className="two-col" style={{ direction: "rtl" }}>
          <div style={{ direction: "ltr" }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.72rem", letterSpacing: "2px", color: "#5bffb0" }}>[01] BIOGRAPHY</span>
            <h2 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", marginTop: "14px", lineHeight: 1.05, letterSpacing: "-0.03em" }}>
              Aspiring To<br /><span style={{ opacity: 0.18 }}>Innovate.</span>
            </h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#666", lineHeight: 1.9, marginTop: "22px", fontSize: "1rem", fontWeight: 400 }}>
              I'm <strong style={{ color: "#ddd", fontWeight: 700 }}>Adarsh Pal</strong>, a final year BCA student from <strong style={{ color: "#ddd", fontWeight: 700 }}>Kanpur, UP</strong>.
              With a strong passion for <strong style={{ color: "#ddd", fontWeight: 700 }}>Data Science and Analytics</strong>, I've spent the last
              3 years learning Python, machine learning, and data visualization to solve real-world problems.
            </p>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#666", lineHeight: 1.9, marginTop: "14px", fontSize: "1rem", fontWeight: 400 }}>
              I believe data tells a story — and I want to be the one who tells it best.
              Currently seeking opportunities to apply my skills in a professional environment.
            </p>
            <div style={{ marginTop: "28px" }}>
              {["Python", "ML", "SQL", "Data Analysis", "Power BI"].map((t) => (
                <span key={t} className="tag" style={{ color: "#5bffb0", background: "rgba(91,255,176,0.07)" }}>{t}</span>
              ))}
            </div>
            <a href="/about" className="btn-primary" style={{ marginTop: "32px", display: "inline-flex" }}>
              Read More ↗
            </a>
          </div>

          <div className="about-img-wrap" style={{
            borderRadius: "28px", overflow: "hidden", aspectRatio: "4/3",
            border: "1px solid rgba(255,255,255,0.06)", background: "#0a0a0a",
            boxShadow: "0 30px 60px rgba(0,0,0,0.4)",
          }}>
            <img src="/adarsh-about.jpg" alt="About Adarsh" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>
      </section>

      {/* ══ 3. SKILLS ════════════════════════════════════════ */}
      <section className="section-box reveal">
        <div className="glow-line" />
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.72rem", letterSpacing: "2px", color: "#4d9fff" }}>[02] EXPERTISE</span>
          <h2 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", marginTop: "12px", letterSpacing: "-0.03em" }}>My Skill Set.</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "36px" }}>
          {SKILLS.map((skill, i) => <SkillBar key={skill.name} skill={skill} delay={i * 80} />)}
        </div>
        <div style={{ marginTop: "60px" }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.67rem", letterSpacing: "2.5px", color: "#333", marginBottom: "20px", textTransform: "uppercase" }}>TOOLS &amp; TECHNOLOGIES</p>
          <div>
            {[
              "Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib",
              "Seaborn", "SQL", "MySQL", "Power BI", "Tableau",
              "Jupyter", "VS Code", "Git", "Excel",
            ].map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 4. PROJECTS ══════════════════════════════════════ */}
      <section className="section-box reveal">
        <div className="glow-line" />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "52px", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.72rem", letterSpacing: "2px", color: "#ff6b9d" }}>[03] PORTFOLIO</span>
            <h2 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "clamp(2rem,3.5vw,3rem)", marginTop: "12px", letterSpacing: "-0.03em" }}>My Projects.</h2>
          </div>
          <a href="/projects" style={{ color: "#5bffb0", fontFamily: "'Space Mono', monospace", fontSize: "0.72rem", letterSpacing: "1px", textDecoration: "none" }}>VIEW ALL ↗</a>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "22px" }}>
          {FEATURED_PROJECTS.map((p, i) => (
            <div key={p.num} className={`project-card reveal reveal-delay-${(i % 4) + 1}`}>
              <div className="coming-soon-badge">COMING SOON</div>
              <div className="project-num" style={{ color: p.accent }}>{p.num}</div>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>
              <div style={{ marginTop: "26px", paddingTop: "18px", borderTop: "1px solid rgba(255,255,255,0.05)", display: "flex", justifyContent: "space-between" }}>
                <span className="project-link">Case Study →</span>
                <span className="project-link">GitHub ↗</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ 5. CONTACT ═══════════════════════════════════════ */}
      <section className="section-box reveal" style={{ background: "rgba(4,6,16,0.85)", marginBottom: "80px" }}>
        <div className="glow-line" />
        <div className="two-col">
          <div style={{ zIndex: 10 }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.72rem", letterSpacing: "2px", color: "#5bffb0" }}>[04] GET IN TOUCH</span>
            <h2 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "clamp(2.2rem, 4vw, 3.4rem)", margin: "14px 0 36px", lineHeight: 1, letterSpacing: "-0.03em" }}>Let's Talk.</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
              {[
                { label: "YOUR NAME",  type: "text",  placeholder: "What's your name?"  },
                { label: "YOUR EMAIL", type: "email", placeholder: "your@email.com"      },
              ].map((f) => (
                <div key={f.label}>
                  <label style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.68rem", color: "#555", display: "block", marginBottom: "9px", letterSpacing: "1.5px", textTransform: "uppercase" }}>{f.label}</label>
                  <input type={f.type} className="custom-input" placeholder={f.placeholder} />
                </div>
              ))}
              <div>
                <label style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.68rem", color: "#555", display: "block", marginBottom: "9px", letterSpacing: "1.5px", textTransform: "uppercase" }}>MESSAGE</label>
                <textarea className="custom-input" placeholder="Tell me about your project or opportunity..." rows={5} style={{ resize: "none" }} />
              </div>
              <button type="button" className="send-btn" style={{ width: "max-content" }}>Send Message →</button>
            </div>
          </div>

          <div style={{ position: "relative", height: "540px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "absolute", width: "300px", height: "300px", background: "radial-gradient(circle,#5bffb0,transparent 70%)", opacity: 0.1, filter: "blur(70px)", borderRadius: "50%" }} />
            {particlesInit && (
              <Particles id="contact-particles" options={particlesOptions} style={{ position: "absolute", inset: 0 }} />
            )}
            {[360, 400, 440].map((sz, i) => (
              <div key={sz} style={{
                width: sz, height: sz,
                border: `1px solid rgba(91,255,176,${0.08 - i * 0.02})`,
                borderRadius: "50%", position: "absolute",
                transform: `rotateX(${55 + i * 6}deg) rotateY(${10 + i * 6}deg)`,
                animation: `float ${7 + i}s ease-in-out infinite`,
              }} />
            ))}
            <div style={{ position: "absolute", bottom: "20px", display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
              {[
                { name: "LinkedIn", url: "https://www.linkedin.com/in/adarsh-pal-5428b9324" },
                { name: "GitHub",   url: "#" },
                { name: "Email",    url: "mailto:adarsh2430343@gmail.com" },
              ].map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" style={{
                  padding: "9px 18px", borderRadius: "100px",
                  border: "1px solid rgba(255,255,255,0.09)",
                  color: "#555", textDecoration: "none",
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "0.62rem", letterSpacing: "1px",
                  transition: "border-color .3s, color .3s",
                  opacity: s.url === "#" ? 0.4 : 1,
                  pointerEvents: s.url === "#" ? "none" : "auto",
                }}
                  onMouseEnter={(e) => { e.target.style.borderColor = "#5bffb0"; e.target.style.color = "#5bffb0"; }}
                  onMouseLeave={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.09)"; e.target.style.color = "#555"; }}
                >{s.name}</a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: "44px 8%", display: "flex", justifyContent: "space-between",
        alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.04)",
        flexWrap: "wrap", gap: "12px",
      }}>
        <span className="footer-text">ADARSH PAL // 2026 // Portfolio </span>
        <span className="footer-text">BCA FINAL YEAR · DATA SCIENCE &amp; ANALYTICS</span>
      </footer>

    </div>
  );
}