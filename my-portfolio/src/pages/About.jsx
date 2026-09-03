import React, { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";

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
const TIMELINE = [
  {
    year: "2023", title: "Started BCA", place: "Kanpur, Uttar Pradesh",
    desc: "Enrolled in Bachelor of Computer Applications. Discovered a strong interest in data science and analytics in the very first year.",
    accent: "#5bffb0", icon: "🎓",
  },
  {
    year: "2024", title: "Learned Core DS Skills", place: "Self-Learning & College Projects",
    desc: "Mastered Python, Pandas, NumPy, and SQL. Built small data analysis projects and participated in college-level competitions.",
    accent: "#4d9fff", icon: "📊",
  },
  {
    year: "2025", title: "ML & Visualization + 10 Certifications", place: "Online Courses & Projects",
    desc: "Dived deep into Machine Learning with Scikit-learn, Power BI dashboards. Earned certifications from IBM, Cisco, HackerRank, Infosys Springboard & Simplilearn in Python and Data Science.",
    accent: "#ff6b9d", icon: "🤖",
  },
  {
    year: "2026", title: "Industry Simulations & Final Year", place: "BCA Final Year",
    desc: "Completed 8 real-world job simulations with BCG X, Deloitte, Tata, JP Morgan, Citi, and Quantium via Forage. Earned Google Analytics Certification and SQL Basic from HackerRank.",
    accent: "#ffd166", icon: "🚀",
  },
  {
    year: "2026", title: "Open to Opportunities", place: "Seeking Roles — Open to Remote",
    desc: "Actively looking for Data Analyst / Data Science roles where I can apply my skills and grow professionally.",
    accent: "#5bffb0", icon: "✦",
  },
];

const INTERESTS = [
  { icon: "📊", label: "Data Storytelling",  desc: "Making numbers speak through beautiful visualizations." },
  { icon: "🧠", label: "Machine Learning",    desc: "Fascinated by how models learn patterns from data." },
  { icon: "📚", label: "Online Learning",     desc: "Always taking courses — the field never stops evolving." },
  { icon: "🎮", label: "Gaming",              desc: "A good game is the best way to recharge after a long session." },
  { icon: "🏏", label: "Cricket",             desc: "Big cricket fan — strategy in sports, strategy in data." },
  { icon: "☕", label: "Chai & Code",         desc: "Best debugging tool known to mankind." },
];

const VALUES = [
  { num: "01", title: "Clarity over Complexity",  desc: "The best analysis is one that anyone can understand. I always strive to communicate insights simply and clearly." },
  { num: "02", title: "Data Integrity First",      desc: "Garbage in, garbage out. I spend as much time on data quality as on building models — always." },
  { num: "03", title: "Continuous Learning",       desc: "The field changes rapidly. Staying curious, reading, and building constantly is the only way to keep up." },
];

const SKILL_GROUPS = [
  {
    label: "Languages & Libraries", color: "#5bffb0",
    skills: [
      { name: "Python",               level: 85 },
      { name: "SQL",                  level: 78 },
      { name: "NumPy / Pandas",       level: 82 },
      { name: "Matplotlib / Seaborn", level: 76 },
    ],
  },
  {
    label: "ML & Analytics", color: "#4d9fff",
    skills: [
      { name: "Scikit-learn",  level: 75 },
      { name: "Data Analysis", level: 80 },
      { name: "Statistics",    level: 78 },
      { name: "EDA",           level: 82 },
    ],
  },
  {
    label: "Tools & Visualization", color: "#ff6b9d",
    skills: [
      { name: "Power BI",           level: 70 },
      { name: "Tableau",            level: 65 },
      { name: "MySQL",              level: 75 },
      { name: "Jupyter / VS Code",  level: 85 },
    ],
  },
];

// ─── CERTIFICATES ─────────────────────────────────────────────────────────────
const CERTS = [
  // ── JOB SIMULATIONS & VIRTUAL EXPERIENCE ────────────────────────────────
  { title: "Data Science Job Simulation",                    issuer: "BCG X / Forage",          year: "2026", badge: "💼", accent: "#4d9fff", image: null, verify: "#", section: "Job Simulations" },
  { title: "Data Analytics Job Simulation",                  issuer: "Deloitte / Forage",        year: "2026", badge: "💼", accent: "#4d9fff", image: null, verify: "#", section: "Job Simulations" },
  { title: "Data Analytics Job Simulation (Advanced)",       issuer: "Deloitte / Forage",        year: "2026", badge: "💼", accent: "#4d9fff", image: null, verify: "#", section: "Job Simulations" },
  { title: "Gen AI Powered Data Analytics Job Simulation",   issuer: "Tata / Forage",            year: "2026", badge: "🤖", accent: "#a78bfa", image: null, verify: "#", section: "Job Simulations" },
  { title: "Quantitative Research Job Simulation",           issuer: "JP Morgan & Co / Forage",  year: "2026", badge: "📈", accent: "#34d399", image: null, verify: "#", section: "Job Simulations" },
  { title: "Markets Quantitative Analysis Job Simulation",   issuer: "Citi / Forage",            year: "2026", badge: "📈", accent: "#34d399", image: null, verify: "#", section: "Job Simulations" },
  { title: "Quantitative Data Analytics Virtual Experience", issuer: "Forage × Quantium",        year: "2026", badge: "📊", accent: "#5bffb0", image: null, verify: "#", section: "Job Simulations" },
  { title: "Data Collection and Analysis",                   issuer: "IBM",                      year: "2026", badge: "📊", accent: "#5bffb0", image: null, verify: "#", section: "Job Simulations" },

  // ── PYTHON PROGRAMMING ──────────────────────────────────────────────────
  { title: "Python 101 for Data Science",                    issuer: "IBM",                      year: "2025", badge: "🐍", accent: "#ffd166", image: null, verify: "#", section: "Python" },
  { title: "Python Essentials 1",                            issuer: "Cisco Networking Academy", year: "2025", badge: "🐍", accent: "#ffd166", image: null, verify: "#", section: "Python" },
  { title: "Python Essentials 2",                            issuer: "Cisco Networking Academy", year: "2025", badge: "🐍", accent: "#ffd166", image: null, verify: "#", section: "Python" },
  { title: "Python Basic",                                   issuer: "HackerRank",               year: "2025", badge: "🐍", accent: "#ffd166", image: null, verify: "#", section: "Python" },
  { title: "Programming Fundamentals Using Python",          issuer: "Infosys Springboard",      year: "2025", badge: "🐍", accent: "#ffd166", image: null, verify: "#", section: "Python" },
  { title: "Programming with Python 3.x",                   issuer: "Simplilearn",              year: "2025", badge: "🐍", accent: "#ffd166", image: null, verify: "#", section: "Python" },

  // ── DATA SCIENCE & ANALYTICS ────────────────────────────────────────────
  { title: "Python for Data Science",                        issuer: "Infosys Springboard",      year: "2025", badge: "📉", accent: "#ff6b9d", image: null, verify: "#", section: "Data Science" },
  { title: "Google Analytics Certification",                 issuer: "Google Skillshop",         year: "2026", badge: "🎯", accent: "#5bffb0", image: null, verify: "#", section: "Data Science" },

  // ── SQL & DATABASES ─────────────────────────────────────────────────────
  { title: "SQL Basic",                                      issuer: "HackerRank",               year: "2026", badge: "🗄️", accent: "#fb923c", image: null, verify: "#", section: "SQL" },
];

const CERT_SECTIONS = [
  { key: "Job Simulations", label: "Job Simulations & Virtual Experience", color: "#4d9fff" },
  { key: "Python",          label: "Python Programming",                   color: "#ffd166" },
  { key: "Data Science",    label: "Data Science & Analytics",             color: "#ff6b9d" },
  { key: "SQL",             label: "SQL & Databases",                      color: "#fb923c" },
];

// CV path — public/cv.pdf
const CV_PATH = "/cv.pdf";

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────
function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (ref.current) { ref.current.style.left = e.clientX + "px"; ref.current.style.top = e.clientY + "px"; }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return <div ref={ref} className="cursor-glow" />;
}

