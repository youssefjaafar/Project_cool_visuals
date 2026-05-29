import { motion } from "framer-motion";

const PROJECTS = [
  {
    id: 1,
    title: "Automotive Motion",
    span: "md:col-span-7",
    aspect: "aspect-[4/3]",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80",
  },
  {
    id: 2,
    title: "Urban Architecture",
    span: "md:col-span-5",
    aspect: "aspect-[3/4]",
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
  },
  {
    id: 3,
    title: "Human Perspective",
    span: "md:col-span-5",
    aspect: "aspect-[3/4]",
    image:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80",
  },
  {
    id: 4,
    title: "Brand Identity",
    span: "md:col-span-7",
    aspect: "aspect-[4/3]",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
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

export default function SelectedWorks() {
  return (
    <section id="works" className="bg-bg py-12 md:py-16">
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
                Selected Work
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-body font-light text-text-primary leading-tight">
              Featured{" "}
              <em className="font-display italic not-italic">projects</em>
            </h2>
            <p className="text-muted text-sm md:text-base mt-3 max-w-sm">
              A selection of projects I've worked on, from concept to launch.
            </p>
          </div>

          <a
            href="#"
            className="hidden md:inline-flex relative group items-center gap-2 rounded-full text-sm px-5 py-2.5 border border-stroke text-muted hover:text-text-primary transition-colors duration-200 focus:outline-none"
          >
            <span className="absolute inset-[-2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 accent-gradient -z-10" />
            <span className="relative z-10 bg-bg rounded-full px-5 py-2.5 -mx-5 -my-2.5 flex items-center gap-2">
              View all work <span>→</span>
            </span>
          </a>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              className={`${project.span} group relative rounded-3xl overflow-hidden cursor-pointer ${project.aspect}`}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.1 }}
            >
              {/* Background image */}
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Surface & border */}
              <div className="absolute inset-0 bg-surface/10 border border-stroke rounded-3xl" />

              {/* Halftone overlay */}
              <div
                className="absolute inset-0 opacity-20 mix-blend-multiply pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #000 1px, transparent 1px)",
                  backgroundSize: "4px 4px",
                }}
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-bg/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-lg rounded-3xl" />

              {/* Hover label */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="relative">
                  <span className="absolute inset-[-2px] rounded-full accent-gradient" />
                  <span className="relative flex items-center gap-2 bg-white text-bg rounded-full px-5 py-2.5 text-sm font-medium z-10">
                    View —{" "}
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
