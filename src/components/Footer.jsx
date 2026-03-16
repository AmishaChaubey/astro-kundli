import { Phone, Mail, MapPin, Instagram, Facebook, Youtube, Twitter, MessageCircle, ArrowRight } from "lucide-react";

const WA = "https://wa.me/917827908957?text=Namaste%20Astro%20Rashmi%2C%20I%20would%20like%20to%20book%20a%20consultation.";

const NAV_LINKS = [
  { href: "#home",         label: "Home" },
  { href: "#about",        label: "About" },
  { href: "#services",     label: "Services" },
  { href: "#horoscopes",   label: "Horoscopes" },
  { href: "#astrologer",   label: "Astrologer" },
  { href: "#testimonials", label: "Testimonials" },
];

const SERVICES_LIST = [
  "Kundli Reading", "Love & Relationship", "Marriage Consultation",
  "Career & Business", "Astrology Remedies", "Financial Guidance",
];

const SOCIAL = [
  { Icon: Instagram, label: "Instagram" },
  { Icon: Facebook,  label: "Facebook" },
  { Icon: Youtube,   label: "YouTube" },
  { Icon: Twitter,   label: "Twitter" },
];

const CONTACT = [
  { icon: Phone,  text: "+91 7827908957",            href: "tel:+917827908957" },
  { icon: Mail,   text: "info@astrokundlibhagya.com", href: "mailto:info@astrokundlibhagya.com" },
  { icon: MapPin, text: "Shop No-26,Sec-8,R.K Puram, New Delhi, India", href: "#" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#F0E6D6", borderTop: "1px solid rgba(139,26,26,0.15)" }}>
      {/* Top accent stripe */}
      <div style={{ height: "3px", background: "linear-gradient(90deg, #8B1A1A, #B8860B, #8B1A1A, #6B1010)" }} />

      <div className="max-w-[1320px] mx-auto px-[5%] pt-16 pb-8">

        {/* Main grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 mb-14">

          {/* Brand column — wider */}
          <div className="lg:col-span-4">
            <a href="#home" className="flex items-center gap-3 mb-5 group" style={{ textDecoration: "none" }}>
       
              <div>
                <div className="font-cinzel font-bold leading-none" style={{ fontSize: ".84rem", letterSpacing: "2.5px", color: "#2C1810" }}>
                  ASTRO KUNDLI  Bhagya
                </div>
              
              </div>
            </a>

            <p className="font-corm leading-[1.9] mb-6" style={{ fontSize: ".95rem", color: "rgba(44,24,16,0.65)", maxWidth: "300px" }}>
              Your trusted guide for Vedic astrology, Kundli readings, and personalised cosmic guidance. Illuminating destinies since <strong style={{ color: "#8B1A1A" }}>2015</strong>.
            </p>

            {/* Social icons */}
            <div className="flex gap-2.5 mb-7">
              {SOCIAL.map(({ Icon, label }) => (
                <a
                  key={label}
                  href={WA}
                  title={label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  style={{
                    background: "#FAF7F2",
                    border: "1px solid rgba(139,26,26,0.15)",
                    color: "#8B1A1A",
                    boxShadow: "0 2px 10px rgba(139,26,26,0.07)",
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-cinzel text-[.7rem] tracking-[1.5px] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:scale-105"
              style={{
                background: "linear-gradient(135deg,#25d366,#128c7e)",
                color: "#fff",
                textDecoration: "none",
                boxShadow: "0 6px 20px rgba(37,211,102,0.3)",
              }}
            >
              <MessageCircle size={13} /> WhatsApp Us
            </a>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <div className="font-cinzel font-semibold mb-6 text-[.72rem] tracking-[2.5px] uppercase flex items-center gap-2" style={{ color: "#2C1810" }}>
              <span style={{ display: "inline-block", width: "20px", height: "1.5px", background: "#8B1A1A", verticalAlign: "middle" }} />
              Services
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {SERVICES_LIST.map((l) => (
                <li key={l} className="mb-2">
                  <a
                    href={WA}
                    className="group flex items-center gap-2 transition-all duration-300 hover:gap-3"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: ".95rem",
                      color: "rgba(44,24,16,0.6)",
                      textDecoration: "none",
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = "#8B1A1A"}
                    onMouseLeave={e => e.currentTarget.style.color = "rgba(44,24,16,0.6)"}
                  >
                    <span style={{ color: "rgba(139,26,26,0.3)", fontSize: "10px", flexShrink: 0 }}>›</span>
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <div className="font-cinzel font-semibold mb-6 text-[.72rem] tracking-[2.5px] uppercase flex items-center gap-2" style={{ color: "#2C1810" }}>
              <span style={{ display: "inline-block", width: "20px", height: "1.5px", background: "#8B1A1A", verticalAlign: "middle" }} />
              Quick Links
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {NAV_LINKS.map((l) => (
                <li key={l.href} className="mb-2">
                  <a
                    href={l.href}
                    className="flex items-center gap-2 transition-all duration-300 hover:gap-3"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: ".95rem",
                      color: "rgba(44,24,16,0.6)",
                      textDecoration: "none",
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = "#8B1A1A"}
                    onMouseLeave={e => e.currentTarget.style.color = "rgba(44,24,16,0.6)"}
                  >
                    <span style={{ color: "rgba(139,26,26,0.3)", fontSize: "10px" }}>›</span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <div className="font-cinzel font-semibold mb-6 text-[.72rem] tracking-[2.5px] uppercase flex items-center gap-2" style={{ color: "#2C1810" }}>
              <span style={{ display: "inline-block", width: "20px", height: "1.5px", background: "#8B1A1A", verticalAlign: "middle" }} />
              Contact
            </div>

            <div className="space-y-3 mb-6">
              {CONTACT.map(({ icon: Icon, text, href }) => (
                <a
                  key={text}
                  href={href}
                  className="flex items-start gap-3 group"
                  style={{ textDecoration: "none" }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-300 group-hover:scale-110"
                    style={{ background: "rgba(139,26,26,0.08)", border: "1px solid rgba(139,26,26,0.15)" }}
                  >
                    <Icon size={13} style={{ color: "#8B1A1A" }} />
                  </div>
                  <span
                    className="font-corm transition-colors duration-300"
                    style={{ fontSize: ".92rem", color: "rgba(44,24,16,0.6)", lineHeight: "1.5", paddingTop: "4px" }}
                  >
                    {text}
                  </span>
                </a>
              ))}
            </div>

            {/* Hours */}
            <div
              className="rounded-[14px] p-4"
              style={{ background: "rgba(139,26,26,0.05)", border: "1px solid rgba(139,26,26,0.1)" }}
            >
              <div className="font-cinzel text-[.62rem] tracking-[2px] uppercase mb-2" style={{ color: "#8B1A1A" }}>
                🕘 Consultation Hours
              </div>
              <div className="font-corm" style={{ fontSize: ".88rem", color: "rgba(44,24,16,0.65)", lineHeight: "1.7" }}>
                Monday – Saturday<br />
                <strong style={{ color: "#2C1810" }}>9:00 AM – 7:00 PM IST</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Divider with ornament */}
        <div className="relative flex items-center gap-4 mb-7">
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(to right, transparent, rgba(139,26,26,0.2))" }} />
          <span style={{ color: "rgba(139,26,26,0.35)", fontSize: "14px" }}>☉</span>
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(to left, transparent, rgba(139,26,26,0.2))" }} />
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-corm text-center" style={{ fontSize: ".85rem", color: "rgba(44,24,16,0.4)" }}>
            © 2025 Astro Kundli Bhagya. All rights reserved. Made with ♥ in India.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Disclaimer"].map((l, i) => (
              <a
                key={l}
                href={WA}
                className="font-corm transition-colors duration-300"
                style={{ fontSize: ".85rem", color: "rgba(44,24,16,0.4)", textDecoration: "none" }}
                onMouseEnter={e => e.currentTarget.style.color = "#8B1A1A"}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(44,24,16,0.4)"}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}