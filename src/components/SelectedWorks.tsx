import { motion } from "framer-motion";

const PROJECTS = [
  {
    id: 1,
    title: "NeuralConverse",
    subtitle: "Enterprise Conversational AI Platform",
    desc: "Multi-turn dialog system serving 2M+ monthly conversations. Built on domain-adapted LLMs with real-time RAG, sub-200ms latency, and automatic fallback routing.",
    tags: ["LLM", "RAG", "FastAPI", "Python"],
    span: "md:col-span-7",
    aspect: "aspect-[16/10]",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=80",
  },
  {
    id: 2,
    title: "RagForge",
    subtitle: "Open-source RAG Framework",
    desc: "Unified interface for vector stores, embedding models, and retrieval strategies. 500+ GitHub stars, used in production by engineering teams worldwide.",
    tags: ["RAG", "LangChain", "OSS", "Python"],
    span: "md:col-span-5",
    aspect: "aspect-[4/5]",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=700&q=80",
  },
  {
    id: 3,
    title: "SentinelAI",
    subtitle: "LLM Safety & Monitoring System",
    desc: "Real-time output guardrails for production LLMs — catching hallucinations, PII leakage, and policy violations before they reach end users.",
    tags: ["Safety", "Monitoring", "Agents", "Python"],
    span: "md:col-span-5",
    aspect: "aspect-[4/5]",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=700&q=80",
  },
  {
    id: 4,
    title: "VoiceOps",
    subtitle: "Voice AI for Contact Centers",
    desc: "AI-powered speech understanding and intent recognition infrastructure for enterprise call centers. Reduced average handle time by 40% across 12 enterprise clients.",
    tags: ["ASR", "NLP", "Voice AI", "TypeScript"],
    span: "md:col-span-7",
    aspect: "aspect-[16/10]",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&q=80",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function SelectedWorks() {
  return (
    <section id="work" className="bg-bg py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">Selected Work</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-body font-light text-text-primary leading-tight">
              Featured{" "}
              <em className="font-display italic not-italic">projects</em>
            </h2>
            <p className="text-muted text-sm md:text-base mt-3 max-w-sm">
              Production AI systems built for scale, reliability, and real business impact.
            </p>
          </div>

          <a
            href="https://github.com/youssefjaafar"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex relative group items-center gap-2 rounded-full text-sm px-5 py-2.5 border border-stroke text-muted hover:text-text-primary transition-colors duration-200 focus:outline-none flex-shrink-0"
          >
            <span className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 accent-gradient -z-10" />
            <span className="relative z-10 bg-bg rounded-full px-5 py-2.5 -mx-5 -my-2.5 flex items-center gap-2">
              GitHub ↗
            </span>
          </a>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              className={`${project.span} group relative rounded-3xl overflow-hidden cursor-pointer ${project.aspect} border border-stroke/40`}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1 }}
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Base gradient overlay — always visible */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg/95 via-bg/40 to-transparent" />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-bg/80 opacity-0 group-hover:opacity-100 transition-opacity duration-400 backdrop-blur-sm" />

              {/* Always-visible bottom info */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                <div className="flex flex-wrap gap-1.5 mb-3 transition-opacity duration-200 group-hover:opacity-0">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2 py-0.5 rounded-full border border-stroke/50 text-muted bg-bg/60 backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-muted/70 mb-0.5 group-hover:opacity-0 transition-opacity duration-200">
                  {project.subtitle}
                </p>
                <h3 className="text-xl font-medium text-text-primary group-hover:opacity-0 transition-opacity duration-200">
                  {project.title}
                </h3>
              </div>

              {/* Hover content — description + label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                <p className="text-sm text-muted text-center leading-relaxed mb-6 max-w-xs">
                  {project.desc}
                </p>
                <div className="relative">
                  <span className="absolute inset-[-2px] rounded-full accent-gradient" />
                  <span className="relative flex items-center gap-2 bg-white text-bg rounded-full px-5 py-2.5 text-sm font-medium z-10">
                    View project —{" "}
                    <em className="font-display italic">{project.title}</em>
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
