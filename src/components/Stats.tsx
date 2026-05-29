import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
  { value: 6, suffix: "+", label: "Years in AI/ML" },
  { value: 40, suffix: "+", label: "Models Deployed" },
  { value: 500, suffix: "M+", label: "Inferences Served" },
];

const LOGOS = [
  "OpenAI", "Anthropic", "LangChain", "Hugging Face",
  "Pinecone", "Weaviate", "MLflow", "AWS", "GCP", "PyTorch",
];

function AnimatedNumber({
  value,
  suffix,
  inView,
}: {
  value: number;
  suffix: string;
  inView: boolean;
}) {
  const [display, setDisplay] = useState(0);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(0);
  const DURATION = 1800;

  useEffect(() => {
    if (!inView) return;
    startRef.current = 0;

    const animate = (ts: number) => {
      if (!startRef.current) startRef.current = ts;
      const elapsed = ts - startRef.current;
      const progress = Math.min(elapsed / DURATION, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [inView, value]);

  return (
    <span className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="stats" ref={ref} className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="w-full h-px bg-stroke mb-16 md:mb-20" />

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-8 mb-20 md:mb-28">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center sm:text-left"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="text-6xl md:text-7xl lg:text-8xl font-display italic text-text-primary leading-none mb-3">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} inView={inView} />
              </div>
              <p className="text-sm text-muted uppercase tracking-[0.2em]">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Tech logo strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p className="text-xs text-muted/50 uppercase tracking-[0.25em] text-center mb-8">
            Ecosystems I work in daily
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {LOGOS.map((logo) => (
              <span
                key={logo}
                className="text-sm px-4 py-2 rounded-full border border-stroke/40 text-muted/60 hover:text-muted hover:border-stroke/70 transition-colors duration-200 cursor-default"
              >
                {logo}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="w-full h-px bg-stroke mt-16 md:mt-20" />
      </div>
    </section>
  );
}
