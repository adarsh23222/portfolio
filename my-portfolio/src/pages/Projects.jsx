import React, { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.06 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

const ALL_PROJECTS = [
  { num: "01", title: "Project Coming Soon", category: "Data Science",   desc: "Project details will be added shortly. Stay tuned!", tags: [], accent: "#5bffb0", stat: { val: "—", label: "Coming Soon" }, github: "#", demo: null, featured: true  },
  { num: "02", title: "Project Coming Soon", category: "Data Analysis",  desc: "Project details will be added shortly. Stay tuned!", tags: [], accent: "#4d9fff", stat: { val: "—", label: "Coming Soon" }, github: "#", demo: null, featured: true  },
  { num: "03", title: "Project Coming Soon", category: "Machine Learning",desc: "Project details will be added shortly. Stay tuned!", tags: [], accent: "#ff6b9d", stat: { val: "—", label: "Coming Soon" }, github: "#", demo: null, featured: true  },
  { num: "04", title: "Project Coming Soon", category: "Data Science",   desc: "Project details will be added shortly. Stay tuned!", tags: [], accent: "#ffd166", stat: { val: "—", label: "Coming Soon" }, github: "#", demo: null, featured: false },
  { num: "05", title: "Project Coming Soon", category: "Machine Learning",desc: "Project details will be added shortly. Stay tuned!", tags: [], accent: "#5bffb0", stat: { val: "—", label: "Coming Soon" }, github: "#", demo: null, featured: false },
  { num: "06", title: "Project Coming Soon", category: "Data Analysis",  desc: "Project details will be added shortly. Stay tuned!", tags: [], accent: "#4d9fff", stat: { val: "—", label: "Coming Soon" }, github: "#", demo: null, featured: false },
  { num: "07", title: "Project Coming Soon", category: "Data Science",   desc: "Project details will be added shortly. Stay tuned!", tags: [], accent: "#ff6b9d", stat: { val: "—", label: "Coming Soon" }, github: "#", demo: null, featured: false },
];

const CATEGORIES = ["All", "Data Science", "Data Analysis", "Machine Learning"];

function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    const move = (e) => { if (ref.current) { ref.current.style.left = e.clientX + "px"; ref.current.style.top = e.clientY + "px"; } };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return <div ref={ref} className="cursor-glow" />;
}

