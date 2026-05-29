import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HlsVideo from "./HlsVideo";

gsap.registerPlugin(ScrollTrigger);

const HLS_SRC =
  "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

const MARQUEE_TEXT = "BUILDING THE FUTURE • ";

const SOCIALS = [
  { label: "Twitter", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Dribbble", href: "#" },
  { label: "GitHub", href: "#" },
];

export default function Contact() {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden"
    >
      {/* Background video */}
      <div className="relative mb-12 md:mb-16 rounded-3xl mx-6 md:mx-10 lg:mx-16 overflow-hidden h-[360px] md:h-[480px]">
        <HlsVideo
          src={HLS_SRC}
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2"
          style={{ transform: "translate(-50%, -50%) scaleY(-1)" }}
        />
        <div className="absolute inset-0 bg-black/60" />

        {/* CTA overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="text-xs text-muted uppercase tracking-[0.3em] mb-4">
            Let's work together
          </p>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-display italic text-text-primary mb-8 leading-tight">
            Get in touch
          </h2>
          <a
            href="mailto:hello@michaelsmith.com"
            className="relative group rounded-full text-sm md:text-base px-8 py-4 border border-white/20 text-text-primary hover:border-transparent transition-all duration-200 hover:scale-105 focus:outline-none"
          >
            <span className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 accent-gradient -z-10" />
            <span className="relative z-10 bg-surface/50 backdrop-blur-md rounded-full px-8 py-4 -mx-8 -my-4">
              hello@michaelsmith.com ↗
            </span>
          </a>
        </div>
      </div>

      {/* GSAP Marquee */}
      <div className="overflow-hidden py-6 border-y border-stroke/30 mb-12">
        <div ref={marqueeRef} className="flex whitespace-nowrap will-change-transform">
          {Array.from({ length: 20 }).map((_, i) => (
            <span
              key={i}
              className="text-3xl md:text-5xl font-display italic text-muted/30 flex-shrink-0 pr-8"
            >
              {MARQUEE_TEXT}
            </span>
          ))}
        </div>
      </div>

      {/* Footer bar */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Social links */}
          <div className="flex items-center gap-6">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="text-sm text-muted hover:text-text-primary transition-colors duration-200"
              >
                {s.label}
              </a>
            ))}
          </div>

          {/* Availability badge */}
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            <span className="text-xs text-muted">Available for projects</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-stroke/30 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="text-xs text-muted">
            © 2026 Michael Smith. All rights reserved.
          </span>
          <span className="text-xs text-muted">
            Designed & built with care
          </span>
        </div>
      </div>
    </footer>
  );
}
