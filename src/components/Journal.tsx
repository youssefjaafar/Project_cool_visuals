import { motion } from "framer-motion";

const ENTRIES = [
  {
    id: 1,
    title: "The quiet logic behind good type hierarchy",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=200&q=80",
    readTime: "5 min read",
    date: "Jan 12, 2026",
  },
  {
    id: 2,
    title: "Why motion design matters more than you think",
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=200&q=80",
    readTime: "7 min read",
    date: "Feb 03, 2026",
  },
  {
    id: 3,
    title: "Building systems instead of screens",
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=200&q=80",
    readTime: "4 min read",
    date: "Mar 18, 2026",
  },
  {
    id: 4,
    title: "Shipping: the underrated design skill",
    image:
      "https://images.unsplash.com/photo-1527427337751-fdca2f128ce5?w=200&q=80",
    readTime: "6 min read",
    date: "Apr 29, 2026",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export default function Journal() {
  return (
    <section id="journal" className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          className="flex items-end justify-between mb-10 md:mb-14"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">
                Journal
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-body font-light text-text-primary leading-tight">
              Recent{" "}
              <em className="font-display italic not-italic">thoughts</em>
            </h2>
            <p className="text-muted text-sm md:text-base mt-3 max-w-sm">
              Writing about design, development, and the space between.
            </p>
          </div>

          <a
            href="#"
            className="hidden md:inline-flex relative group items-center gap-2 rounded-full text-sm px-5 py-2.5 border border-stroke text-muted hover:text-text-primary transition-colors duration-200 focus:outline-none"
          >
            <span className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 accent-gradient -z-10" />
            <span className="relative z-10 bg-bg rounded-full px-5 py-2.5 -mx-5 -my-2.5 flex items-center gap-2">
              View all <span>→</span>
            </span>
          </a>
        </motion.div>

        {/* Entries */}
        <div className="flex flex-col gap-3">
          {ENTRIES.map((entry, i) => (
            <motion.a
              key={entry.id}
              href="#"
              className="group flex items-center gap-6 p-4 bg-surface/30 hover:bg-surface border border-stroke rounded-[40px] sm:rounded-full transition-colors duration-200"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              custom={i}
              transition={{ delay: i * 0.08 }}
            >
              <img
                src={entry.image}
                alt={entry.title}
                className="w-12 h-12 rounded-full object-cover flex-shrink-0"
              />
              <span className="flex-1 text-sm md:text-base text-text-primary group-hover:text-text-primary/80 transition-colors duration-200 line-clamp-1">
                {entry.title}
              </span>
              <span className="hidden sm:block text-xs text-muted flex-shrink-0">
                {entry.readTime}
              </span>
              <span className="text-xs text-muted flex-shrink-0">
                {entry.date}
              </span>
              <span className="text-muted group-hover:text-text-primary transition-colors duration-200 flex-shrink-0">
                →
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
