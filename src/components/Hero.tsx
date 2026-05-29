import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Navbar from "./Navbar";
import HlsVideo from "./HlsVideo";

const HLS_SRC =
  "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

const SPECIALIZATIONS = [
  "Conversational AI",
  "LLM Systems",
  "AI Agents",
  "ML Pipelines",
];

export default function Hero() {
  const [specIndex, setSpecIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setSpecIndex((i) => (i + 1) % SPECIALIZATIONS.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({ ease: "power3.out" })
        .fromTo(
          ".name-reveal",
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 1.2, delay: 0.1 }
        )
        .fromTo(
          ".blur-in",
          { opacity: 0, filter: "blur(10px)", y: 20 },
          {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            duration: 1,
            stagger: 0.12,
            delay: 0.2,
          },
          "<"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background video */}
      <div className="absolute inset-0 overflow-hidden">
        <HlsVideo
          src={HLS_SRC}
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <Navbar />

      {/* Hero content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Availability badge */}
        <div className="blur-in inline-flex items-center gap-2 rounded-full border border-stroke/60 bg-surface/40 backdrop-blur-sm px-4 py-1.5 mb-10">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
          </span>
          <span className="text-xs text-muted uppercase tracking-[0.25em]">
            Available for consulting
          </span>
        </div>

        {/* Name */}
        <h1 className="name-reveal text-6xl md:text-8xl lg:text-9xl font-display italic leading-[0.9] tracking-tight text-text-primary mb-6">
          Youssef Jaafar
        </h1>

        {/* Specialization cycling line */}
        <p className="blur-in text-base md:text-xl text-muted mb-5 h-8 flex items-center justify-center gap-2">
          Senior AI/ML Engineer —{" "}
          <span
            key={specIndex}
            className="font-display italic text-text-primary animate-role-fade-in inline-block"
          >
            {SPECIALIZATIONS[specIndex]}
          </span>
        </p>

        {/* Description */}
        <p className="blur-in text-sm md:text-base text-muted max-w-xl mx-auto mb-12 leading-relaxed">
          I design and ship production-grade AI systems — from fine-tuned LLMs
          to multi-agent pipelines — with a focus on reliability, performance,
          and measurable business impact.
        </p>

        {/* CTAs */}
        <div className="blur-in inline-flex gap-4 flex-wrap justify-center">
          <CTAButton variant="solid" href="#work">
            View My Work
          </CTAButton>
          <CTAButton variant="outlined" href="#contact">
            Let's Talk ↗
          </CTAButton>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-xs text-muted uppercase tracking-[0.2em]">
          SCROLL
        </span>
        <div className="relative w-px h-10 bg-stroke overflow-hidden">
          <div className="absolute inset-0 w-full accent-gradient animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}

function CTAButton({
  variant,
  href,
  children,
}: {
  variant: "solid" | "outlined";
  href: string;
  children: React.ReactNode;
}) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = href.startsWith("#") ? document.querySelector(href) : null;
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (variant === "solid") {
    return (
      <a
        href={href}
        onClick={handleClick}
        className="relative group rounded-full text-sm px-7 py-3.5 bg-text-primary text-bg font-medium hover:scale-105 transition-all duration-200 focus:outline-none"
      >
        <span className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 accent-gradient -z-10" />
        <span className="relative z-10">{children}</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      onClick={handleClick}
      className="relative group rounded-full text-sm px-7 py-3.5 border border-stroke/70 bg-surface/30 backdrop-blur-sm text-text-primary font-medium hover:scale-105 hover:border-transparent transition-all duration-200 focus:outline-none"
    >
      <span className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 accent-gradient -z-10" />
      <span className="relative z-10">{children}</span>
    </a>
  );
}