function ProjectCard({ project, index, featured }) {
  const [hovered, setHovered] = useState(false);

  if (featured) {
    return (
      <div className={`project-card-featured reveal reveal-delay-${(index % 3) + 1}`}
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        style={{ borderColor: hovered ? `${project.accent}30` : "rgba(255,255,255,0.06)" }}>
        <div style={{ display: "inline-block", marginBottom: "14px", padding: "3px 12px", borderRadius: "100px", background: `${project.accent}10`, border: `1px solid ${project.accent}25`, fontFamily: "'Space Mono', monospace", fontSize: "0.58rem", color: project.accent, letterSpacing: "1.5px" }}>COMING SOON</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "22px", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <span className="mono" style={{ fontSize: "0.62rem", color: project.accent, letterSpacing: "2px" }}>{project.num}</span>
            <div className="mono" style={{ fontSize: "0.6rem", color: "#555", letterSpacing: "1px", marginTop: "4px" }}>{project.category}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "2rem", fontWeight: 700, color: project.accent, lineHeight: 1, opacity: 0.4 }}>{project.stat.val}</div>
            <div className="mono" style={{ fontSize: "0.58rem", color: "#555", letterSpacing: "1px", marginTop: "3px" }}>{project.stat.label.toUpperCase()}</div>
          </div>
        </div>
        <h3 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "1.3rem", marginBottom: "14px", color: "#555", letterSpacing: "-0.01em" }}>{project.title}</h3>
        <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#444", lineHeight: "1.82", fontSize: "0.88rem", marginBottom: "22px" }}>{project.desc}</p>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.04)", paddingTop: "18px", display: "flex", gap: "18px" }}>
          <span className="proj-link" style={{ opacity: 0.3, cursor: "not-allowed" }}>GitHub ↗</span>
          <span className="proj-link" style={{ opacity: 0.3, cursor: "not-allowed" }}>Live Demo ↗</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`project-card-compact reveal reveal-delay-${(index % 3) + 1}`}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ borderColor: hovered ? `${project.accent}28` : "rgba(255,255,255,0.05)" }}>
      <div style={{ display: "flex", gap: "24px", alignItems: "flex-start", flexWrap: "wrap" }}>
        <div style={{ minWidth: "70px", textAlign: "center", flexShrink: 0 }}>
          <div style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "1.55rem", fontWeight: 700, color: project.accent, lineHeight: 1, opacity: 0.4 }}>{project.stat.val}</div>
          <div className="mono" style={{ fontSize: "0.55rem", color: "#555", letterSpacing: "1px", marginTop: "4px" }}>{project.stat.label.toUpperCase()}</div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "10px" }}>
            <div>
              <div style={{ display: "inline-block", marginBottom: "6px", padding: "2px 10px", borderRadius: "100px", background: `${project.accent}0a`, border: `1px solid ${project.accent}20`, fontFamily: "'Space Mono', monospace", fontSize: "0.55rem", color: project.accent, letterSpacing: "1px" }}>COMING SOON</div>
              <h3 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "1.08rem", color: "#555", marginBottom: "4px", letterSpacing: "-0.01em" }}>{project.title}</h3>
              <span className="mono" style={{ fontSize: "0.58rem", color: "#444", letterSpacing: "1px" }}>{project.category}</span>
            </div>
            <span className="proj-link" style={{ opacity: 0.3, cursor: "not-allowed" }}>GitHub ↗</span>
          </div>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#444", lineHeight: "1.78", fontSize: "0.86rem", margin: "10px 0 0" }}>{project.desc}</p>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  useScrollReveal();

  const filtered    = activeFilter === "All" ? ALL_PROJECTS : ALL_PROJECTS.filter((p) => p.category === activeFilter);
  const featured    = filtered.filter((p) => p.featured);
  const nonFeatured = filtered.filter((p) => !p.featured);

  return (
    <div style={{ backgroundColor: "#03050a", color: "white", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@500;600;700&family=Space+Mono:wght@400;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; }
        body { margin: 0; padding: 0; font-family: 'Plus Jakarta Sans', sans-serif; scroll-behavior: smooth; -webkit-font-smoothing: antialiased; }
        h1, h2, h3, h4 { font-family: 'Clash Display', sans-serif; margin: 0; letter-spacing: -0.02em; }
        body::before { content: ''; position: fixed; inset: 0; z-index: 0; pointer-events: none; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E"); opacity: 0.025; }
        .section-box { margin: 32px 20px; padding: 90px 8%; border-radius: 36px; border: 1px solid rgba(255,255,255,0.05); background: rgba(255,255,255,0.015); position: relative; overflow: hidden; }
        .reveal { opacity: 0; transform: translateY(36px); transition: opacity .8s cubic-bezier(.16,1,.3,1), transform .8s cubic-bezier(.16,1,.3,1); }
        .reveal.is-visible { opacity: 1; transform: translateY(0); }
        .reveal-delay-1 { transition-delay: .08s; } .reveal-delay-2 { transition-delay: .18s; } .reveal-delay-3 { transition-delay: .28s; }
        .cursor-glow { pointer-events: none; position: fixed; z-index: 9999; width: 380px; height: 380px; border-radius: 50%; background: radial-gradient(circle, rgba(91,255,176,0.055), transparent 70%); transform: translate(-50%, -50%); transition: left .12s ease, top .12s ease; }
        .glow-line { height: 1px; background: linear-gradient(90deg, transparent, #5bffb0, transparent); margin: 0 0 68px; opacity: .35; }
        .tag { display: inline-block; padding: 4px 13px; border-radius: 100px; background: rgba(255,255,255,0.06); color: #777; font-family: 'Space Mono', monospace; font-size: 0.6rem; letter-spacing: 1px; margin-right: 7px; margin-top: 7px; }
        .mono { font-family: 'Space Mono', monospace; }
        .proj-link { font-family: 'Space Mono', monospace; font-size: 0.65rem; color: #444; text-decoration: none; letter-spacing: 0.5px; transition: color .3s; }
        .proj-link:hover { color: #5bffb0; }
        .featured-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
        @media (max-width: 1100px) { .featured-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 700px)  { .featured-grid { grid-template-columns: 1fr; } }
        .project-card-featured { border: 1px solid rgba(255,255,255,0.06); border-radius: 22px; padding: 34px; background: rgba(255,255,255,0.02); transition: border-color .3s, background .3s, transform .3s; cursor: default; }
        .project-card-featured:hover { background: rgba(255,255,255,0.03); transform: translateY(-5px); }
        .project-card-compact { border: 1px solid rgba(255,255,255,0.05); border-radius: 18px; padding: 28px; background: rgba(255,255,255,0.015); transition: border-color .3s, background .3s, transform .3s; cursor: default; }
        .project-card-compact:hover { background: rgba(255,255,255,0.025); transform: translateY(-3px); }
        .filter-pill { padding: 7px 18px; border-radius: 100px; border: 1px solid rgba(255,255,255,0.08); background: transparent; color: #555; font-family: 'Space Mono', monospace; font-size: 0.63rem; letter-spacing: 1px; cursor: pointer; transition: border-color .3s, color .3s, background .3s; white-space: nowrap; }
        .filter-pill:hover { border-color: rgba(91,255,176,0.3); color: #aaa; }
        .filter-pill.active { border-color: #5bffb0; color: #5bffb0; background: rgba(91,255,176,0.07); }
        .btn-primary { display: inline-flex; align-items: center; gap: 9px; padding: 14px 32px; border-radius: 100px; background: #5bffb0; color: #000; font-family: 'Clash Display', sans-serif; font-weight: 700; font-size: 0.92rem; letter-spacing: 0.02em; border: none; cursor: pointer; text-decoration: none; transition: box-shadow .3s, transform .2s; }
        .btn-primary:hover { box-shadow: 0 0 36px rgba(91,255,176,0.45); transform: translateY(-2px); }
        .btn-outline { display: inline-flex; align-items: center; gap: 9px; padding: 14px 32px; border-radius: 100px; border: 1px solid rgba(255,255,255,0.12); color: #aaa; text-decoration: none; font-family: 'Clash Display', sans-serif; font-weight: 600; font-size: 0.92rem; transition: border-color .3s, color .3s; }
        .btn-outline:hover { border-color: #5bffb0; color: #5bffb0; }
        @keyframes slideUp { from { opacity: 0; transform: translateY(50px); } to { opacity: 1; transform: translateY(0); } }
        .anim-0 { animation: slideUp .9s cubic-bezier(.16,1,.3,1) both; }
        .anim-1 { animation: slideUp .9s cubic-bezier(.16,1,.3,1) .15s both; }
        .footer-text { font-family: 'Space Mono', monospace; font-size: 0.68rem; letter-spacing: 1.5px; opacity: 0.25; }
        @media (max-width: 600px) { .section-box { padding: 65px 6%; } }
      `}</style>

      <CursorGlow />
      <Navbar />

      {/* ══ HERO ═══════════════════════════════════════════════ */}
      <section className="section-box" style={{ paddingTop: "140px", paddingBottom: "80px" }}>
        <div style={{ position: "absolute", width: "600px", height: "600px", background: "radial-gradient(circle,rgba(91,255,176,0.07),transparent 68%)", top: "-150px", right: "-50px", borderRadius: "50%", pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: "350px", height: "350px", background: "radial-gradient(circle,rgba(255,107,157,0.06),transparent 70%)", bottom: "-80px", left: "10%", borderRadius: "50%", pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 2, maxWidth: "700px" }}>
          <div className="anim-0">
            <span className="mono" style={{ color: "#5bffb0", fontSize: "0.72rem", letterSpacing: "3px" }}>// MY WORK</span>
            <h1 style={{ fontSize: "clamp(2.4rem,4.5vw,3.8rem)", lineHeight: "1.06", marginTop: "16px", letterSpacing: "-0.04em" }}>
              Projects &<br /><span style={{ color: "#5bffb0", textShadow: "0 0 40px rgba(91,255,176,0.35)" }}>Case Studies.</span>
            </h1>
          </div>
          <p className="anim-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#666", fontSize: "1.03rem", lineHeight: "1.85", marginTop: "22px", maxWidth: "500px" }}>
            A collection of data science and analytics projects built during my BCA journey. Each one started with a real problem worth solving.
          </p>
          <div className="anim-1" style={{ display: "flex", gap: "22px", marginTop: "44px", flexWrap: "wrap" }}>
            {[
              { val: `${ALL_PROJECTS.length}`, label: "Total Projects", accent: "#5bffb0" },
              { val: "2+",                     label: "Years Learning",  accent: "#4d9fff" },
              { val: "BCA",                    label: "Final Year",      accent: "#ff6b9d" },
            ].map((s) => (
              <div key={s.label} style={{ border: "1px solid rgba(255,255,255,0.07)", borderRadius: "14px", padding: "18px 24px", background: "rgba(255,255,255,0.02)" }}>
                <div style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "1.9rem", fontWeight: 700, color: s.accent, lineHeight: 1, letterSpacing: "-0.03em" }}>{s.val}</div>
                <div className="mono" style={{ fontSize: "0.6rem", color: "#555", marginTop: "6px", letterSpacing: "1.5px" }}>{s.label.toUpperCase()}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FILTER + FEATURED ══════════════════════════════════ */}
      <section className="section-box reveal">
        <div className="glow-line" />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "36px", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <span className="mono" style={{ color: "#ff6b9d", fontSize: "0.7rem", letterSpacing: "2px" }}>[01] FEATURED</span>
            <h2 style={{ fontSize: "clamp(2rem,3.5vw,3rem)", marginTop: "10px", letterSpacing: "-0.03em" }}>Highlighted Work.</h2>
          </div>
        </div>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "48px" }}>
          {CATEGORIES.map((cat) => (
            <button key={cat} className={`filter-pill${activeFilter === cat ? " active" : ""}`} onClick={() => setActiveFilter(cat)}>{cat}</button>
          ))}
        </div>
        {featured.length > 0 ? (
          <div className="featured-grid">
            {featured.map((p, i) => <ProjectCard key={p.num} project={p} index={i} featured={true} />)}
          </div>
        ) : (
          <div className="mono" style={{ textAlign: "center", padding: "60px 0", color: "#333", fontSize: "0.75rem", letterSpacing: "2px" }}>NO PROJECTS IN THIS CATEGORY YET</div>
        )}
      </section>

      {/* ══ MORE PROJECTS ══════════════════════════════════════ */}
      {nonFeatured.length > 0 && (
        <section className="section-box reveal">
          <div className="glow-line" />
          <div style={{ marginBottom: "44px" }}>
            <span className="mono" style={{ color: "#4d9fff", fontSize: "0.7rem", letterSpacing: "2px" }}>[02] MORE WORK</span>
            <h2 style={{ fontSize: "clamp(2rem,3.5vw,3rem)", marginTop: "10px", letterSpacing: "-0.03em" }}>Also Built.</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            {nonFeatured.map((p, i) => <ProjectCard key={p.num} project={p} index={i} featured={false} />)}
          </div>
        </section>
      )}

      {/* ══ PROCESS ════════════════════════════════════════════ */}
      <section className="section-box reveal">
        <div className="glow-line" />
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <span className="mono" style={{ color: "#5bffb0", fontSize: "0.7rem", letterSpacing: "2px" }}>[03] HOW I WORK</span>
          <h2 style={{ fontSize: "clamp(2rem,3.5vw,3rem)", marginTop: "12px", letterSpacing: "-0.03em" }}>My Process.</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "20px" }}>
          {[
            { step: "01", icon: "🔍", title: "Define the Problem",  desc: "Understand the question before touching data. Wrong question = wrong answer." },
            { step: "02", icon: "🧹", title: "Clean & Explore",      desc: "EDA first, always. Data quality determines model ceiling." },
            { step: "03", icon: "⚙️",  title: "Model & Experiment",  desc: "Baseline → iterate → validate. No magic, just patience." },
            { step: "04", icon: "📊", title: "Visualize & Explain",  desc: "Results mean nothing if they can't be understood easily." },
            { step: "05", icon: "🚀", title: "Present & Improve",    desc: "Share findings clearly, gather feedback, and iterate." },
          ].map((s, i) => (
            <div key={s.step} className={`reveal reveal-delay-${(i % 3) + 1}`} style={{ border: "1px solid rgba(255,255,255,0.05)", borderRadius: "18px", padding: "28px", background: "rgba(255,255,255,0.015)", textAlign: "center" }}>
              <div style={{ fontSize: "1.6rem", marginBottom: "10px" }}>{s.icon}</div>
              <div className="mono" style={{ fontSize: "0.6rem", color: "#5bffb0", letterSpacing: "2px", marginBottom: "10px" }}>{s.step}</div>
              <h3 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "1rem", marginBottom: "10px", color: "#ddd", letterSpacing: "-0.01em" }}>{s.title}</h3>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#555", fontSize: "0.82rem", lineHeight: "1.7", margin: 0 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══ CTA ════════════════════════════════════════════════ */}
      <section className="section-box reveal" style={{ background: "rgba(91,255,176,0.025)", border: "1px solid rgba(91,255,176,0.09)", textAlign: "center", marginBottom: "80px" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center,rgba(91,255,176,0.05),transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 2 }}>
          <span className="mono" style={{ color: "#5bffb0", fontSize: "0.7rem", letterSpacing: "3px" }}>// GOT A PROJECT?</span>
          <h2 style={{ fontSize: "clamp(2rem,4vw,3.2rem)", marginTop: "14px", lineHeight: "1.1", letterSpacing: "-0.03em" }}>Have a Problem<br />Worth Solving?</h2>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#555", marginTop: "18px", fontSize: "0.98rem", lineHeight: "1.8", maxWidth: "440px", margin: "18px auto 0" }}>
            I'm always open to interesting data challenges and collaboration opportunities.
          </p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", marginTop: "36px", flexWrap: "wrap" }}>
            <a href="/contact" className="btn-primary">Start a Conversation ↗</a>
            <a href="https://www.linkedin.com/in/adarsh-pal-5428b9324" target="_blank" rel="noreferrer" className="btn-outline">LinkedIn Profile ↗</a>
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