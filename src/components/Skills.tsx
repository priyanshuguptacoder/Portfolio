import { motion, useReducedMotion } from "framer-motion";
import { EDITORIAL_EASE, VIEWPORT_ONCE, staggerContainer, fadeUpItem } from "@/lib/animations";

interface SkillCategory {
  category: string;
  items: string[];
}

const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    items: ["C++", "JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Redux Toolkit", "Tailwind CSS", "Material UI"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "GraphQL", "Socket.IO", "JWT Auth"],
  },
  {
    category: "Database & Integrations",
    items: ["MongoDB", "Razorpay", "Cloudinary", "Gemini API"],
  },
  {
    category: "Developer Tools",
    items: ["Git", "GitHub", "Postman", "MongoDB Compass", "VS Code"],
  },
];

const Skills = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="border-b border-[rgba(18,20,23,0.10)] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="lg:col-span-4 space-y-3"
          >
            <p className="font-mono text-xs md:text-[13px] font-medium text-[#2457E6]">
              04 / Capabilities
            </p>
            <h2
              className="font-display font-bold tracking-[-0.03em] text-[#121417] leading-[1.08]"
              style={{ fontSize: "clamp(2.25rem, 3.8vw, 3.25rem)" }}
            >
              Technical Skills
            </h2>
            <p className="text-base text-[#525760] leading-relaxed">
              Languages, frameworks, backend protocols, and tools used across full-stack projects.
            </p>
          </motion.div>

          <motion.div
            variants={prefersReducedMotion ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-8 divide-y divide-[rgba(18,20,23,0.10)] border-t border-b border-[rgba(18,20,23,0.10)]"
          >
            {skillCategories.map((group) => (
              <motion.div
                key={group.category}
                variants={prefersReducedMotion ? undefined : fadeUpItem}
                className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline"
              >
                <h3 className="sm:col-span-4 font-mono text-xs md:text-[13px] font-semibold text-[#525760]">
                  {group.category}
                </h3>
                <div className="sm:col-span-8 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[rgba(18,20,23,0.12)] bg-[#FAF9F5] px-3 py-1.5 font-mono text-xs font-medium text-[#121417]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