function SkillBar({ name, level, color, delay = 0 }) {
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
    <div ref={ref} style={{ marginBottom: "18px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "7px" }}>
        <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.88rem", color: "#ccc", fontWeight: 500 }}>{name}</span>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.72rem", color: color, fontWeight: 700 }}>{level}%</span>
      </div>
      <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: "100px", height: "5px", overflow: "hidden" }}>
        <div style={{
          height: "100%", borderRadius: "100px",
          background: `linear-gradient(90deg, ${color}, ${color}88)`,
          width: animated ? `${level}%` : "0%",
          transition: "width 1.4s cubic-bezier(.16,1,.3,1)",
          boxShadow: `0 0 8px ${color}55`,
        }} />
      </div>
    </div>
  );
}

// ── Certificate Image Modal ───────────────────────────────────────────────────
function CertImageModal({ cert, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", handleKey); document.body.style.overflow = ""; };
  }, [onClose]);

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 10000, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", animation: "fadeInModal .22s ease" }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: "#0d0f18", border: `1px solid ${cert.accent}30`, borderRadius: "24px", overflow: "hidden", maxWidth: "780px", width: "100%", boxShadow: `0 40px 100px rgba(0,0,0,0.7), 0 0 0 1px ${cert.accent}15`, animation: "scaleInModal .25s cubic-bezier(.16,1,.3,1)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 26px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontSize: "1.3rem" }}>{cert.badge}</span>
            <div>
              <div style={{ fontFamily: "'Clash Display', sans-serif", color: "#eee", fontSize: "0.98rem" }}>{cert.title}</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", color: "#555", marginTop: "2px", letterSpacing: "1px" }}>{cert.issuer} · {cert.year}</div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.06)", border: "none", cursor: "pointer", color: "#888", width: "34px", height: "34px", borderRadius: "50%", fontSize: "1rem", display: "flex", alignItems: "center", justifyContent: "center", transition: "background .2s, color .2s" }} onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "#fff"; }} onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.color = "#888"; }}>✕</button>
        </div>
        <div style={{ padding: "20px 26px", background: "#08090f" }}>
          {cert.image ? (
            <img src={cert.image} alt={`${cert.title} certificate`} style={{ width: "100%", borderRadius: "12px", display: "block", border: "1px solid rgba(255,255,255,0.06)" }} />
          ) : (
            <div style={{ width: "100%", aspectRatio: "16/9", borderRadius: "12px", background: `linear-gradient(135deg, ${cert.accent}10, transparent)`, border: `1px dashed ${cert.accent}30`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "12px" }}>
              <span style={{ fontSize: "2.5rem" }}>{cert.badge}</span>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", color: "#444", letterSpacing: "2px" }}>IMAGE NOT UPLOADED YET</span>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.8rem", color: "#333" }}>
                Set <code style={{ color: cert.accent, background: `${cert.accent}15`, padding: "2px 8px", borderRadius: "6px" }}>image: "/certs/your-file.jpg"</code> in CERTS array
              </span>
            </div>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 26px", borderTop: "1px solid rgba(255,255,255,0.05)", flexWrap: "wrap", gap: "10px" }}>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", color: cert.accent, border: `1px solid ${cert.accent}30`, borderRadius: "100px", padding: "4px 12px", background: `${cert.accent}0a` }}>{cert.year}</span>
          {cert.verify && cert.verify !== "#" ? (
            <a href={cert.verify} target="_blank" rel="noreferrer" style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "0.82rem", fontWeight: 700, color: "#000", background: cert.accent, padding: "8px 22px", borderRadius: "100px", textDecoration: "none", transition: "box-shadow .2s, transform .2s" }} onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 0 20px ${cert.accent}55`; e.currentTarget.style.transform = "translateY(-1px)"; }} onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}>Verify Certificate ↗</a>
          ) : (
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", color: "#333", letterSpacing: "1px" }}>VERIFY LINK PENDING</span>
          )}
        </div>
      </div>
    </div>
  );
}

// ── CV Modal ──────────────────────────────────────────────────────────────────
function CVModal({ onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", handleKey); document.body.style.overflow = ""; };
  }, [onClose]);

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 10000, background: "rgba(0,0,0,0.88)", backdropFilter: "blur(14px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", animation: "fadeInModal .22s ease" }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: "#0d0f18", border: "1px solid rgba(91,255,176,0.18)", borderRadius: "24px", overflow: "hidden", width: "min(860px, 100%)", height: "min(90vh, 680px)", display: "flex", flexDirection: "column", boxShadow: "0 40px 100px rgba(0,0,0,0.7), 0 0 0 1px rgba(91,255,176,0.08)", animation: "scaleInModal .25s cubic-bezier(.16,1,.3,1)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 24px", borderBottom: "1px solid rgba(255,255,255,0.06)", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "1.1rem" }}>📄</span>
            <div>
              <div style={{ fontFamily: "'Clash Display', sans-serif", color: "#eee", fontSize: "0.96rem" }}>Adarsh Pal — Resume</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.58rem", color: "#555", marginTop: "2px", letterSpacing: "1px" }}>DATA ANALYST · BCA FINAL YEAR</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <a href={CV_PATH} download="Adarsh_Pal_Resume.pdf" style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "0.82rem", fontWeight: 700, color: "#000", background: "#5bffb0", padding: "8px 20px", borderRadius: "100px", textDecoration: "none", display: "flex", alignItems: "center", gap: "6px", transition: "box-shadow .2s, transform .2s" }} onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 0 24px rgba(91,255,176,0.5)"; e.currentTarget.style.transform = "translateY(-1px)"; }} onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}>⬇ Download</a>
            <button onClick={onClose} style={{ background: "rgba(255,255,255,0.06)", border: "none", cursor: "pointer", color: "#888", width: "34px", height: "34px", borderRadius: "50%", fontSize: "1rem", display: "flex", alignItems: "center", justifyContent: "center", transition: "background .2s, color .2s" }} onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "#fff"; }} onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.color = "#888"; }}>✕</button>
          </div>
        </div>
        <div style={{ flex: 1, overflow: "hidden", background: "#08090f" }}>
          <iframe src={`${CV_PATH}#toolbar=0&navpanes=0&scrollbar=1`} title="Adarsh Pal Resume" width="100%" height="100%" style={{ border: "none", display: "block" }} />
        </div>
        <div style={{ padding: "12px 24px", borderTop: "1px solid rgba(255,255,255,0.04)", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.58rem", color: "#2a2a2a", letterSpacing: "1.5px" }}>PRESS ESC TO CLOSE</span>
          <a href={CV_PATH} target="_blank" rel="noreferrer" style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", color: "#444", textDecoration: "none", letterSpacing: "0.5px", transition: "color .2s" }} onMouseEnter={e => e.target.style.color = "#5bffb0"} onMouseLeave={e => e.target.style.color = "#444"}>Open in new tab ↗</a>
        </div>
      </div>
    </div>
  );
}

