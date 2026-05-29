import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Work", id: "work" },
  { label: "Services", id: "services" },
  { label: "About", id: "about" },
  { label: "Journal", id: "journal" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setActive(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-none">
      <div
        className={`pointer-events-auto inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface/80 px-2 py-2 transition-shadow duration-300 ${
          scrolled ? "shadow-lg shadow-black/30" : ""
        }`}
      >
        {/* Logo */}
        <button
          onClick={() => scrollTo("hero")}
          className="relative w-9 h-9 rounded-full group flex items-center justify-center focus:outline-none"
          style={{ padding: 2 }}
          aria-label="Home"
        >
          <span
            className="absolute inset-0 rounded-full"
            style={{ background: "linear-gradient(90deg, #89aacc 0%, #4e85bf 100%)" }}
          />
          <span className="relative w-full h-full rounded-full bg-bg flex items-center justify-center z-10 group-hover:scale-110 transition-transform duration-200">
            <span className="font-display italic text-[12px] text-text-primary leading-none">
              YJ
            </span>
          </span>
        </button>

        <span className="hidden sm:block w-px h-5 bg-stroke mx-1" />

        {NAV_LINKS.map((link) => (
          <button
            key={link.id}
            onClick={() => scrollTo(link.id)}
            className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-colors duration-200 ${
              active === link.id
                ? "text-text-primary bg-stroke/50"
                : "text-muted hover:text-text-primary hover:bg-stroke/50"
            }`}
          >
            {link.label}
          </button>
        ))}

        <span className="hidden sm:block w-px h-5 bg-stroke mx-1" />

        <a
          href="mailto:youssefjaafar2k@gmail.com"
          className="relative group rounded-full text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 text-text-primary focus:outline-none"
        >
          <span className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 accent-gradient" />
          <span className="relative z-10 flex items-center gap-1 bg-surface rounded-full px-3 py-1.5 backdrop-blur-md">
            Hire me ↗
          </span>
        </a>
      </div>
    </nav>
  );
}
