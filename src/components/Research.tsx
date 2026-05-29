import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const EXPERIMENTS = [
  {
    id: 1,
    title: "Adaptive RAG Router",
    desc: "Dynamic query routing between sparse and dense retrieval based on semantic complexity scores.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
    tag: "Retrieval",
    col: 0,
  },
  {
    id: 2,
    title: "Latency-Aware Streaming",
    desc: "Token-level streaming with backpressure control for responsive LLM UIs at any load.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
    tag: "Infrastructure",
    col: 1,
  },
  {
    id: 3,
    title: "Self-Correcting Agents",
    desc: "Agents that detect their own reasoning failures and re-plan without human intervention.",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
    tag: "Agents",
    col: 0,
  },
  {
    id: 4,
    title: "Hallucination Classifier",
    desc: "Fine-tuned discriminator model that flags factual inconsistencies in LLM outputs with 94% F1.",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80",
    tag: "Safety",
    col: 1,
  },
  {
    id: 5,
    title: "Persona-Anchored RLHF",
    desc: "Reward modeling technique that anchors tone and brand voice into alignment training.",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&q=80",
    tag: "Training",
    col: 0,
  },
  {
    id: 6,
    title: "Multi-modal Dialog",
    desc: "Vision-language dialog system for document understanding in enterprise workflows.",
    image: "https://images.unsplash.com/photo-1676299081847-824916de030a?w=600&q=80",
    tag: "Multimodal",
    col: 1,
  },
];

export default function Research() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const col0Ref = useRef<HTMLDivElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<(typeof EXPERIMENTS)[0] | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: contentRef.current,
        pinSpacing: false,
      });

      gsap.to(col0Ref.current, {
        y: "-20%",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      gsap.to(col1Ref.current, {
        y: "12%",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const col0 = EXPERIMENTS.filter((e) => e.col === 0);
  const col1 = EXPERIMENTS.filter((e) => e.col === 1);

  return (
    <section
      id="research"
      ref={sectionRef}
      className="relative min-h-[300vh] bg-bg overflow-hidden"
    >
      {/* Pinned center */}
      <div
        ref={contentRef}
        className="relative z-10 h-screen flex items-center justify-center text-center px-6"
      >
        <div>
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Research & Experiments</span>
            <span className="w-8 h-px bg-stroke" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-body font-light text-text-primary leading-tight mb-4">
            Things I build{" "}
            <em className="font-display italic not-italic">out of curiosity</em>
          </h2>
          <p className="text-muted text-sm md:text-base max-w-sm mx-auto mb-8">
            Side experiments, prototypes, and proofs-of-concept that push the edges of what production AI can do.
          </p>
          <a
            href="https://github.com/youssefjaafar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full text-sm px-6 py-3 border border-stroke text-muted hover:text-text-primary hover:border-text-primary/30 transition-colors duration-200"
          >
            Explore on GitHub ↗
          </a>
        </div>
      </div>

      {/* Parallax columns */}
      <div className="absolute inset-0 pointer-events-none z-20">
        <div className="relative h-full max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-2 gap-12 md:gap-32 h-full">
            <div ref={col0Ref} className="flex flex-col gap-6 pt-24 pointer-events-auto">
              {col0.map((item) => (
                <ResearchCard key={item.id} item={item} onClick={() => setLightbox(item)} />
              ))}
            </div>
            <div ref={col1Ref} className="flex flex-col gap-6 pt-[65vh] pointer-events-auto">
              {col1.map((item) => (
                <ResearchCard key={item.id} item={item} onClick={() => setLightbox(item)} />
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
            <motion.div
              className="max-w-lg w-full bg-surface border border-stroke rounded-3xl overflow-hidden"
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={lightbox.image} alt={lightbox.title} className="w-full h-56 object-cover" />
              <div className="p-6">
                <span className="text-[10px] px-2 py-0.5 rounded-full border border-stroke/50 text-muted/70 mb-3 inline-block">
                  {lightbox.tag}
                </span>
                <h3 className="text-xl font-medium text-text-primary mb-2">{lightbox.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{lightbox.desc}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ResearchCard({
  item,
  onClick,
}: {
  item: (typeof EXPERIMENTS)[0];
  onClick: () => void;
}) {
  return (
    <motion.div
      className="group relative rounded-2xl overflow-hidden cursor-pointer border border-stroke/30 hover:border-stroke/70 transition-colors duration-300"
      style={{ rotate: item.col === 0 ? -1 : 1 }}
      whileHover={{ rotate: 0, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
    >
      <img
        src={item.image}
        alt={item.title}
        className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <span className="text-[10px] px-2 py-0.5 rounded-full border border-stroke/40 text-muted/70 bg-bg/60 mb-2 inline-block">
          {item.tag}
        </span>
        <p className="text-sm font-medium text-text-primary">{item.title}</p>
      </div>
    </motion.div>
  );
}
