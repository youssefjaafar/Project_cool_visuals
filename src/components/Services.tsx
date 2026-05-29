import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const SERVICES = [
  {
    number: "01",
    title: "LLM Engineering & Fine-tuning",
    desc: "Custom model training, instruction tuning, RLHF/DPO alignment, and evaluation frameworks. I take foundation models from off-the-shelf to production-ready for your specific domain.",
    tags: ["Fine-tuning", "RLHF", "DPO", "Evals", "Quantization"],
  },
  {
    number: "02",
    title: "Conversational AI Systems",
    desc: "End-to-end design and deployment of chatbots, voice assistants, and dialog systems. From intent architecture to context management and fallback strategies.",
    tags: ["Dialog Management", "NLU", "Voice AI", "Multi-turn"],
  },
  {
    number: "03",
    title: "RAG & Knowledge Systems",
    desc: "Production RAG pipelines with hybrid search, re-ranking, and hallucination mitigation. I design retrieval systems that actually surface the right information, every time.",
    tags: ["RAG", "Vector DBs", "Hybrid Search", "Re-ranking"],
  },
  {
    number: "04",
    title: "AI Agent Architecture",
    desc: "Multi-agent system design, tool-use frameworks, planning loops, and memory systems. I architect agents that are reliable enough to trust with real workflows.",
    tags: ["Agents", "Tool Use", "Planning", "Multi-agent"],
  },
  {
    number: "05",
    title: "MLOps & AI Infrastructure",
    desc: "Model serving, monitoring, A/B testing for ML, and CI/CD pipelines for AI systems. I ensure your models degrade gracefully and improve continuously.",
    tags: ["Model Serving", "Monitoring", "MLflow", "Kubernetes"],
  },
  {
    number: "06",
    title: "AI Strategy & Advisory",
    desc: "Technical roadmapping, AI readiness assessments, vendor evaluation, and build-vs-buy decisions. I help leadership teams make confident, informed AI investments.",
    tags: ["Strategy", "Roadmapping", "Architecture Review"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" ref={ref} className="bg-bg py-20 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          className="mb-14 md:mb-20"
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Services</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-body font-light text-text-primary leading-tight max-w-xl">
              What I{" "}
              <em className="font-display italic not-italic">can do for you</em>
            </h2>
            <p className="text-muted text-sm md:text-base max-w-xs leading-relaxed">
              From research to production — I cover the full lifecycle of enterprise AI development.
            </p>
          </div>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-stroke/30">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.number}
              className="group bg-bg hover:bg-surface p-8 transition-colors duration-300 cursor-default"
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ delay: i * 0.07 }}
            >
              <span className="text-xs text-muted/50 font-mono mb-5 block">
                {service.number}
              </span>
              <h3 className="text-base md:text-lg font-medium text-text-primary mb-3 leading-snug group-hover:text-text-primary transition-colors duration-200">
                {service.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed mb-6">
                {service.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-full border border-stroke/60 text-muted/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA row */}
        <motion.div
          className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 pt-10 border-t border-stroke/30"
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          transition={{ delay: 0.45 }}
        >
          <p className="text-muted text-sm max-w-md">
            Not sure which service fits? Let's have a 30-minute discovery call and figure out the right approach together.
          </p>
          <a
            href="mailto:youssefjaafar2k@gmail.com"
            className="relative group inline-flex items-center gap-2 rounded-full text-sm px-7 py-3.5 border border-stroke text-text-primary hover:border-transparent hover:scale-105 transition-all duration-200 flex-shrink-0 focus:outline-none"
          >
            <span className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 accent-gradient -z-10" />
            <span className="relative z-10">Book a call ↗</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
