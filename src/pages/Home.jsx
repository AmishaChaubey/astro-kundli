import { useState, useEffect, useRef, useMemo } from "react";
import {
  MessageCircle, ArrowRight, Star, Sparkles, Zap, Shield, Clock, CheckCircle,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const WA = "https://wa.me/917827908957?text=Namaste%20Astro%20Rashmi%2C%20I%20would%20like%20to%20book%20a%20consultation.";

const SIGNS = [
  { sym: "♈", name: "Aries",       date: "Mar 21 – Apr 19", element: "Fire",  trait: "Bold & Pioneering",      color: "#E84025" },
  { sym: "♉", name: "Taurus",      date: "Apr 20 – May 20", element: "Earth", trait: "Stable & Sensual",        color: "#5A8A3C" },
  { sym: "♊", name: "Gemini",      date: "May 21 – Jun 20", element: "Air",   trait: "Witty & Versatile",       color: "#4A90C4" },
  { sym: "♋", name: "Cancer",      date: "Jun 21 – Jul 22", element: "Water", trait: "Intuitive & Caring",      color: "#3C6EB4" },
  { sym: "♌", name: "Leo",         date: "Jul 23 – Aug 22", element: "Fire",  trait: "Radiant & Majestic",      color: "#E84025" },
  { sym: "♍", name: "Virgo",       date: "Aug 23 – Sep 22", element: "Earth", trait: "Precise & Devoted",       color: "#5A8A3C" },
  { sym: "♎", name: "Libra",       date: "Sep 23 – Oct 22", element: "Air",   trait: "Balanced & Graceful",     color: "#4A90C4" },
  { sym: "♏", name: "Scorpio",     date: "Oct 23 – Nov 21", element: "Water", trait: "Intense & Magnetic",      color: "#3C6EB4" },
  { sym: "♐", name: "Sagittarius", date: "Nov 22 – Dec 21", element: "Fire",  trait: "Free & Philosophical",    color: "#E84025" },
  { sym: "♑", name: "Capricorn",   date: "Dec 22 – Jan 19", element: "Earth", trait: "Ambitious & Wise",        color: "#5A8A3C" },
  { sym: "♒", name: "Aquarius",    date: "Jan 20 – Feb 18", element: "Air",   trait: "Visionary & Original",    color: "#4A90C4" },
  { sym: "♓", name: "Pisces",      date: "Feb 19 – Mar 20", element: "Water", trait: "Dreamy & Compassionate",  color: "#3C6EB4" },
];

const SERVICES = [
  { emoji: "🔮", title: "Kundli Reading",       desc: "Detailed Vedic birth chart analysis revealing your cosmic destiny, strengths, and karmic life patterns.", img: "/img4.jpeg", tag: "Most Popular" },
  { emoji: "❤️", title: "Love & Relationship",  desc: "Navigate your romantic journey with celestial insights on compatibility, chemistry and soulmate connections.", img: "/img2.jpeg", tag: null },
  { emoji: "💍", title: "Marriage Consultation", desc: "Auspicious timing, kundli matching, and muhurta guidance for your sacred, blessed life union.", img: "/img10.jpeg", tag: null },
  { emoji: "💼", title: "Career & Business",    desc: "Unlock your professional potential with deep planetary guidance for success and financial growth.", img: "/img9.jpeg", tag: null },
  { emoji: "🪐", title: "Astrology Remedies",   desc: "Personalised gemstone, mantra, and Vedic ritual remedies to harmonise your planetary energies.", img: "/img8.jpeg", tag: null },
  { emoji: "💰", title: "Financial Guidance",   desc: "Strategic cosmic insights for wealth, investments, and major life decisions aligned with your stars.", img: "/img7.jpeg", tag: null },
];

const FEATURES = [
  { icon: "🔔", title: "Personal Astro Alerts",  desc: "Real-time planetary alerts personalised to your exact birth chart and current transits." },
  { icon: "📜", title: "Astrological Reports",    desc: "Comprehensive written reports covering all dimensions of life—career, love, health, spirit." },
  { icon: "🌙", title: "Daily Horoscopes",        desc: "Daily cosmic guidance crafted for each of the 12 zodiac signs, delivered with wisdom." },
  { icon: "⭐", title: "Personal Horoscopes",     desc: "Deep-dive personalised readings for life's most important decisions and crossroads." },
];

const STATS = [
  { to: 2015,  sfx: "",  label: "Founded In",       icon: "📅", sub: "Serving since" },
  { to: 10000, sfx: "+", label: "Consultations",    icon: "🔮", sub: "Sessions done" },
  { to: 1200,  sfx: "+", label: "Happy Clients",    icon: "🌟", sub: "Worldwide" },
  { to: 5,    sfx: "+", label: "Years Experience", icon: "🏆", sub: "Expert guidance" },
];

const TESTIMONIALS = [
  { init: "P", name: "Priya Sharma",   loc: "New Delhi", rating: 5, text: "Astro Rashmi's reading was incredibly accurate. She predicted my career change months in advance. Her planetary remedies truly transformed my professional life." },
  { init: "R", name: "Rajesh Kumar",   loc: "Mumbai",    rating: 5, text: "Her marriage consultation was life-changing. The kundli matching was extremely detailed and the remedies worked wonders for our relationship harmony." },
  { init: "S", name: "Sunita Agarwal", loc: "Jaipur",    rating: 5, text: "I was skeptical but her financial and career guidance completely transformed my life. Every prediction came true. Highly recommended to everyone!" },
];

const TICKER_ITEMS = [
  "☽ Kundli Reading", "❤ Love & Relationship", "💍 Marriage Consultation",
  "🪐 Astrology Remedies", "💼 Career Guidance", "✨ Life Guidance",
  "🔮 Birth Chart Analysis", "⭐ Vedic Astrology", "🌙 Daily Horoscopes", "💰 Financial Guidance",
];

/* ─── GLOBAL CSS ─── */
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Cinzel:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap');
*,*::before,*::after{box-sizing:border-box;}
html{scroll-behavior:smooth;font-size:16px;}
body{background:#FAF7F2;color:#2C1810;overflow-x:hidden;margin:0;padding:0;}
::-webkit-scrollbar{width:5px;}
::-webkit-scrollbar-track{background:#F5EFE4;}
::-webkit-scrollbar-thumb{background:linear-gradient(#8B1A1A,#B8860B);border-radius:3px;}
.font-cinzel{font-family:'Cinzel',serif;}
.font-play{font-family:'Playfair Display',serif;}
.font-corm{font-family:'Cormorant Garamond',serif;}

@keyframes twinkle{0%,100%{opacity:.08;transform:scale(.4)}50%{opacity:.7;transform:scale(1.6)}}
@keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-18px)}}
@keyframes floatY2{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes shimmer{0%,100%{background-position:0 50%}50%{background-position:200% 50%}}
@keyframes fadeLeft{from{opacity:0;transform:translateX(-56px)}to{opacity:1;transform:translateX(0)}}
@keyframes fadeRight{from{opacity:0;transform:translateX(56px)}to{opacity:1;transform:translateX(0)}}
@keyframes heroImgZoom{from{transform:scale(1.08)}to{transform:scale(1)}}
@keyframes goldBtnPulse{0%,100%{box-shadow:0 8px 32px rgba(139,26,26,.3)}60%{box-shadow:0 14px 60px rgba(139,26,26,.18)}}
@keyframes glowRing{0%,100%{box-shadow:0 0 0 0 rgba(184,134,11,0)}50%{box-shadow:0 0 0 6px rgba(184,134,11,.18)}}
@keyframes zSymFloat{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-5px) scale(1.1)}}
@keyframes spinCW{to{transform:rotate(360deg)}}
@keyframes spinCCW{to{transform:rotate(-360deg)}}

.anim-float2{animation:floatY2 3.5s ease-in-out infinite;}
.anim-pulse{animation:goldBtnPulse 3s ease-in-out infinite;}
.anim-ticker{animation:ticker 32s linear infinite;}

.shimmer-maroon{background:linear-gradient(90deg,#8B1A1A,#C0392B,#8B1A1A,#5C0E0E);background-size:300% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 4.5s ease-in-out infinite;}
.shimmer-gold{background:linear-gradient(90deg,#B8860B,#D4A017,#B8860B,#8B6914);background-size:300% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 5s ease-in-out infinite;}

.hero-text-1{animation:fadeLeft .9s .0s both;}
.hero-text-2{animation:fadeLeft .9s .12s both;}
.hero-text-3{animation:fadeLeft .9s .22s both;}
.hero-text-4{animation:fadeLeft .9s .32s both;}
.hero-text-5{animation:fadeLeft .9s .44s both;}
.hero-img-anim{animation:heroImgZoom 1.6s cubic-bezier(.16,1,.3,1) both;}

.reveal{opacity:0;transform:translateY(40px);transition:opacity .85s cubic-bezier(.16,1,.3,1),transform .85s cubic-bezier(.16,1,.3,1);}
.reveal-l{opacity:0;transform:translateX(-50px);transition:opacity .85s cubic-bezier(.16,1,.3,1),transform .85s cubic-bezier(.16,1,.3,1);}
.reveal-r{opacity:0;transform:translateX(50px);transition:opacity .85s cubic-bezier(.16,1,.3,1),transform .85s cubic-bezier(.16,1,.3,1);}
.reveal.in,.reveal-l.in,.reveal-r.in{opacity:1;transform:translate(0,0);}
.d1{transition-delay:.05s}.d2{transition-delay:.12s}.d3{transition-delay:.19s}
.d4{transition-delay:.26s}.d5{transition-delay:.33s}.d6{transition-delay:.40s}

/* Service cards */
.svc-card{transition:transform .5s cubic-bezier(.16,1,.3,1),box-shadow .5s;cursor:pointer;}
.svc-card:hover{transform:translateY(-14px);box-shadow:0 40px 90px rgba(139,26,26,.2) !important;}
.svc-card:hover .svc-img{transform:scale(1.06);}
.svc-img{transition:transform .8s cubic-bezier(.16,1,.3,1);}

/* Zodiac */
.z-card{transition:all .35s cubic-bezier(.16,1,.3,1);cursor:pointer;}
.z-card:hover{transform:translateY(-8px) scale(1.06);}
.z-card.z-active{transform:scale(1.04);}
.z-sym{display:block;transition:transform .4s cubic-bezier(.16,1,.3,1);}
.z-card:hover .z-sym,.z-card.z-active .z-sym{animation:zSymFloat 2s ease-in-out infinite;}

/* Testimonials */
.t-card{transition:transform .4s cubic-bezier(.16,1,.3,1),box-shadow .4s;}
.t-card:hover{transform:translateY(-10px);box-shadow:0 32px 72px rgba(139,26,26,.16) !important;}

/* Feature cards */
.feat-card{transition:transform .4s cubic-bezier(.16,1,.3,1),box-shadow .4s,border-color .3s;}
.feat-card:hover{transform:translateY(-10px);border-color:rgba(139,26,26,.3) !important;}

/* Stat card */
.stat-item{transition:transform .4s cubic-bezier(.16,1,.3,1);}
.stat-item:hover{transform:translateY(-8px);}
.stat-item:hover .stat-icon-ring{animation:glowRing 1.5s ease-in-out infinite;}

.ornament{font-family:'Cinzel',serif;letter-spacing:4px;font-size:.58rem;text-transform:uppercase;}
.section-label{display:inline-flex;align-items:center;gap:8px;font-family:'Cinzel',serif;font-size:.62rem;letter-spacing:3px;text-transform:uppercase;padding:8px 20px;border-radius:99px;margin-bottom:16px;}
`;

/* ─── HOOKS ─── */
function useGlobalStyles() {
  useEffect(() => {
    const id = "akb-v3";
    if (document.getElementById(id)) return;
    const el = document.createElement("style");
    el.id = id; el.textContent = GLOBAL_CSS;
    document.head.appendChild(el);
  }, []);
}
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal,.reveal-l,.reveal-r");
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); } }),
      { threshold: 0.08 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  });
}

/* ─── ANIMATED COUNTER ─── */
function Counter({ to, sfx = "", color = "#FDEBD0" }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const ran = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || ran.current) return;
      ran.current = true;
      let cur = 0;
      const step = Math.ceil(to / 72);
      const t = setInterval(() => {
        cur = Math.min(cur + step, to);
        setVal(cur);
        if (cur >= to) clearInterval(t);
      }, 16);
    }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);
  return (
    <span ref={ref} className="font-play font-black" style={{ lineHeight: 1, color }}>
      {val.toLocaleString()}{sfx}
    </span>
  );
}

/* ─── DECOR DOTS ─── */
const DOT_DATA = Array.from({ length: 50 }, (_, i) => ({
  x: Math.random() * 100, y: Math.random() * 100,
  s: Math.random() * 3 + 1,
  dur: `${3 + Math.random() * 5}s`, delay: `${Math.random() * 7}s`, type: i % 4,
}));
function DecorDots({ opacity = 0.1 }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {DOT_DATA.map((d, i) => (
        <div key={i} className="absolute rounded-full"
          style={{
            left: `${d.x}%`, top: `${d.y}%`, width: d.s, height: d.s,
            background: d.type === 0 ? "#8B1A1A" : d.type === 1 ? "#B8860B" : "#FAD4A0",
            animation: `twinkle ${d.dur} ${d.delay} ease-in-out infinite`, opacity,
          }} />
      ))}
    </div>
  );
}

/* ─── UI COMPONENTS ─── */
function SectionLabel({ children, variant = "maroon" }) {
  const s = {
    maroon: { background: "rgba(139,26,26,.07)", border: "1px solid rgba(139,26,26,.2)", color: "#8B1A1A" },
    gold:   { background: "rgba(184,134,11,.07)", border: "1px solid rgba(184,134,11,.25)", color: "#8B6914" },
    cream:  { background: "rgba(255,255,255,.12)", border: "1px solid rgba(253,235,208,.28)", color: "#FDEBD0" },
  };
  return <span className="section-label" style={s[variant]}>{children}</span>;
}
function BtnPrimary({ href, children, size = "md" }) {
  const p = size === "lg" ? "px-10 py-[15px]" : "px-7 py-[12px]";
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className={`inline-flex items-center gap-2.5 rounded-full font-cinzel font-semibold tracking-[1.5px] text-[.74rem] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] anim-pulse ${p}`}
      style={{ background: "linear-gradient(135deg,#8B1A1A,#6B1010)", color: "#FAF7F2", boxShadow: "0 8px 32px rgba(139,26,26,.3)", textDecoration: "none" }}>
      {children}
    </a>
  );
}
function BtnOutline({ href, children }) {
  return (
    <a href={href}
      className="inline-flex items-center gap-2.5 px-7 py-[12px] rounded-full font-cinzel text-[.74rem] tracking-[1.5px] transition-all duration-300 hover:-translate-y-0.5"
      style={{ border: "1.5px solid rgba(139,26,26,.35)", color: "#8B1A1A", textDecoration: "none", background: "rgba(139,26,26,.04)" }}>
      {children}
    </a>
  );
}
function BtnGold({ href, children, size = "md" }) {
  const p = size === "lg" ? "px-10 py-[15px]" : "px-7 py-[12px]";
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className={`inline-flex items-center gap-2.5 rounded-full font-cinzel font-semibold tracking-[1.5px] text-[.74rem] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] ${p}`}
      style={{ background: "linear-gradient(135deg,#D4A017,#8B6914)", color: "#fff", boxShadow: "0 8px 32px rgba(184,134,11,.38)", textDecoration: "none" }}>
      {children}
    </a>
  );
}
function SectionHeader({ label, labelVariant = "maroon", title, subtitle, centered = true }) {
  return (
    <div className={`reveal ${centered ? "text-center" : ""}`}>
      <SectionLabel variant={labelVariant}>{label}</SectionLabel>
      <h2 className="font-play font-bold mb-3" style={{ fontSize: "clamp(2rem,3.5vw,2.9rem)", color: "#2C1810" }}>{title}</h2>
      <div style={{ width: 52, height: 2, marginBottom: 18, background: "linear-gradient(90deg,transparent,#B8860B,transparent)", ...(centered ? { margin: "0 auto 18px" } : {}) }} />
      {subtitle && <p className="font-corm" style={{ fontSize: "clamp(.98rem,1.3vw,1.1rem)", color: "rgba(44,24,16,.62)" }}>{subtitle}</p>}
    </div>
  );
}

/* ═══════════════════ HERO ═══════════════════ */
function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-end overflow-hidden">
      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&q=90"
          alt="Cosmic night sky"
          className="hero-img-anim w-full h-full object-cover"
          style={{ objectPosition: "center 40%" }}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(8,2,1,.92) 0%, rgba(8,2,1,.75) 50%, rgba(8,2,1,.35) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(8,2,1,.82) 0%, transparent 60%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 12% 50%, rgba(139,26,26,.22) 0%, transparent 55%)" }} />
      </div>
      <DecorDots opacity={0.18} />

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-[5%]"
        style={{ paddingTop: "clamp(100px, 18vw, 140px)", paddingBottom: "clamp(60px, 10vw, 90px)" }}>
        <div style={{ maxWidth: 680 }}>

          {/* Label */}
          <div className="hero-text-1 mb-3 sm:mb-4">
            <SectionLabel variant="cream"><Sparkles size={10} /> Vedic Astrology · Est. 2015</SectionLabel>
          </div>

          {/* Heading */}
          <h1 className="hero-text-2 font-play font-black mb-4 sm:mb-5"
            style={{ lineHeight: 1.04 }}>
            <span className="block" style={{ fontSize: "clamp(2.2rem,7vw,5.2rem)", color: "#FDEBD0" }}>Astro Kundli</span>
            <span className="block shimmer-gold" style={{ fontSize: "clamp(2.6rem,8.5vw,6.2rem)" }}>Bhagya</span>
          </h1>

          {/* Tagline */}
          <p className="hero-text-3 font-corm italic mb-2 sm:mb-3"
            style={{ fontSize: "clamp(.95rem,2.5vw,1.22rem)", color: "rgba(253,235,208,.72)", letterSpacing: "1px" }}>
            Ancient Wisdom · Modern Guidance
          </p>

          {/* Description */}
          <p className="hero-text-4 font-corm leading-[1.9] mb-7 sm:mb-10"
            style={{ fontSize: "clamp(.92rem,2vw,1.1rem)", color: "rgba(253,235,208,.6)", maxWidth: 500 }}>
            Get accurate Vedic astrology guidance from <strong style={{ color: "#FDEBD0" }}>Astro Rashmi</strong> — helping you understand destiny, relationships, career &amp; life challenges through authentic birth chart analysis.
          </p>

          {/* Buttons — stack on mobile, row on sm+ */}
          <div className="hero-text-4 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-10 sm:mb-14">
            <BtnGold href={WA} size="lg"><MessageCircle size={15} /> Book Consultation</BtnGold>
            <a href="#services"
              className="inline-flex items-center justify-center gap-2.5 rounded-full font-cinzel text-[.74rem] tracking-[1.5px] transition-all duration-300 hover:-translate-y-0.5"
              style={{
                padding: "15px 32px",
                border: "1.5px solid rgba(253,235,208,.28)",
                color: "rgba(253,235,208,.82)",
                textDecoration: "none",
                background: "rgba(255,255,255,.07)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
              }}>
              Our Services
            </a>
          </div>

          {/* Mini stats */}
          <div className="hero-text-5 flex items-center flex-wrap gap-0">
            {[["10K+", "Consultations"], ["5+", "Yrs Exp."], ["98%", "Satisfaction"]].map(([n, l], i) => (
              <div key={l} className="flex items-center">
                {i > 0 && (
                  <div className="w-px mx-4 sm:mx-6"
                    style={{ height: 36, background: "linear-gradient(to bottom, transparent, rgba(253,235,208,.18), transparent)" }} />
                )}
                <div>
                  <div className="font-play font-black leading-none"
                    style={{ fontSize: "clamp(1.3rem,4vw,2.2rem)", color: "#D4A017" }}>{n}</div>
                  <div className="ornament mt-1"
                    style={{ fontSize: "clamp(.44rem,.8vw,.53rem)", color: "rgba(253,235,208,.42)" }}>{l}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue — hidden on very small screens */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 anim-float2"
        style={{ color: "rgba(253,235,208,.3)" }}>
        <span className="ornament" style={{ fontSize: ".48rem", letterSpacing: "4px" }}>SCROLL</span>
        <div className="w-3.5 h-3.5 border-r border-b rotate-45 -mt-1"
          style={{ borderColor: "rgba(253,235,208,.3)" }} />
      </div>
    </section>
  );
}

/* ═══════════════════ TICKER ═══════════════════ */
function Ticker() {
  const items = useMemo(() => [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS], []);
  return (
    <div className="overflow-hidden relative" style={{ background: "linear-gradient(90deg,#8B1A1A,#5C0E0E 40%,#8B1A1A 75%,#6B1010)", padding: "12px 0" }}>
      <div className="absolute left-0 top-0 bottom-0 w-20 z-10" style={{ background: "linear-gradient(to right,#8B1A1A,transparent)" }} />
      <div className="absolute right-0 top-0 bottom-0 w-20 z-10" style={{ background: "linear-gradient(to left,#6B1010,transparent)" }} />
      <div className="flex whitespace-nowrap anim-ticker">
        {items.map((item, i) => (
          <span key={i} className="font-cinzel flex-shrink-0"
            style={{ padding: "0 22px", fontSize: ".63rem", letterSpacing: "2.5px", textTransform: "uppercase", color: "rgba(255,245,220,.82)", borderRight: "1px solid rgba(255,255,255,.1)" }}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════ FEATURES ═══════════════════ */
function Features() {
  return (
    <section id="about" className="py-24 sm:py-32" style={{ background: "#FAF7F2" }}>
      <div className="max-w-[1320px] mx-auto px-[5%]">
        <SectionHeader
          label="✦ About Us"
          title={<>Welcome to <span className="shimmer-maroon">Astro Kundli Bhagya</span></>}
          subtitle={<>Founded by <strong style={{ color: "#8B1A1A" }}>Astro Rashmi</strong>, a renowned Vedic astrologer with over 15 years of experience, offering precise guidance rooted in ancient Indian traditions.</>}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {FEATURES.map((f, i) => (
            <div key={f.title} className={`feat-card rounded-[22px] p-7 cursor-pointer reveal d${i + 1}`}
              style={{ background: "#fff", border: "1px solid rgba(139,26,26,0.1)", boxShadow: "0 4px 24px rgba(139,26,26,0.06)" }}>
              <div className="w-12 h-12 rounded-[14px] flex items-center justify-center text-[22px] mb-5"
                style={{ background: "linear-gradient(135deg,rgba(139,26,26,.09),rgba(139,26,26,.04))", border: "1px solid rgba(139,26,26,0.18)" }}>
                {f.icon}
              </div>
              <div className="font-cinzel font-semibold mb-2.5" style={{ fontSize: ".72rem", letterSpacing: "1.8px", textTransform: "uppercase", color: "#2C1810" }}>{f.title}</div>
              <p className="font-corm leading-[1.8]" style={{ fontSize: ".93rem", color: "rgba(44,24,16,.58)" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════ STATS — compact full-width ═══════════════════ */
function StatsSection() {
  return (
    <section className="relative overflow-hidden" style={{ margin: 0, padding: 0 }}>
      {/* Full-width bg image — no border-radius, no outer padding */}
      <img
        src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1920&q=85"
        alt="Starry sky"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: "center 60%" }}
      />
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,rgba(80,8,8,.95) 0%,rgba(44,4,4,.92) 50%,rgba(24,4,4,.95) 100%)" }} />
      <DecorDots opacity={0.12} />

      {/* Thin gold top line */}
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "linear-gradient(90deg,transparent,#B8860B 30%,#D4A017 50%,#B8860B 70%,transparent)" }} />

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-[5%] py-10 sm:py-12">
        {/* Stats row — single horizontal strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-0">
          {STATS.map((s, i) => (
            <div key={s.label}
              className={`stat-item reveal d${i + 1} flex flex-col sm:flex-row items-center sm:items-center gap-3 py-5 px-4 sm:px-6`}
              style={{
                borderRight: i < 3 ? "1px solid rgba(255,255,255,.08)" : "none",
                borderBottom: i < 2 ? "1px solid rgba(255,255,255,.06)" : "none",
              }}>
              {/* Icon */}
              <div className="stat-icon-ring flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg"
                style={{ background: "rgba(184,134,11,.14)", border: "1px solid rgba(184,134,11,.25)" }}>
                {s.icon}
              </div>
              {/* Text */}
              <div className="text-center sm:text-left">
                <div style={{ fontSize: "clamp(1.7rem,2.8vw,2.3rem)" }}>
                  <Counter to={s.to} sfx={s.sfx} color="#FDEBD0" />
                </div>
                <div className="font-cinzel" style={{ fontSize: ".6rem", letterSpacing: "2px", color: "#D4A017", textTransform: "uppercase", marginTop: 2 }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Thin gold bottom line */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px]" style={{ background: "linear-gradient(90deg,transparent,#B8860B 30%,#D4A017 50%,#B8860B 70%,transparent)" }} />
    </section>
  );
}

/* ═══════════════════ SERVICES ═══════════════════ */
function Services() {
  return (
    <section id="services" className="py-24 sm:py-32" style={{ background: "#F5EDE0" }}>
      <div className="max-w-[1320px] mx-auto px-[5%]">
        <SectionHeader
          label="✦ What We Offer"
          labelVariant="gold"
          title={<>Our <span className="shimmer-gold">Services</span></>}
          subtitle="Discover what the stars say about your life. Expert guidance for every journey."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-16">
          {SERVICES.map((s, i) => (
            <div key={s.title} className={`svc-card group rounded-[28px] overflow-hidden reveal d${(i % 3) + 1}`}
              style={{ background: "#fff", boxShadow: "0 8px 40px rgba(139,26,26,.1)" }}>

              {/* Image area */}
              <div className="relative overflow-hidden" style={{ height: 265 }}>
                <img src={s.img} alt={s.title} className="svc-img w-full h-full object-cover" />

                {/* Permanent bottom scrim for title readability */}
                <div className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(10,2,1,.88) 0%, rgba(10,2,1,.3) 50%, rgba(10,2,1,0) 100%)" }} />

                {/* Hover overlay — subtle dark only */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                  style={{ background: "rgba(0,0,0,0.28)" }} />

                {/* Emoji badge */}
                <div className="absolute top-4 right-4 w-11 h-11 rounded-[14px] flex items-center justify-center text-[20px] z-10"
                  style={{ background: "rgba(250,247,242,.92)", border: "1px solid rgba(139,26,26,.2)", boxShadow: "0 4px 16px rgba(0,0,0,.16)" }}>
                  {s.emoji}
                </div>

                {/* Most Popular tag */}
                {s.tag && (
                  <div className="absolute top-4 left-4 rounded-full px-3 py-1 font-cinzel text-[.56rem] tracking-[1.5px] uppercase z-10"
                    style={{ background: "linear-gradient(135deg,#8B1A1A,#6B1010)", color: "#FDEBD0", boxShadow: "0 4px 12px rgba(139,26,26,.35)" }}>
                    ⭐ {s.tag}
                  </div>
                )}

                {/* Title pinned to bottom of image */}
                <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                  <div className="font-play font-bold" style={{ fontSize: "1.2rem", color: "#FAF7F2" }}>{s.title}</div>
                </div>
              </div>

              {/* Card body */}
              <div className="px-6 py-5 pb-6">
                <p className="font-corm leading-[1.85] mb-4" style={{ fontSize: ".94rem", color: "rgba(44,24,16,.62)" }}>{s.desc}</p>
                <div className="flex items-center justify-between pt-4" style={{ borderTop: "1px solid rgba(139,26,26,.08)" }}>
                  <a href={WA} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-cinzel text-[.64rem] tracking-[1.5px] uppercase transition-all duration-300 hover:gap-3"
                    style={{ color: "#8B1A1A", textDecoration: "none" }}>
                    Book Now <ArrowRight size={11} />
                  </a>
                  <span style={{ fontSize: "1.1rem", color: "rgba(184,134,11,.35)" }}>✦</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════ HOROSCOPES ═══════════════════ */
function Horoscopes() {
  const [active, setActive] = useState(null);
  const elementEmoji = { Fire: "🔥", Earth: "🌿", Air: "💨", Water: "💧" };

  return (
    <section id="horoscopes" className="py-24 sm:py-32 relative overflow-hidden" style={{ background: "#FAF7F2" }}>
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(rgba(139,26,26,0.035) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
      <div className="relative z-10 max-w-[1320px] mx-auto px-[5%]">
        <SectionHeader
          label="🌙 Zodiac Signs"
          title={<>Explore Your <span className="shimmer-maroon">Zodiac</span></>}
          subtitle="Each sign holds a unique cosmic story. Click yours to discover your destiny."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 items-start">
          {/* Zodiac grid */}
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 reveal d1">
            {SIGNS.map((s, i) => {
              const isActive = active === i;
              return (
                <div key={s.name}
                  className={`z-card flex flex-col items-center gap-2 py-5 px-2 rounded-[18px] ${isActive ? "z-active" : ""}`}
                  style={{
                    background: isActive ? `linear-gradient(135deg,${s.color},rgba(28,6,3,.92))` : "#fff",
                    border: isActive ? `1.5px solid ${s.color}` : "1px solid rgba(139,26,26,.12)",
                    boxShadow: isActive ? `0 16px 48px ${s.color}44` : "0 2px 16px rgba(139,26,26,.06)",
                  }}
                  onClick={() => setActive(active === i ? null : i)}>
                  <span className="z-sym" style={{ fontSize: "1.9rem", lineHeight: 1, filter: isActive ? `drop-shadow(0 0 10px ${s.color}aa)` : "none" }}>
                    {s.sym}
                  </span>
                  <span className="font-cinzel text-center"
                    style={{ fontSize: ".5rem", letterSpacing: "1.5px", textTransform: "uppercase", color: isActive ? "rgba(253,235,208,.9)" : "rgba(44,24,16,.5)", lineHeight: 1.3 }}>
                    {s.name}
                  </span>
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: isActive ? "rgba(253,235,208,.55)" : s.color, display: "block", flexShrink: 0 }} />
                </div>
              );
            })}
          </div>

          {/* Detail panel */}
          <div className="reveal d2">
            {active !== null ? (
              <div className="rounded-[24px] overflow-hidden"
                style={{ background: "#fff", border: `1px solid ${SIGNS[active].color}40`, boxShadow: `0 20px 60px ${SIGNS[active].color}1a` }}>
                <div className="relative p-6 pb-5" style={{ background: `linear-gradient(135deg,${SIGNS[active].color}18,${SIGNS[active].color}06)` }}>
                  <div className="flex items-center gap-4">
                    <span style={{ fontSize: "4.2rem", lineHeight: 1, filter: `drop-shadow(0 0 16px ${SIGNS[active].color}77)` }}>{SIGNS[active].sym}</span>
                    <div>
                      <div className="font-play font-bold" style={{ fontSize: "1.6rem", color: "#2C1810" }}>{SIGNS[active].name}</div>
                      <div className="font-corm italic mt-0.5" style={{ fontSize: ".9rem", color: SIGNS[active].color }}>{SIGNS[active].date}</div>
                    </div>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
                    style={{ background: `${SIGNS[active].color}14`, border: `1px solid ${SIGNS[active].color}2e` }}>
                    <span>{elementEmoji[SIGNS[active].element]}</span>
                    <span className="font-cinzel text-[.6rem] tracking-[2px] uppercase" style={{ color: SIGNS[active].color }}>{SIGNS[active].element} Sign</span>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <div className="font-corm italic mb-5 pt-3" style={{ fontSize: "1.05rem", color: "rgba(44,24,16,.62)" }}>"{SIGNS[active].trait}"</div>
                  {[["Intuition", 82], ["Compatibility", 76], ["Fortune", 68]].map(([label, val]) => (
                    <div key={label} className="mb-3">
                      <div className="flex justify-between mb-1">
                        <span className="font-cinzel text-[.6rem] tracking-[1.5px] uppercase" style={{ color: "rgba(44,24,16,.48)" }}>{label}</span>
                        <span className="font-cinzel text-[.6rem]" style={{ color: SIGNS[active].color }}>{val}%</span>
                      </div>
                      <div className="h-1.5 rounded-full" style={{ background: "rgba(44,24,16,.07)" }}>
                        <div className="h-full rounded-full" style={{ width: `${val}%`, background: `linear-gradient(90deg,${SIGNS[active].color},${SIGNS[active].color}80)`, transition: "width 0.7s cubic-bezier(.16,1,.3,1)" }} />
                      </div>
                    </div>
                  ))}
                  <a href={WA} target="_blank" rel="noopener noreferrer"
                    className="mt-5 w-full inline-flex items-center justify-center gap-2 py-3 rounded-[12px] font-cinzel text-[.68rem] tracking-[1.5px] uppercase transition-all duration-300 hover:-translate-y-0.5"
                    style={{ background: `linear-gradient(135deg,${SIGNS[active].color},rgba(28,6,3,.9))`, color: "#FDEBD0", textDecoration: "none", boxShadow: `0 6px 24px ${SIGNS[active].color}33` }}>
                    <MessageCircle size={13} /> Get Personal Reading
                  </a>
                </div>
              </div>
            ) : (
              <div className="rounded-[24px] p-8 text-center flex flex-col items-center justify-center min-h-[320px]"
                style={{ background: "#fff", border: "1px dashed rgba(139,26,26,.16)", boxShadow: "0 4px 20px rgba(139,26,26,.05)" }}>
                <div style={{ fontSize: "3.5rem", lineHeight: 1, opacity: 0.2 }}>☉</div>
                <p className="font-corm italic mt-4" style={{ fontSize: "1.05rem", color: "rgba(44,24,16,.38)", lineHeight: 1.7 }}>
                  Select your zodiac sign<br />to reveal your cosmic story
                </p>
              </div>
            )}
            <div className="mt-4 text-center">
              <BtnOutline href={WA}>Get Full Horoscope <ArrowRight size={13} /></BtnOutline>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════ ASTROLOGER ═══════════════════ */
function Astrologer() {
  return (
    <section id="astrologer" className="py-24 sm:py-32 relative overflow-hidden" style={{ background: "#F5EDE0" }}>
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div style={{ position: "absolute", right: "-10%", top: "10%", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(ellipse,rgba(139,26,26,0.05) 0%,transparent 65%)" }} />
        <div style={{ position: "absolute", left: "-5%", bottom: "5%", width: "350px", height: "350px", borderRadius: "50%", background: "radial-gradient(ellipse,rgba(184,134,11,0.06) 0%,transparent 65%)" }} />
      </div>
      <div className="relative z-10 max-w-[1320px] mx-auto px-[5%] grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="reveal-l relative order-2 lg:order-1">
          <div className="absolute -top-4 -left-4 w-14 h-14 z-10 opacity-55 rounded" style={{ borderTop: "2px solid #8B1A1A", borderLeft: "2px solid #8B1A1A" }} />
          <div className="absolute -bottom-4 -right-4 w-14 h-14 z-10 opacity-55 rounded" style={{ borderBottom: "2px solid #B8860B", borderRight: "2px solid #B8860B" }} />
          <div className="rounded-[28px] overflow-hidden" style={{ border: "2px solid rgba(139,26,26,0.18)", boxShadow: "0 48px 110px rgba(139,26,26,0.16)" }}>
            <img src="" alt="Astro Rashmi" className="w-full object-cover object-top" style={{ height: "clamp(360px,50vh,540px)" }} />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top,rgba(250,247,242,.45) 0%,transparent 55%)" }} />
          </div>
          <div className="absolute -bottom-6 -right-6 rounded-[20px] px-6 py-5 text-center z-20"
            style={{ background: "linear-gradient(135deg,#8B1A1A,#6B1010)", border: "2px solid rgba(255,245,220,.28)", boxShadow: "0 20px 60px rgba(139,26,26,.42)" }}>
            <div className="font-play font-black leading-none" style={{ fontSize: "2.8rem", color: "#FDEBD0" }}>5+</div>
            <div className="ornament text-[.52rem] tracking-[2px] mt-1.5" style={{ color: "rgba(253,235,208,.65)" }}>Years of<br />Experience</div>
          </div>
        </div>
        <div className="reveal-r order-1 lg:order-2">
          <SectionLabel>🌟 Meet Your Guide</SectionLabel>
          <h2 className="font-play font-black leading-tight mt-1 mb-1" style={{ fontSize: "clamp(2.2rem,4vw,3.4rem)", color: "#2C1810" }}>Astro Rashmi</h2>
          <p className="font-corm italic mb-7" style={{ fontSize: "1.15rem", letterSpacing: "1.5px", color: "#8B6914" }}>Vedic Astrologer &amp; Life Coach</p>
          <p className="font-corm leading-[1.95] mb-4" style={{ fontSize: "clamp(.98rem,1.2vw,1.04rem)", color: "rgba(44,24,16,.72)" }}>
            With over <strong style={{ color: "#8B1A1A" }}>15 years of experience</strong> in Vedic astrology, Astro Rashmi has guided thousands of souls through life's cosmic tapestry. Her readings blend traditional Jyotish wisdom with compassionate, practical guidance.
          </p>
          <p className="font-corm leading-[1.95] mb-9" style={{ fontSize: "clamp(.98rem,1.2vw,1.04rem)", color: "rgba(44,24,16,.6)" }}>
            Specialising in birth chart analysis, she illuminates patterns of destiny in relationships, career, health, and spiritual growth.
          </p>
          <div className="flex flex-wrap gap-2.5 mb-10">
            {["🔮 Kundli Expert", "🪐 Planetary Remedies", "💫 Numerology", "🏛️ Vastu Shastra", "📿 Mantra Therapy"].map(t => (
              <span key={t} className="font-cinzel text-[.62rem] tracking-[1.5px] uppercase px-4 py-2 rounded-full cursor-default transition-all duration-300 hover:bg-[rgba(139,26,26,0.08)]"
                style={{ background: "rgba(139,26,26,.06)", border: "1px solid rgba(139,26,26,.2)", color: "#8B1A1A" }}>
                {t}
              </span>
            ))}
          </div>
          <BtnPrimary href={WA} size="lg"><MessageCircle size={16} /> Book Consultation</BtnPrimary>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════ TESTIMONIALS ═══════════════════ */
function Testimonials() {
  return (
    <section id="testimonials" className="py-24 sm:py-32" style={{ background: "#FAF7F2" }}>
      <div className="max-w-[1320px] mx-auto px-[5%] text-center">
        <SectionHeader
          label="⭐ Client Stories"
          title={<>What Our <span className="shimmer-maroon">Clients Say</span></>}
          subtitle="Thousands of lives transformed through the wisdom of Vedic astrology."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {TESTIMONIALS.map((t, i) => (
            <div key={t.name} className={`t-card text-left rounded-[24px] p-8 relative overflow-hidden reveal d${i + 1}`}
              style={{ background: "#fff", border: "1px solid rgba(139,26,26,.1)", boxShadow: "0 4px 24px rgba(139,26,26,.06)" }}>
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none"
                style={{ background: "radial-gradient(circle,rgba(139,26,26,.05),transparent 70%)", transform: "translate(25%,-25%)" }} />
              <div className="font-play text-[4.5rem] leading-[.65] mb-2" style={{ color: "rgba(139,26,26,.12)" }}>"</div>
              <div className="flex gap-0.5 mb-4">{[...Array(5)].map((_, j) => <Star key={j} size={12} fill="#B8860B" color="#B8860B" />)}</div>
              <p className="font-corm italic leading-[1.9] mb-7" style={{ fontSize: "1rem", color: "rgba(44,24,16,.68)" }}>{t.text}</p>
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full flex-shrink-0 flex items-center justify-center font-play font-bold text-[1.05rem]"
                  style={{ background: "linear-gradient(135deg,#8B1A1A,#6B1010)", color: "#FDEBD0" }}>
                  {t.init}
                </div>
                <div>
                  <div className="font-cinzel font-semibold" style={{ fontSize: ".78rem", color: "#2C1810" }}>{t.name}</div>
                  <div className="mt-0.5 font-corm" style={{ fontSize: ".8rem", color: "rgba(44,24,16,.42)" }}>📍 {t.loc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════ CTA — compact two-col + form ═══════════════════ */
function CTA() {
  const [form, setForm] = useState({ name: "", phone: "", service: "", msg: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Namaste Astro Rashmi 🙏\n\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nMessage: ${form.msg}`
    );
    window.open(`https://wa.me/917827908957?text=${text}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const inputStyle = {
    width: "100%",
    background: "rgba(255,255,255,.1)",
    border: "1px solid rgba(255,255,255,.18)",
    borderRadius: 10,
    padding: "10px 14px",
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "1rem",
    color: "#FDEBD0",
    outline: "none",
    backdropFilter: "blur(6px)",
    WebkitBackdropFilter: "blur(6px)",
    transition: "border-color .25s, box-shadow .25s",
  };
  const labelStyle = {
    display: "block",
    fontFamily: "'Cinzel', serif",
    fontSize: ".58rem",
    letterSpacing: "2px",
    textTransform: "uppercase",
    color: "rgba(253,235,208,.55)",
    marginBottom: 5,
  };

  return (
    <section id="contact" className="relative overflow-hidden">
      {/* Full-bleed BG */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1920&q=90"
          alt="Cosmic background"
          className="w-full h-full object-cover"
          style={{ objectPosition: "center 30%" }}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(120deg,rgba(52,6,6,.92) 0%,rgba(18,2,2,.94) 55%,rgba(35,6,10,.88) 100%)" }} />
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(rgba(253,235,208,.022) 1px,transparent 1px)", backgroundSize: "22px 22px" }} />
      </div>
      <DecorDots opacity={0.18} />

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 sm:px-[5%] py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 lg:gap-14 items-center">

          {/* ── LEFT: Content ── */}
          <div className="reveal-l">
            <SectionLabel variant="cream"><Zap size={10} /> Ready to Know Your Destiny?</SectionLabel>

            <h2 className="font-play font-black leading-[1.1] mt-2 mb-3" style={{ fontSize: "clamp(1.8rem,3.5vw,3rem)", color: "#FDEBD0" }}>
              Book Your <span className="shimmer-gold">Consultation</span><br />
              <span style={{ fontSize: "clamp(1rem,2vw,1.6rem)", color: "rgba(253,235,208,.72)", fontStyle: "italic" }}>with Astro Rashmi</span>
            </h2>

            <p className="font-corm leading-[1.85] mb-5" style={{ fontSize: "clamp(.95rem,1.2vw,1.05rem)", color: "rgba(253,235,208,.58)", maxWidth: 400 }}>
              Connect with Astro Rashmi for a personalised Vedic astrology reading. Discover what the universe has planned for you.
            </p>

            {/* Trust items */}
            <div className="flex flex-col gap-2.5 mb-6">
              {[
                [Shield, "100% Confidential", "Your details are never shared."],
                [Clock, "Mon–Sat, 9am–7pm IST", "Flexible consultation slots."],
                [MessageCircle, "Instant WhatsApp Response", "Reply within minutes."],
              ].map(([Icon, title, sub]) => (
                <div key={title} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(184,134,11,.14)", border: "1px solid rgba(184,134,11,.22)" }}>
                    <Icon size={12} color="#D4A017" />
                  </div>
                  <div>
                    <div className="font-cinzel" style={{ fontSize: ".6rem", letterSpacing: "1.5px", color: "rgba(253,235,208,.78)", textTransform: "uppercase" }}>{title}</div>
                    <div className="font-corm" style={{ fontSize: ".82rem", color: "rgba(253,235,208,.38)" }}>{sub}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">{[...Array(5)].map((_, i) => <Star key={i} size={12} fill="#D4A017" color="#D4A017" />)}</div>
              <span className="font-corm italic" style={{ fontSize: ".88rem", color: "rgba(253,235,208,.42)" }}>4.9 / 5 from 1,200+ clients</span>
            </div>
          </div>

          {/* ── RIGHT: Form glass card ── */}
          <div className="reveal-r">
            <div className="rounded-[22px] p-5 sm:p-7"
              style={{
                background: "rgba(255,255,255,.09)",
                backdropFilter: "blur(28px)",
                WebkitBackdropFilter: "blur(28px)",
                border: "1px solid rgba(255,255,255,.16)",
                boxShadow: "0 20px 70px rgba(0,0,0,.38), inset 0 1px 0 rgba(255,255,255,.12)",
              }}>

              <div className="font-play font-bold mb-0.5" style={{ fontSize: "1.25rem", color: "#FDEBD0" }}>Get a Free Consultation</div>
              <p className="font-corm italic mb-5" style={{ fontSize: ".88rem", color: "rgba(253,235,208,.42)" }}>Fill in your details, we'll reach you on WhatsApp</p>

              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                  <div>
                    <label style={labelStyle}>Your Name *</label>
                    <input required type="text" placeholder="Priya Sharma"
                      value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                      style={inputStyle}
                      onFocus={e => { e.target.style.borderColor = "rgba(212,160,23,.5)"; e.target.style.boxShadow = "0 0 0 3px rgba(212,160,23,.1)"; }}
                      onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,.18)"; e.target.style.boxShadow = "none"; }}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Phone / WhatsApp *</label>
                    <input required type="tel" placeholder="+91 7827908957"
                      value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                      style={inputStyle}
                      onFocus={e => { e.target.style.borderColor = "rgba(212,160,23,.5)"; e.target.style.boxShadow = "0 0 0 3px rgba(212,160,23,.1)"; }}
                      onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,.18)"; e.target.style.boxShadow = "none"; }}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label style={labelStyle}>Service Needed</label>
                  <select value={form.service} onChange={e => setForm(p => ({ ...p, service: e.target.value }))}
                    style={{ ...inputStyle, appearance: "none", cursor: "pointer" }}
                    onFocus={e => { e.target.style.borderColor = "rgba(212,160,23,.5)"; e.target.style.boxShadow = "0 0 0 3px rgba(212,160,23,.1)"; }}
                    onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,.18)"; e.target.style.boxShadow = "none"; }}>
                    <option value="" style={{ background: "#2C1810" }}>Select a service…</option>
                    {["Kundli Reading", "Love & Relationship", "Marriage Consultation", "Career & Business", "Astrology Remedies", "Financial Guidance"].map(o => (
                      <option key={o} value={o} style={{ background: "#2C1810" }}>{o}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-5">
                  <label style={labelStyle}>Your Question (optional)</label>
                  <textarea rows={2} placeholder="Share what you'd like guidance on…"
                    value={form.msg} onChange={e => setForm(p => ({ ...p, msg: e.target.value }))}
                    style={{ ...inputStyle, resize: "none" }}
                    onFocus={e => { e.target.style.borderColor = "rgba(212,160,23,.5)"; e.target.style.boxShadow = "0 0 0 3px rgba(212,160,23,.1)"; }}
                    onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,.18)"; e.target.style.boxShadow = "none"; }}
                  />
                </div>

                <button type="submit"
                  className="w-full flex items-center justify-center gap-2.5 rounded-full font-cinzel font-semibold tracking-[1.5px] text-[.72rem] py-[13px] transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02]"
                  style={{ background: "linear-gradient(135deg,#D4A017,#8B6914)", color: "#fff", boxShadow: "0 6px 24px rgba(184,134,11,.38)", border: "none", cursor: "pointer" }}>
                  {sent ? "✅ Message Sent!" : <><MessageCircle size={14} /> Send on WhatsApp</>}
                </button>
              </form>

              <p className="font-corm text-center mt-3" style={{ fontSize: ".78rem", color: "rgba(253,235,208,.28)" }}>
                🔒 Your information is safe with us
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

/* ═══════════════════ ROOT ═══════════════════ */
export default function AstroKundliBhagya() {
  useGlobalStyles();
  useReveal();
  return (
    <div style={{ background: "#FAF7F2", color: "#2C1810", overflowX: "hidden" }}>
      <Navbar />
      <Hero />
      <Ticker />
      <Features />
      <StatsSection />
      <Services />
      <Horoscopes />
      <Astrologer />
      <Testimonials />
      <CTA />
      <Footer />

      {/* WhatsApp FAB */}
      <a href={WA} target="_blank" rel="noopener noreferrer"
        className="fixed bottom-7 right-7 z-50 w-[58px] h-[58px] rounded-full flex items-center justify-center text-[26px] transition-all duration-300 hover:scale-110 hover:-translate-y-1"
        style={{ background: "linear-gradient(135deg,#25d366,#128c7e)", boxShadow: "0 8px 28px rgba(37,211,102,.4)" }}
        title="Chat on WhatsApp">
        💬
      </a>
    </div>
  );
}