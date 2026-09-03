import React, { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "HOME",     href: "/" },
  { label: "ABOUT",    href: "/about" },
  { label: "PROJECTS", href: "/projects" },
  { label: "CONTACT",  href: "/contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("/");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Set active based on current path
    setActive(window.location.pathname);

    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap');

        .navbar {
          position: fixed;
          top: 24px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 1000;
          display: flex;
          align-items: center;
          gap: 36px;
          padding: 14px 40px;
          border-radius: 100px;
          border: 1px solid rgba(255,255,255,0.07);
          background: rgba(8, 8, 20, 0.75);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          box-shadow: 0 20px 60px rgba(0,0,0,0.4);
          transition: box-shadow 0.4s, background 0.4s;
        }

        .navbar.scrolled {
          background: rgba(8, 8, 20, 0.92);
          box-shadow: 0 24px 70px rgba(0,0,0,0.6);
        }

        .navbar__link {
          position: relative;
          color: #3a3a5a;
          text-decoration: none;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          letter-spacing: 2.5px;
          transition: color 0.3s;
          padding: 4px 0;
        }

        .navbar__link::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0;
          width: 0; height: 1px;
          background: #5bffb0;
          transition: width 0.3s cubic-bezier(.16,1,.3,1);
        }

        .navbar__link:hover { color: #aaa; }
        .navbar__link:hover::after { width: 100%; }

        .navbar__link.active {
          color: #5bffb0;
        }
        .navbar__link.active::after { width: 100%; }

        /* Dot indicator */
        .navbar__dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #5bffb0;
          box-shadow: 0 0 8px #5bffb0;
          animation: blink 2s ease-in-out infinite;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.4; }
        }

        @media (max-width: 600px) {
          .navbar { gap: 20px; padding: 12px 24px; top: 16px; }
          .navbar__link { font-size: 0.6rem; letter-spacing: 1.5px; }
        }
      `}</style>

      <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="navbar__dot" />
        {NAV_LINKS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className={`navbar__link${active === href ? " active" : ""}`}
          >
            {label}
          </a>
        ))}
      </nav>
    </>
  );
}