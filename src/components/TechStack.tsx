import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const CATEGORIES = [
  {
    label: "LLM Providers",
    items: ["OpenAI GPT-4o", "Anthropic Claude", "Meta Llama 3", "Mistral", "Cohere", "Google Gemini"],
  },
  {
    label: "Frameworks & Tools",
    items: ["LangChain", "LlamaIndex", "Hugging Face", "PyTorch", "Transformers", "PEFT / LoRA"],
  },
  {
    label: "Vector & Retrieval",
    items: ["Pinecone", "Weaviate", "ChromaDB", "Qdrant", "pgvector", "ElasticSearch"],
  },
  {
    label: "MLOps & Infra",
    items: ["MLflow", "Weights & Biases", "Docker", "Kubernetes", "AWS SageMaker", "GCP Vertex AI"],
  },
  {
    label: "Languages",
    items: ["Python", "TypeScript", "Bash", "SQL"],
  },
  {
    label: "APIs & Backend",
    items: ["FastAPI", "REST", "GraphQL", "Redis", "PostgreSQL", "Celery"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function TechStack() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="stack" ref={ref} className="bg-bg py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          className="mb-12 md:mb-16"
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Tech Stack</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-body font-light text-text-primary leading-tight max-w-xl">
            Tools I trust{" "}
            <em className="font-display italic not-italic">in production</em>
          </h2>
        </motion.div>

        {/* Category grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.label}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ delay: i * 0.08 }}
            >
              <p className="text-xs text-muted/60 uppercase tracking-[0.25em] mb-4 font-mono">
                {cat.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="text-sm px-3 py-1.5 rounded-full border border-stroke/60 text-muted hover:text-text-primary hover:border-stroke transition-colors duration-200 cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Proficiency bar callout */}
        <motion.div
          className="mt-16 md:mt-20 p-8 rounded-3xl border border-stroke/40 bg-surface/30"
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          transition={{ delay: 0.5 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: "LLM Systems", level: 98 },
              { label: "Conversational AI", level: 95 },
              { label: "RAG & Retrieval", level: 96 },
              { label: "ML Infrastructure", level: 88 },
              { label: "Agent Architecture", level: 92 },
              { label: "AI Strategy", level: 90 },
            ].map((skill) => (
              <div key={skill.label}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-muted">{skill.label}</span>
                  <span className="text-xs text-muted/50 font-mono">{skill.level}%</span>
                </div>
                <div className="h-[2px] bg-stroke/40 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full accent-gradient rounded-full"
                    style={{ boxShadow: "0 0 6px rgba(137,170,204,0.3)" }}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{ duration: 1.2, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