// ── Data Science SVG Illustration (replaces avatar) ───────────────────────────
function DSIllustration() {
  return (
    <div style={{
      width: "100%",
      maxWidth: "340px",
      margin: "0 auto",
      position: "relative",
    }}>
      {/* Floating badge — top left */}
      <div style={{ position: "absolute", top: "10px", left: "-10px", zIndex: 3, background: "rgba(8,8,20,0.92)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "14px", padding: "10px 16px", boxShadow: "0 16px 40px rgba(0,0,0,0.5)" }}>
        <div style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "#5bffb0", lineHeight: 1 }}>{CERTS.length}</div>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.55rem", color: "#555", marginTop: "3px", letterSpacing: "1px" }}>CERTIFICATES</div>
      </div>
      {/* Floating badge — bottom right */}
      <div style={{ position: "absolute", bottom: "16px", right: "-10px", zIndex: 3, background: "rgba(8,8,20,0.92)", backdropFilter: "blur(20px)", border: "1px solid rgba(91,255,176,0.15)", borderRadius: "14px", padding: "10px 16px" }}>
        <div style={{ fontFamily: "'Space Mono', monospace", color: "#5bffb0", fontSize: "0.58rem", letterSpacing: "1px" }}>● AVAILABLE FOR WORK</div>
      </div>

      {/* Main illustration card */}
      <div style={{
        borderRadius: "24px",
        border: "1px solid rgba(255,255,255,0.07)",
        background: "linear-gradient(145deg,#0d1117,#0a1220)",
        padding: "28px 24px 20px",
        animation: "float 7s ease-in-out infinite",
        boxShadow: "0 40px 80px rgba(0,0,0,0.55)",
        position: "relative",
        overflow: "hidden",
      }}>

        {/* Background glow */}
        <div style={{ position: "absolute", width: "200px", height: "200px", background: "radial-gradient(circle,rgba(91,255,176,0.07),transparent 70%)", top: "-60px", right: "-60px", borderRadius: "50%", pointerEvents: "none" }} />

        {/* Avatar row */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "22px" }}>
          {/* Small circular avatar */}
          <div style={{ position: "relative", flexShrink: 0 }}>
            <div style={{ width: "56px", height: "56px", borderRadius: "50%", border: "2px solid rgba(91,255,176,0.3)", overflow: "hidden", background: "linear-gradient(145deg,#0d1117,#0a1628)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img
                src="/adarsh-cartoon.png"
                alt="Adarsh Pal"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.nextSibling.style.display = "flex";
                }}
              />
              <div style={{ display: "none", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", fontSize: "1.6rem" }}>🧑‍💻</div>
            </div>
            {/* Online dot */}
            <div style={{ position: "absolute", bottom: "2px", right: "2px", width: "12px", height: "12px", borderRadius: "50%", background: "#5bffb0", border: "2px solid #0d1117" }} />
          </div>
          <div>
            <div style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "1rem", color: "#eee", letterSpacing: "-0.01em" }}>Adarsh Pal</div>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.58rem", color: "#555", marginTop: "3px", letterSpacing: "1px" }}>DATA ANALYST · BCA FINAL YEAR</div>
          </div>
        </div>

        {/* Mini bar chart */}
        <div style={{ marginBottom: "18px" }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.58rem", color: "#444", letterSpacing: "1.5px", marginBottom: "10px" }}>SKILL PROFICIENCY</div>
          {[
            { label: "Python", val: 85, color: "#5bffb0" },
            { label: "SQL",    val: 78, color: "#4d9fff" },
            { label: "ML",     val: 75, color: "#ff6b9d" },
            { label: "Power BI", val: 70, color: "#ffd166" },
          ].map((s) => (
            <div key={s.label} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "7px" }}>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.58rem", color: "#555", width: "46px", flexShrink: 0 }}>{s.label}</span>
              <div style={{ flex: 1, height: "4px", borderRadius: "100px", background: "rgba(255,255,255,0.05)" }}>
                <div style={{ width: `${s.val}%`, height: "100%", borderRadius: "100px", background: s.color, boxShadow: `0 0 6px ${s.color}44` }} />
              </div>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.55rem", color: s.color, width: "28px", textAlign: "right" }}>{s.val}%</span>
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", marginBottom: "16px" }}>
          {[
            { val: "17", label: "Certs", color: "#5bffb0" },
            { val: "7+",  label: "Projects", color: "#4d9fff" },
            { val: "8",  label: "Simulations", color: "#ff6b9d" },
          ].map((s) => (
            <div key={s.label} style={{ background: "rgba(255,255,255,0.03)", borderRadius: "10px", padding: "10px 8px", textAlign: "center", border: "1px solid rgba(255,255,255,0.05)" }}>
              <div style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "1.1rem", color: s.color, fontWeight: 700, lineHeight: 1 }}>{s.val}</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.5rem", color: "#444", marginTop: "4px", letterSpacing: "0.5px" }}>{s.label.toUpperCase()}</div>
            </div>
          ))}
        </div>

        {/* Cert logos row */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "14px" }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.55rem", color: "#333", letterSpacing: "1.5px", marginBottom: "10px" }}>CERTIFIED BY</div>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {["IBM", "Google", "Cisco", "HackerRank", "Deloitte", "BCG X", "JP Morgan", "Tata"].map((org) => (
              <span key={org} style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.52rem", color: "#555", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "6px", padding: "3px 8px" }}>{org}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function About() {
  useScrollReveal();
  const [selectedCert, setSelectedCert] = useState(null);
  const [showCV, setShowCV] = useState(false);

  return (
    <div style={{ backgroundColor: "#03050a", color: "white", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@500;600;700&family=Space+Mono:wght@400;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; }
        body { margin: 0; padding: 0; font-family: 'Plus Jakarta Sans', sans-serif; scroll-behavior: smooth; -webkit-font-smoothing: antialiased; }
        h1, h2, h3, h4 { font-family: 'Clash Display', sans-serif; margin: 0; letter-spacing: -0.02em; }

        body::before {
          content: ''; position: fixed; inset: 0; z-index: 0; pointer-events: none;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
          opacity: 0.025;
        }

        .section-box { margin: 32px 20px; padding: 90px 8%; border-radius: 36px; border: 1px solid rgba(255,255,255,0.05); background: rgba(255,255,255,0.015); position: relative; overflow: hidden; }
        .reveal { opacity: 0; transform: translateY(36px); transition: opacity .8s cubic-bezier(.16,1,.3,1), transform .8s cubic-bezier(.16,1,.3,1); }
        .reveal.is-visible { opacity: 1; transform: translateY(0); }
        .reveal-delay-1 { transition-delay: .1s; }
        .reveal-delay-2 { transition-delay: .22s; }
        .reveal-delay-3 { transition-delay: .34s; }
        .reveal-delay-4 { transition-delay: .46s; }
        .reveal-delay-5 { transition-delay: .58s; }

        .cursor-glow { pointer-events: none; position: fixed; z-index: 9999; width: 380px; height: 380px; border-radius: 50%; background: radial-gradient(circle, rgba(91,255,176,0.055), transparent 70%); transform: translate(-50%, -50%); transition: left .12s ease, top .12s ease; }
        .glow-line { height: 1px; background: linear-gradient(90deg, transparent, #5bffb0, transparent); margin: 0 0 68px; opacity: .35; }

        .tag { display: inline-block; padding: 5px 14px; border-radius: 100px; background: rgba(255,255,255,0.06); color: #888; font-family: 'Space Mono', monospace; font-size: 0.63rem; letter-spacing: 1px; margin-right: 8px; margin-top: 8px; transition: background .2s, color .2s; }
        .tag:hover { background: rgba(91,255,176,0.1); color: #5bffb0; }

        .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 70px; align-items: start; }
        .three-col { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
        .four-col { display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px; }
        .two-col-interests { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

        .certs-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }

        @media (max-width: 1100px) { .certs-grid { grid-template-columns: repeat(3, 1fr) !important; } }
        @media (max-width: 900px) {
          .two-col, .three-col, .four-col { grid-template-columns: 1fr 1fr !important; }
          .certs-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .section-box { padding: 70px 6%; }
        }
        @media (max-width: 600px) {
          .two-col, .three-col, .four-col, .two-col-interests { grid-template-columns: 1fr !important; }
          .certs-grid { grid-template-columns: 1fr !important; }
        }

        .interest-card { border: 1px solid rgba(255,255,255,0.06); border-radius: 18px; padding: 26px; background: rgba(255,255,255,0.02); transition: border-color .3s, transform .3s, background .3s; }
        .interest-card:hover { border-color: rgba(91,255,176,0.18); background: rgba(91,255,176,0.025); transform: translateY(-5px); }

        .value-card { border: 1px solid rgba(255,255,255,0.05); border-radius: 20px; padding: 34px; background: rgba(255,255,255,0.015); transition: border-color .3s, transform .3s; }
        .value-card:hover { border-color: rgba(91,255,176,0.14); transform: translateY(-4px); }

        .tl-line { position: absolute; left: 18px; top: 0; bottom: 0; width: 1px; background: rgba(255,255,255,0.06); }

        .btn-primary { display: inline-flex; align-items: center; gap: 9px; padding: 14px 32px; border-radius: 100px; background: #5bffb0; color: #000; font-family: 'Clash Display', sans-serif; font-weight: 700; font-size: 0.92rem; letter-spacing: 0.02em; border: none; cursor: pointer; text-decoration: none; transition: box-shadow .3s, transform .2s; }
        .btn-primary:hover { box-shadow: 0 0 36px rgba(91,255,176,0.45); transform: translateY(-2px); }
        .btn-outline { display: inline-flex; align-items: center; gap: 9px; padding: 14px 32px; border-radius: 100px; border: 1px solid rgba(255,255,255,0.12); color: #aaa; text-decoration: none; font-family: 'Clash Display', sans-serif; font-weight: 600; font-size: 0.92rem; transition: border-color .3s, color .3s; background: transparent; cursor: pointer; }
        .btn-outline:hover { border-color: #5bffb0; color: #5bffb0; }

        .cert-card { cursor: pointer; }
        .cert-card:hover .cert-view-btn { opacity: 1 !important; }

        .mono { font-family: 'Space Mono', monospace; }

        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(50px); } to { opacity: 1; transform: translateY(0); } }
        .anim-0 { animation: slideUp .9s cubic-bezier(.16,1,.3,1) both; }
        .anim-1 { animation: slideUp .9s cubic-bezier(.16,1,.3,1) .15s both; }
        .anim-2 { animation: slideUp .9s cubic-bezier(.16,1,.3,1) .3s both; }

        @keyframes fadeInModal  { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleInModal { from { opacity: 0; transform: scale(.94) translateY(16px); } to { opacity: 1; transform: scale(1) translateY(0); } }

        .footer-text { font-family: 'Space Mono', monospace; font-size: 0.7rem; letter-spacing: 1.5px; opacity: 0.25; }
      `}</style>

      <CursorGlow />
      <Navbar />

      {/* Modals */}
      {selectedCert && <CertImageModal cert={selectedCert} onClose={() => setSelectedCert(null)} />}
      {showCV       && <CVModal onClose={() => setShowCV(false)} />}

      {/* ══ HERO ═══════════════════════════════════════════════ */}
      <section className="section-box" style={{ paddingTop: "140px", paddingBottom: "100px" }}>
        <div style={{ position: "absolute", width: "700px", height: "700px", background: "radial-gradient(circle,rgba(91,255,176,0.07),transparent 65%)", top: "-200px", right: "-100px", borderRadius: "50%", pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: "400px", height: "400px", background: "radial-gradient(circle,rgba(77,159,255,0.06),transparent 70%)", bottom: "-100px", left: "5%", borderRadius: "50%", pointerEvents: "none" }} />

        <div className="two-col" style={{ position: "relative", zIndex: 2, alignItems: "center" }}>
          {/* Left */}
          <div>
            <div className="anim-0">
              <span className="mono" style={{ color: "#5bffb0", fontSize: "0.72rem", letterSpacing: "3px" }}>// ABOUT ME</span>
              <h1 style={{ fontSize: "clamp(2.4rem,4.5vw,3.8rem)", lineHeight: "1.06", marginTop: "18px", letterSpacing: "-0.04em" }}>
                The Human<br />Behind the<br />
                <span style={{ color: "#5bffb0", textShadow: "0 0 40px rgba(91,255,176,0.35)" }}>Data.</span>
              </h1>
            </div>
            <p className="anim-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#666", fontSize: "1.03rem", lineHeight: "1.88", marginTop: "22px", maxWidth: "450px" }}>
              Hi — I'm <span style={{ color: "#ccc", fontWeight: 700 }}>Adarsh Pal</span>. A BCA final year student from Kanpur
              who loves finding stories hidden inside data. Certified by Google, IBM, Cisco, Deloitte, BCG X & more.
            </p>
            <div className="anim-2" style={{ display: "flex", gap: "14px", marginTop: "34px", flexWrap: "wrap" }}>
              <a href="/contact" className="btn-primary">Let's Connect ↗</a>
              <button className="btn-outline" onClick={() => setShowCV(true)}>
                📄 View / Download CV
              </button>
            </div>
          </div>

          {/* Right — DS Illustration with small avatar */}
          <DSIllustration />
        </div>
      </section>

      {/* ══ QUICK FACTS ════════════════════════════════════════ */}
      <section className="section-box reveal" style={{ padding: "55px 8%" }}>
        <div className="four-col">
          {[
            { val: "7+",  label: "Projects Built",    accent: "#5bffb0" },
            { val: "17",  label: "Certificates",      accent: "#4d9fff" },
            { val: "BCA", label: "Final Year",        accent: "#ff6b9d" },
            { val: "2027",label: "Graduating",        accent: "#ffd166" },
          ].map((s, i) => (
            <div key={s.label} className={`reveal reveal-delay-${i + 1}`} style={{ border: "1px solid rgba(255,255,255,0.06)", borderRadius: "18px", padding: "30px 24px", background: "rgba(255,255,255,0.02)", textAlign: "center" }}>
              <div style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "2.4rem", fontWeight: 700, color: s.accent, letterSpacing: "-0.03em", lineHeight: 1 }}>{s.val}</div>
              <div className="mono" style={{ fontSize: "0.62rem", color: "#555", marginTop: "10px", letterSpacing: "1.5px" }}>{s.label.toUpperCase()}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ MY STORY ═══════════════════════════════════════════ */}
      <section className="section-box reveal">
        <div className="glow-line" />
        <div className="two-col">
          <div>
            <span className="mono" style={{ color: "#4d9fff", fontSize: "0.7rem", letterSpacing: "2px" }}>[01] MY STORY</span>
            <h2 style={{ fontSize: "clamp(2rem,3.5vw,3rem)", marginTop: "14px", lineHeight: "1.08", letterSpacing: "-0.03em" }}>
              From Curiosity<br />to <span style={{ color: "#5bffb0" }}>Craft.</span>
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "18px", marginTop: "28px" }}>
              {[
                "It started in my first year of BCA — I kept wondering why some businesses could predict what customers want, while others always seemed to guess. The answer, I discovered, was always in the data.",
                "That curiosity pulled me into Python, statistics, and machine learning. I started small — cleaning datasets, making charts — and gradually built up to building real ML models and dashboards.",
                "Today I've completed 17 certifications from Google, IBM, Cisco, Deloitte, BCG X, JP Morgan, Tata, and more — plus 8 real-world job simulations via Forage. I focus on turning raw data into clear, actionable insights.",
              ].map((p, i) => (
                <p key={i} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#666", lineHeight: "1.9", fontSize: "0.98rem", margin: 0 }}>{p}</p>
              ))}
            </div>
            <div style={{ marginTop: "28px" }}>
              {["Python", "SQL", "Data Analysis", "ML", "Power BI", "Statistics", "Forage", "Google Analytics"].map((t) => (
                <span key={t} className="tag" style={{ color: "#5bffb0", background: "rgba(91,255,176,0.07)" }}>{t}</span>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
            <div style={{ border: "1px solid rgba(91,255,176,0.12)", borderRadius: "22px", padding: "38px", background: "rgba(91,255,176,0.03)", position: "relative" }}>
              <div style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "5rem", fontWeight: 700, lineHeight: 1, color: "rgba(91,255,176,0.14)", position: "absolute", top: "14px", left: "26px" }}>"</div>
              <p style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "1.22rem", fontWeight: 600, lineHeight: "1.55", color: "#ddd", margin: 0, position: "relative", zIndex: 1, paddingTop: "22px", letterSpacing: "-0.01em" }}>
                Data is not just numbers — it's the story of how people, systems, and the world actually behave.
              </p>
              <div className="mono" style={{ marginTop: "18px", fontSize: "0.62rem", color: "#444", letterSpacing: "1px" }}>— ADARSH PAL</div>
            </div>
            <div style={{ border: "1px solid rgba(255,255,255,0.06)", borderRadius: "18px", padding: "26px", background: "rgba(255,255,255,0.02)", display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                { icon: "📍", label: "Location",  val: "Kanpur, UP — Open to Remote" },
                { icon: "🕐", label: "Timezone",  val: "IST (UTC +5:30)"              },
                { icon: "💬", label: "Languages", val: "Hindi, English"               },
                { icon: "✉️", label: "Email",     val: "adarsh2430343@gmail.com"      },
              ].map((row) => (
                <div key={row.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                  <span className="mono" style={{ fontSize: "0.65rem", color: "#555", letterSpacing: "1px" }}>{row.icon} {row.label.toUpperCase()}</span>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#bbb", fontSize: "0.85rem", fontWeight: 600 }}>{row.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ TIMELINE ═══════════════════════════════════════════ */}
      <section className="section-box reveal">
        <div className="glow-line" />
        <div style={{ marginBottom: "56px" }}>
          <span className="mono" style={{ color: "#ff6b9d", fontSize: "0.7rem", letterSpacing: "2px" }}>[02] JOURNEY</span>
          <h2 style={{ fontSize: "clamp(2rem,3.5vw,3rem)", marginTop: "12px", letterSpacing: "-0.03em" }}>Education &<br />Experience.</h2>
        </div>
        <div style={{ position: "relative", paddingLeft: "48px" }}>
          <div className="tl-line" />
          {TIMELINE.map((item, i) => (
            <div key={i} className={`reveal reveal-delay-${(i % 4) + 1}`} style={{ position: "relative", marginBottom: i < TIMELINE.length - 1 ? "48px" : 0 }}>
              <div style={{ position: "absolute", left: "-40px", top: "6px", width: "16px", height: "16px", borderRadius: "50%", background: "#03050a", border: `2px solid ${item.accent}`, boxShadow: `0 0 10px ${item.accent}55` }} />
              <div style={{ border: "1px solid rgba(255,255,255,0.06)", borderRadius: "18px", padding: "26px 30px", background: "rgba(255,255,255,0.02)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "10px" }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                      <span style={{ fontSize: "1.1rem" }}>{item.icon}</span>
                      <h3 style={{ fontSize: "1.1rem", color: "#eee", letterSpacing: "-0.01em" }}>{item.title}</h3>
                    </div>
                    <div className="mono" style={{ fontSize: "0.65rem", color: "#555", marginTop: "5px", letterSpacing: "1px" }}>{item.place}</div>
                  </div>
                  <span className="mono" style={{ fontSize: "0.65rem", color: item.accent, letterSpacing: "1px", border: `1px solid ${item.accent}33`, borderRadius: "100px", padding: "4px 14px", background: `${item.accent}0a`, whiteSpace: "nowrap" }}>{item.year}</span>
                </div>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#666", lineHeight: "1.82", fontSize: "0.9rem", marginTop: "12px", marginBottom: 0 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ VALUES ═════════════════════════════════════════════ */}
      <section className="section-box reveal">
        <div className="glow-line" />
        <div style={{ textAlign: "center", maxWidth: "560px", margin: "0 auto 56px" }}>
          <span className="mono" style={{ color: "#5bffb0", fontSize: "0.7rem", letterSpacing: "2px" }}>[03] PHILOSOPHY</span>
          <h2 style={{ fontSize: "clamp(2rem,3.5vw,3rem)", marginTop: "12px", letterSpacing: "-0.03em" }}>How I Work.</h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#555", marginTop: "14px", lineHeight: "1.8", fontSize: "0.96rem" }}>Three principles I try to follow in every project, no matter how big or small.</p>
        </div>
        <div className="three-col">
          {VALUES.map((v, i) => (
            <div key={v.num} className={`value-card reveal reveal-delay-${i + 1}`}>
              <div className="mono" style={{ fontSize: "0.62rem", color: "#5bffb0", letterSpacing: "2px", marginBottom: "16px" }}>{v.num}</div>
              <h3 style={{ fontSize: "1.12rem", lineHeight: "1.3", marginBottom: "12px", color: "#ddd", letterSpacing: "-0.01em" }}>{v.title}</h3>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#666", lineHeight: "1.8", fontSize: "0.88rem", margin: 0 }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══ SKILLS ═════════════════════════════════════════════ */}
      <section className="section-box reveal">
        <div className="glow-line" />
        <div style={{ marginBottom: "52px" }}>
          <span className="mono" style={{ color: "#4d9fff", fontSize: "0.7rem", letterSpacing: "2px" }}>[04] EXPERTISE</span>
          <h2 style={{ fontSize: "clamp(2rem,3.5vw,3rem)", marginTop: "12px", letterSpacing: "-0.03em" }}>Technical Skills.</h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#555", marginTop: "12px", fontSize: "0.96rem", maxWidth: "520px" }}>Tools and technologies I work with to analyze data and build ML solutions.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "36px" }}>
          {SKILL_GROUPS.map((group, gi) => (
            <div key={group.label} className={`reveal reveal-delay-${gi + 1}`} style={{ border: "1px solid rgba(255,255,255,0.06)", borderRadius: "20px", padding: "28px 26px", background: "rgba(255,255,255,0.02)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "26px" }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: group.color, boxShadow: `0 0 8px ${group.color}` }} />
                <span className="mono" style={{ fontSize: "0.65rem", color: group.color, letterSpacing: "1.5px" }}>{group.label.toUpperCase()}</span>
              </div>
              {group.skills.map((s, i) => (
                <SkillBar key={s.name} name={s.name} level={s.level} color={group.color} delay={gi * 100 + i * 80} />
              ))}
            </div>
          ))}
        </div>
        <div style={{ marginTop: "48px", paddingTop: "36px", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
          <p className="mono" style={{ fontSize: "0.67rem", letterSpacing: "2.5px", color: "#333", marginBottom: "18px" }}>TOOLS & ENVIRONMENT</p>
          <div>
            {["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "MySQL", "Power BI", "Tableau", "Jupyter", "VS Code", "Git", "Excel", "Google Analytics"].map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CERTIFICATIONS ══════════════════════════════════════ */}
      <section className="section-box reveal">
        <div className="glow-line" />
        <div style={{ marginBottom: "52px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <span className="mono" style={{ color: "#ffd166", fontSize: "0.7rem", letterSpacing: "2px" }}>[05] CREDENTIALS</span>
            <h2 style={{ fontSize: "clamp(2rem,3.5vw,3rem)", marginTop: "12px", letterSpacing: "-0.03em" }}>Certifications.</h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#555", marginTop: "12px", fontSize: "0.96rem", maxWidth: "500px" }}>
              {CERTS.length} certificates earned across data science, ML, analytics, and Python.
            </p>
          </div>
          <span className="mono" style={{ fontSize: "0.62rem", color: "#ffd16688", letterSpacing: "1px", border: "1px solid rgba(255,209,102,0.15)", borderRadius: "100px", padding: "6px 16px", background: "rgba(255,209,102,0.04)" }}>
            CLICK CARD TO VIEW CERTIFICATE
          </span>
        </div>

        {/* Sectioned certs */}
        {CERT_SECTIONS.map((sec) => {
          const group = CERTS.filter((c) => c.section === sec.key);
          return (
            <div key={sec.key} style={{ marginBottom: "48px" }}>
              {/* Section heading */}
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px", paddingBottom: "14px", borderBottom: `1px solid ${sec.color}18` }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: sec.color, boxShadow: `0 0 8px ${sec.color}` }} />
                <span className="mono" style={{ fontSize: "0.65rem", color: sec.color, letterSpacing: "2px" }}>
                  {sec.label.toUpperCase()}
                </span>
                <span className="mono" style={{ fontSize: "0.6rem", color: "#333", letterSpacing: "1px" }}>
                  — {group.length} {group.length === 1 ? "CERTIFICATE" : "CERTIFICATES"}
                </span>
              </div>

              {/* Cards */}
              <div className="certs-grid">
                {group.map((cert, i) => (
                  <div
                    key={cert.title + i}
                    className="cert-card"
                    onClick={() => setSelectedCert(cert)}
                    style={{
                      border: `1px solid ${cert.accent}18`, borderRadius: "18px", padding: "20px 22px",
                      background: `${cert.accent}06`,
                      display: "flex", flexDirection: "column", gap: "14px",
                      transition: "transform .3s, border-color .3s, background .3s, box-shadow .3s",
                      position: "relative", overflow: "hidden",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-5px)";
                      e.currentTarget.style.borderColor = `${cert.accent}40`;
                      e.currentTarget.style.background = `${cert.accent}0e`;
                      e.currentTarget.style.boxShadow = `0 16px 40px rgba(0,0,0,0.3), 0 0 0 1px ${cert.accent}20`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.borderColor = `${cert.accent}18`;
                      e.currentTarget.style.background = `${cert.accent}06`;
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div style={{ width: "40px", height: "40px", borderRadius: "10px", flexShrink: 0, background: `${cert.accent}14`, border: `1px solid ${cert.accent}28`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem" }}>
                        {cert.badge}
                      </div>
                      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.58rem", color: cert.accent, border: `1px solid ${cert.accent}30`, borderRadius: "100px", padding: "3px 10px", background: `${cert.accent}0a` }}>{cert.year}</span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "0.88rem", color: "#ddd", marginBottom: "4px", letterSpacing: "-0.01em", lineHeight: "1.3" }}>{cert.title}</div>
                      <div className="mono" style={{ fontSize: "0.58rem", color: "#555", letterSpacing: "1px" }}>{cert.issuer}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span className="cert-view-btn" style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.58rem", color: cert.accent, letterSpacing: "0.5px", opacity: 0, transition: "opacity .2s" }}>View Certificate →</span>
                      <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: `${cert.accent}18`, border: `1px solid ${cert.accent}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", color: cert.accent }}>↗</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* ══ INTERESTS ══════════════════════════════════════════ */}
      <section className="section-box reveal">
        <div className="glow-line" />
        <div className="two-col" style={{ alignItems: "center" }}>
          <div>
            <span className="mono" style={{ color: "#ffd166", fontSize: "0.7rem", letterSpacing: "2px" }}>[06] BEYOND THE SCREEN</span>
            <h2 style={{ fontSize: "clamp(2rem,3.5vw,3rem)", marginTop: "14px", lineHeight: "1.08", letterSpacing: "-0.03em" }}>
              What I Do<br /><span style={{ opacity: 0.2 }}>When Offline.</span>
            </h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#555", lineHeight: "1.85", marginTop: "18px", fontSize: "0.96rem", maxWidth: "360px" }}>
              Data science is my passion, but here's what keeps me balanced and energized outside of it.
            </p>
          </div>
          <div className="two-col-interests">
            {INTERESTS.map((item, i) => (
              <div key={item.label} className={`interest-card reveal reveal-delay-${(i % 4) + 1}`}>
                <div style={{ fontSize: "1.5rem", marginBottom: "9px" }}>{item.icon}</div>
                <div style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "0.94rem", fontWeight: 600, color: "#ddd", marginBottom: "6px" }}>{item.label}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#555", fontSize: "0.82rem", lineHeight: "1.65" }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA BANNER ═════════════════════════════════════════ */}
      <section className="section-box reveal" style={{ background: "rgba(91,255,176,0.025)", border: "1px solid rgba(91,255,176,0.09)", textAlign: "center", marginBottom: "80px" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center,rgba(91,255,176,0.05),transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 2 }}>
          <span className="mono" style={{ color: "#5bffb0", fontSize: "0.7rem", letterSpacing: "3px" }}>// OPEN TO WORK</span>
          <h2 style={{ fontSize: "clamp(2rem,4vw,3.2rem)", marginTop: "14px", lineHeight: "1.1", letterSpacing: "-0.03em" }}>
            Let's Build Something<br />Worth Talking About.
          </h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#555", marginTop: "18px", fontSize: "0.98rem", lineHeight: "1.8", maxWidth: "460px", margin: "18px auto 0" }}>
            Actively looking for Data Analyst and junior Data Science roles. I'd love to connect and explore opportunities!
          </p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", marginTop: "38px", flexWrap: "wrap" }}>
            <a href="/contact" className="btn-primary">Start a Conversation ↗</a>
            <a href="mailto:adarsh2430343@gmail.com" className="btn-outline">adarsh2430343@gmail.com</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "42px 8%", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.04)", flexWrap: "wrap", gap: "12px" }}>
        <span className="footer-text">ADARSH PAL // 2026 // BUILT WITH REACT</span>
        <span className="footer-text">BCA FINAL YEAR · DATA SCIENCE & ANALYTICS</span>
      </footer>
    </div>
  );
}