import { useEffect, useState } from "react";

const NAV_LINKS = ["Home", "Work", "Resume"];

const SECTION_MAP: Record<string, string> = {
  Home: "hero",
  Work: "works",
  Resume: "stats",
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (label: string) => {
    setActive(label);
    const id = SECTION_MAP[label];
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-none">
      <div
        className={`pointer-events-auto inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface px-2 py-2 transition-shadow duration-300 ${
          scrolled ? "shadow-md shadow-black/20" : ""
        }`}
      >
        {/* Logo */}
        <button
          onClick={() => scrollTo("Home")}
          className="relative w-9 h-9 rounded-full group flex items-center justify-center focus:outline-none"
          style={{ padding: 2 }}
        >
          <span
            className="absolute inset-0 rounded-full transition-all duration-300"
            style={{
              background:
                "linear-gradient(90deg, #89aacc 0%, #4e85bf 100%)",
            }}
          />
          <span
            className="absolute inset-0 rounded-full transition-all duration-300 group-hover:inset-[-2px]"
            style={{
              background:
                "linear-gradient(270deg, #89aacc 0%, #4e85bf 100%)",
              opacity: 0,
            }}
          />
          <span className="relative w-full h-full rounded-full bg-bg flex items-center justify-center z-10 group-hover:scale-110 transition-transform duration-200">
            <span className="font-display italic text-[13px] text-text-primary leading-none">
              JA
            </span>
          </span>
        </button>

        {/* Divider */}
        <span className="hidden sm:block w-px h-5 bg-stroke mx-1" />

        {/* Nav links */}
        {NAV_LINKS.map((link) => (
          <button
            key={link}
            onClick={() => scrollTo(link)}
            className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-colors duration-200 ${
              active === link
                ? "text-text-primary bg-stroke/50"
                : "text-muted hover:text-text-primary hover:bg-stroke/50"
            }`}
          >
            {link}
          </button>
        ))}

        {/* Divider */}
        <span className="hidden sm:block w-px h-5 bg-stroke mx-1" />

        {/* Say hi button */}
        <a
          href="mailto:hello@michaelsmith.com"
          className="relative group rounded-full text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 text-text-primary focus:outline-none"
        >
          <span className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 accent-gradient" />
          <span className="relative z-10 flex items-center gap-1 bg-surface rounded-full px-3 py-1.5 backdrop-blur-md">
            Say hi <span>↗</span>
          </span>
        </a>
      </div>
    </nav>
  );
}
