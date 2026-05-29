import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80",
    title: "Neon Drift",
    col: 0,
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=600&q=80",
    title: "Fluid Forms",
    col: 1,
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=600&q=80",
    title: "Abstract Planes",
    col: 0,
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1622737133809-d95047b9e673?w=600&q=80",
    title: "Liquid Chrome",
    col: 1,
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=600&q=80",
    title: "Gradient Study",
    col: 0,
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1604079628040-94301bb21b91?w=600&q=80",
    title: "Digital Bloom",
    col: 1,
  },
];

export default function Explorations() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const col0Ref = useRef<HTMLDivElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pin the center content
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: contentRef.current,
        pinSpacing: false,
      });

      // Parallax columns
      gsap.to(col0Ref.current, {
        y: "-25%",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(col1Ref.current, {
        y: "15%",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const col0Items = ITEMS.filter((i) => i.col === 0);
  const col1Items = ITEMS.filter((i) => i.col === 1);

  return (
    <section
      id="explorations"
      ref={sectionRef}
      className="relative min-h-[300vh] bg-bg overflow-hidden"
    >
      {/* Layer 1: Pinned center content */}
      <div
        ref={contentRef}
        className="relative z-10 h-screen flex items-center justify-center text-center px-6"
      >
        <div>
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">
              Explorations
            </span>
            <span className="w-8 h-px bg-stroke" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-body font-light text-text-primary leading-tight mb-4">
            Visual{" "}
            <em className="font-display italic not-italic">playground</em>
          </h2>
          <p className="text-muted text-sm md:text-base max-w-sm mx-auto mb-8">
            Experiments in color, form, and motion — no brief, no client, just
            curiosity.
          </p>
          <a
            href="https://dribbble.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full text-sm px-6 py-3 border border-stroke text-muted hover:text-text-primary hover:border-text-primary/30 transition-colors duration-200"
          >
            View on Dribbble ↗
          </a>
        </div>
      </div>

      {/* Layer 2: Parallax columns */}
      <div className="absolute inset-0 pointer-events-none z-20">
        <div className="relative h-full max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-2 gap-12 md:gap-40 h-full">
            {/* Column 0 */}
            <div
              ref={col0Ref}
              className="flex flex-col gap-8 pt-24 pointer-events-auto"
            >
              {col0Items.map((item) => (
                <ExplorationCard
                  key={item.id}
                  item={item}
                  onClick={() => setLightbox(item.image)}
                />
              ))}
            </div>

            {/* Column 1 */}
            <div
              ref={col1Ref}
              className="flex flex-col gap-8 pt-[60vh] pointer-events-auto"
            >
              {col1Items.map((item) => (
                <ExplorationCard
                  key={item.id}
                  item={item}
                  onClick={() => setLightbox(item.image)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[9998] bg-black/90 flex items-center justify-center p-8 cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.img
              src={lightbox}
              alt="Exploration"
              className="max-w-full max-h-full object-contain rounded-2xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ExplorationCard({
  item,
  onClick,
}: {
  item: (typeof ITEMS)[0];
  onClick: () => void;
}) {
  return (
    <motion.div
      className="group relative aspect-square max-w-[320px] rounded-2xl overflow-hidden cursor-pointer"
      style={{
        rotate: item.col === 0 ? -1.5 : 1.5,
      }}
      whileHover={{ rotate: 0, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
    >
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-bg/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
        <span className="text-sm font-medium text-text-primary">
          {item.title}
        </span>
      </div>
    </motion.div>
  );
}
