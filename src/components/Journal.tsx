import { motion } from "framer-motion";

const ENTRIES = [
  {
    id: 1,
    title: "Why RAG beats fine-tuning for most enterprise use cases",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=200&q=80",
    readTime: "8 min read",
    date: "Jan 14, 2026",
    tag: "Architecture",
  },
  {
    id: 2,
    title: "Building production LLM pipelines that don't break at 3am",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=200&q=80",
    readTime: "12 min read",
    date: "Feb 28, 2026",
    tag: "MLOps",
  },
  {
    id: 3,
    title: "The hidden cost of AI hallucination in enterprise software",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=200&q=80",
    readTime: "6 min read",
    date: "Mar 19, 2026",
    tag: "Safety",
  },
  {
    id: 4,
    title: "Multi-agent systems: when they shine and when they fail",
    image: "https://images.unsplash.com/photo-1676299081847-824916de030a?w=200&q=80",
    readTime: "9 min read",
    date: "Apr 30, 2026",
    tag: "Agents",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function Journal() {
  return (
    <section id="journal" className="bg-bg py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          className="flex items-end justify-between mb-12 md:mb-14 gap-6"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">Journal</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-body font-light text-text-primary leading-tight">
              Writing on{" "}
              <em className="font-display italic not-italic">AI & engineering</em>
            </h2>
            <p className="text-muted text-sm md:text-base mt-3 max-w-sm">
              Honest takes on building AI in the real world — no hype, no fluff.
            </p>
          </div>

          <a
            href="#"
            className="hidden md:inline-flex relative group items-center gap-2 rounded-full text-sm px-5 py-2.5 border border-stroke text-muted hover:text-text-primary transition-colors duration-200 focus:outline-none flex-shrink-0"
          >
            <span className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 accent-gradient -z-10" />
            <span className="relative z-10 bg-bg rounded-full px-5 py-2.5 -mx-5 -my-2.5 flex items-center gap-2">
              All posts →
            </span>
          </a>
        </motion.div>

        {/* Entries */}
        <div className="flex flex-col gap-3">
          {ENTRIES.map((entry, i) => (
            <motion.a
              key={entry.id}
              href="#"
              className="group flex items-center gap-5 p-4 bg-surface/20 hover:bg-surface border border-stroke/40 hover:border-stroke rounded-2xl transition-all duration-200"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08 }}
            >
              <img
                src={entry.image}
                alt={entry.title}
                className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
              />
              <span className="hidden sm:block text-[10px] px-2 py-0.5 rounded-full border border-stroke/50 text-muted/70 flex-shrink-0">
                {entry.tag}
              </span>
              <span className="flex-1 text-sm md:text-base text-text-primary line-clamp-1 group-hover:text-text-primary/90 transition-colors duration-200">
                {entry.title}
              </span>
              <span className="hidden lg:block text-xs text-muted flex-shrink-0">
                {entry.readTime}
              </span>
              <span className="text-xs text-muted flex-shrink-0">{entry.date}</span>
              <span className="text-muted group-hover:text-text-primary transition-colors duration-200 flex-shrink-0 group-hover:translate-x-0.5 transition-transform">
                →
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
