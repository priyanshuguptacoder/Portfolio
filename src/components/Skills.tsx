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
  return (
    <section
      id="skills"
      className="border-b border-[rgba(18,20,23,0.10)] bg-white"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-xs font-medium text-[#1D4ED8]">
              04 / Capabilities
            </p>
            <h2
              className="font-display font-bold tracking-[-0.025em] text-[#121417]"
              style={{ fontSize: "clamp(1.85rem, 3.2vw, 2.5rem)" }}
            >
              Technical Skills
            </h2>
            <p className="text-sm md:text-base text-[#525760] leading-relaxed">
              Languages, frameworks, backend protocols, and tools used across full-stack projects.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[rgba(18,20,23,0.10)] border-t border-b border-[rgba(18,20,23,0.10)]">
            {skillCategories.map((group) => (
              <div
                key={group.category}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline"
              >
                <h3 className="sm:col-span-4 font-mono text-xs font-semibold text-[#525760]">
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
