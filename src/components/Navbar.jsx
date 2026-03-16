import { useState, useEffect, useRef } from "react";
import { MessageCircle, Phone, X, Menu, ChevronDown } from "lucide-react";

const WA =
  "https://wa.me/917827908957?text=Namaste%20Astro%20Rashmi%2C%20I%20would%20like%20to%20book%20a%20consultation.";

const NAV_LINKS = [
  { href: "#home",         label: "Home" },
  { href: "#about",        label: "About" },
  { href: "#services",     label: "Services" },
  { href: "#horoscopes",   label: "Horoscopes" },
  
  { href: "#Contact", label: "Contact" },
];

/* ── Inject nav CSS once ── */
const NAV_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@1,400;1,500&display=swap');

.nav-link-item {
  position: relative;
  padding-bottom: 3px;
  font-family: 'Cinzel', serif;
  font-size: .77rem;
  letter-spacing: 2.2px;
  text-transform: uppercase;
  text-decoration: none;
  transition: color 0.28s;
  font-weight: bold;   /* bold karne ke liye */
}
.nav-link-item::after {
  content: '';
  position: absolute;
  bottom: 0; left: 50%; right: 50%;
  height: 1.5px;
  background: linear-gradient(90deg, #8B1A1A, #C0392B);
  border-radius: 1px;
  transition: left 0.3s cubic-bezier(.16,1,.3,1), right 0.3s cubic-bezier(.16,1,.3,1);
}
.nav-link-item.active::after,
.nav-link-item:hover::after { left: 0; right: 0; }
.nav-link-item.active  { color: #8B1A1A !important; }
.nav-link-item:hover   { color: #8B1A1A !important; }

/* Mobile drawer */
@keyframes drawerSlideIn {
  from { opacity: 0; transform: translateY(-8px); }
  to   { opacity: 1; transform: translateY(0); }
}
.mobile-drawer-open  { animation: drawerSlideIn .3s cubic-bezier(.16,1,.3,1) both; }

/* Hamburger lines */
.hbg-line {
  display: block; width: 22px; height: 1.8px; border-radius: 2px;
  background: #8B1A1A;
  transition: transform 0.35s cubic-bezier(.16,1,.3,1), opacity 0.25s;
  transform-origin: center;
}
.hbg-open .hbg-line:nth-child(1) { transform: translateY(6px) rotate(45deg); }
.hbg-open .hbg-line:nth-child(2) { opacity: 0; transform: scaleX(0); }
.hbg-open .hbg-line:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }

/* Mobile link hover */
.mob-link { transition: color 0.2s, padding-left 0.2s; }
.mob-link:hover { color: #8B1A1A !important; padding-left: 6px !important; }

/* Announcement bar */
@keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
.anc-scroll { animation: marquee 22s linear infinite; }

/* CTA button glow pulse */
@keyframes navBtnPulse {
  0%,100%{box-shadow:0 4px 20px rgba(139,26,26,.28)}
  60%{box-shadow:0 6px 32px rgba(139,26,26,.16)}
}
.nav-cta-pulse { animation: navBtnPulse 3s ease-in-out infinite; }
`;

function injectNavCSS() {
  if (document.getElementById("nav-css-v3")) return;
  const el = document.createElement("style");
  el.id = "nav-css-v3";
  el.textContent = NAV_CSS;
  document.head.appendChild(el);
}

/* ── useScrollSpy: returns the id of the section currently in view ── */
function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const handler = () => {
      const scrollY = window.scrollY + 100;
      let current = ids[0];
      ids.forEach((id) => {
        const el = document.querySelector(id);
        if (el && el.offsetTop <= scrollY) current = id;
      });
      setActive(current);
    };
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return active;
}

/* ══════════════════════════════════════
   NAVBAR
══════════════════════════════════════ */
export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [open, setOpen]           = useState(false);
  const [atTop, setAtTop]         = useState(true);
  const drawerRef                 = useRef(null);

  const activeSection = useScrollSpy(NAV_LINKS.map((l) => l.href));

  useEffect(() => { injectNavCSS(); }, []);

  useEffect(() => {
    const fn = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      setAtTop(y < 10);
    };
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);

  /* Close drawer on outside click */
  useEffect(() => {
    if (!open) return;
    const fn = (e) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, [open]);

  /* Lock body scroll when drawer open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  /* ── Derived styles — always white/glassmorphism ── */
  const navBg = scrolled
    ? "rgba(250,247,242,0.98)"
    : "rgba(255,255,255,0.82)";

  const navBorder = scrolled
    ? "1px solid rgba(139,26,26,0.14)"
    : "1px solid rgba(139,26,26,0.08)";

  const linkColor = "#4A2416";

  return (
    <>
      {/* ── Main Nav ── */}
      <nav
        ref={drawerRef}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
        style={{
          background: navBg,
          borderBottom: navBorder,
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          boxShadow: scrolled ? "0 2px 24px rgba(139,26,26,.1)" : "0 1px 12px rgba(139,26,26,.06)",
          padding: scrolled ? "8px 0" : "14px 0",
          transition: "padding .35s, background .35s, box-shadow .35s",
        }}
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-[5%] flex items-center justify-between gap-4">

          {/* ── Logo ── */}
          <a
            href="#home"
            className="flex items-center flex-shrink-0 group"
            style={{ textDecoration: "none" }}
          >
            <img
              src="/logo5.png"
              alt="Astro Kundli Bhagya"
              style={{
                /* mobile: 56/44 → tablet: 72/56 → desktop: 80/64 */
                height: scrolled
                  ? "clamp(44px, 7vw, 56px)"
                  : "clamp(56px, 9vw, 80px)",
                width: "auto",
                maxWidth: "clamp(120px, 20vw, 200px)",
                objectFit: "contain",
                display: "block",
                transition: "height .35s ease, max-width .35s ease",
              }}
            />
          </a>

          {/* ── Desktop nav links ── */}
          <div className="hidden lg:flex items-center gap-7 xl:gap-9">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`nav-link-item ${activeSection === l.href ? "active" : ""}`}
                style={{ color: linkColor }}
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* ── Desktop CTAs ── */}
          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href="tel:+917827908957"
              className="inline-flex items-center gap-1.5 font-cinzel text-[.62rem] tracking-[1.5px] uppercase px-4 py-2.5 rounded-full transition-all duration-300 hover:-translate-y-0.5"
              style={{
                border: "1px solid rgba(139,26,26,.28)",
                color: "#8B1A1A",
                textDecoration: "none",
                background: "rgba(139,26,26,.04)",
                backdropFilter: "blur(6px)",
              }}
            >
              <Phone size={11} /> Call Now
            </a>
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-cta-pulse inline-flex items-center gap-2 font-cinzel font-semibold tracking-[1.5px] text-[.7rem] uppercase px-5 py-2.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.04]"
              style={{
                background: "linear-gradient(135deg,#8B1A1A,#6B1010)",
                color: "#FAF7F2",
                textDecoration: "none",
              }}
            >
              <MessageCircle size={12} /> Book Now
            </a>
          </div>

          <button
            className={`lg:hidden flex flex-col justify-center items-center gap-[5px] w-9 h-9 rounded-[10px] transition-all duration-300 flex-shrink-0 ${open ? "hbg-open" : ""}`}
            style={{
              background: "rgba(139,26,26,.07)",
              border: "1px solid rgba(139,26,26,.18)",
              backdropFilter: "blur(6px)",
            }}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <span className="hbg-line" style={{ background: "#8B1A1A" }} />
            <span className="hbg-line" style={{ background: "#8B1A1A" }} />
            <span className="hbg-line" style={{ background: "#8B1A1A" }} />
          </button>
        </div>

        {/* ── Mobile Drawer ── */}
        <div
          style={{
            maxHeight: open ? "520px" : "0",
            overflow: "hidden",
            transition: "max-height 0.4s cubic-bezier(.16,1,.3,1)",
          }}
        >
          <div className={`mobile-drawer-open px-4 sm:px-[5%] pt-3 pb-5`}
            style={{ background: "rgba(250,247,242,.99)", borderTop: "1px solid rgba(139,26,26,.1)" }}>

            {/* Links */}
            <div className="mb-4">
              {NAV_LINKS.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="mob-link flex items-center justify-between py-3.5"
                  style={{
                    fontFamily: "'Cinzel',serif",
                    fontSize: ".72rem",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    color: activeSection === l.href ? "#8B1A1A" : "#4A2416",
                    textDecoration: "none",
                    borderBottom: i < NAV_LINKS.length - 1 ? "1px solid rgba(139,26,26,.07)" : "none",
                    fontWeight: activeSection === l.href ? 600 : 400,
                  }}
                >
                  <span>{l.label}</span>
                  <span style={{ color: activeSection === l.href ? "#8B1A1A" : "rgba(139,26,26,.25)", fontSize: 11, transition: "transform .2s" }}>›</span>
                </a>
              ))}
            </div>

            {/* Divider */}
            <div style={{ height: 1, background: "linear-gradient(90deg,transparent,rgba(139,26,26,.15),transparent)", marginBottom: 16 }} />

            {/* Mobile CTAs */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href="tel:+917827908957"
                className="flex items-center justify-center gap-2 py-3 rounded-full font-cinzel text-[.68rem] tracking-[1.5px] uppercase transition-all duration-200 active:scale-95"
                style={{
                  border: "1px solid rgba(139,26,26,.28)",
                  color: "#8B1A1A",
                  textDecoration: "none",
                  background: "rgba(139,26,26,.04)",
                }}
              >
                <Phone size={12} /> Call Now
              </a>
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-full font-cinzel font-semibold text-[.68rem] tracking-[1.5px] uppercase transition-all duration-200 active:scale-95"
                style={{
                  background: "linear-gradient(135deg,#8B1A1A,#6B1010)",
                  color: "#FAF7F2",
                  textDecoration: "none",
                  boxShadow: "0 4px 16px rgba(139,26,26,.25)",
                }}
              >
                <MessageCircle size={12} /> Book Now
              </a>
            </div>

            {/* Contact strip */}
            <div className="mt-4 flex items-center justify-center gap-4">
              <a href="tel:+917827908957" style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: ".88rem", color: "rgba(44,24,16,.45)", textDecoration: "none" }}>
                📞 +91 99999 99999
              </a>
              <span style={{ color: "rgba(139,26,26,.2)" }}>·</span>
              <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: ".88rem", color: "rgba(44,24,16,.38)" }}>
                Mon–Sat 9am–7pm
              </span>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}