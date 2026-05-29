import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const TRAITS = [
  {
    icon: "⚙️",
    label: "Systems thinker",
    desc: "I architect end-to-end AI systems, not just models — from data pipelines to serving infrastructure.",
  },
  {
    icon: "🎯",
    label: "Impact-driven",
    desc: "Every system I build is measured by business outcomes, not benchmark scores.",
  },
  {
    icon: "🤝",
    label: "Collaborative",
    desc: "I work closely with product, engineering, and leadership to align AI capabilities with real goals.",
  },
  {
    icon: "🔬",
    label: "Research-aware",
    desc: "I stay current with the latest papers and translate cutting-edge research into production-ready tools.",
  },
];

const TIMELINE = [
  { year: "2024–Now", role: "Senior AI/ML Engineer", org: "Independent / Consulting" },
  { year: "2022–2024", role: "AI Engineer", org: "Enterprise AI Studio" },
  { year: "2020–2022", role: "ML Engineer", org: "AI-first SaaS startup" },
  { year: "2018–2020", role: "Data Scientist", org: "Analytics consultancy" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="bg-bg py-20 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: bio */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">About</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-body font-light text-text-primary leading-tight mb-8">
              I build AI systems{" "}
              <em className="font-display italic not-italic">
                that work in the real world
              </em>
            </h2>

            <div className="space-y-5 text-muted text-sm md:text-base leading-relaxed">
              <p>
                I'm Youssef Jaafar — a Senior AI/ML Engineer specializing in Conversational AI and Large Language Model systems. I've spent the last 6+ years turning research breakthroughs into production products that people actually use.
              </p>
              <p>
                My work spans the full stack of AI engineering: dataset curation, model fine-tuning, retrieval-augmented generation, multi-agent architecture, and the deployment infrastructure that keeps it all running at scale. I care as much about a clean API as I do about a clean loss curve.
              </p>
              <p>
                I thrive at the intersection of deep technical work and business clarity — translating what AI can do into what a team should actually build. If you need someone who can sit in a product review on Monday and push a model to production on Friday, let's talk.
              </p>
            </div>

            <div className="mt-10">
              <a
                href="mailto:youssefjaafar2k@gmail.com"
                className="inline-flex items-center gap-2 text-sm text-text-primary border-b border-stroke/50 hover:border-text-primary/50 pb-0.5 transition-colors duration-200"
              >
                youssefjaafar2k@gmail.com ↗
              </a>
            </div>
          </motion.div>

          {/* Right: traits + timeline */}
          <div className="space-y-12">
            {/* Traits */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ delay: 0.15 }}
            >
              {TRAITS.map((t) => (
                <div
                  key={t.label}
                  className="p-5 bg-surface border border-stroke rounded-2xl hover:border-stroke/80 transition-colors duration-200"
                >
                  <span className="text-xl mb-3 block">{t.icon}</span>
                  <p className="text-sm font-medium text-text-primary mb-1">{t.label}</p>
                  <p className="text-xs text-muted leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </motion.div>

            {/* Timeline */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ delay: 0.25 }}
            >
              <p className="text-xs text-muted uppercase tracking-[0.25em] mb-5">Experience</p>
              <div className="space-y-4">
                {TIMELINE.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-6 py-4 border-b border-stroke/40 last:border-0"
                  >
                    <span className="text-xs text-muted tabular-nums flex-shrink-0 w-24 pt-0.5">
                      {item.year}
                    </span>
                    <div>
                      <p className="text-sm text-text-primary font-medium">{item.role}</p>
                      <p className="text-xs text-muted mt-0.5">{item.org}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
