import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ExternalLink, Github, ChevronDown } from "lucide-react";
import vingoImg from "@/assets/projects/vingo.jpg";
import vingoWebp from "@/assets/projects/vingo.webp";
import prepmindImg from "@/assets/projects/prepmind.png";
import prepmindWebp from "@/assets/projects/prepmind.webp";
import cptrackerImg from "@/assets/projects/cptracker.jpg";
import cptrackerWebp from "@/assets/projects/cptracker.webp";
import hostelImg from "@/assets/projects/hostel.jpg";
import hostelWebp from "@/assets/projects/hostel.webp";
import {
  EDITORIAL_EASE,
  VIEWPORT_ONCE,
  maskReveal,
  staggerContainer,
  fadeUpItem,
} from "@/lib/animations";

interface ProjectItem {
  number: string;
  name: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  decision: string;
  features: string[];
  tech: string[];
  github: string;
  live: string;
  image: string;
  imageWebp: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  imageNote: string;
}

const projects: ProjectItem[] = [
  {
    number: "01",
    name: "Vingo",
    category: "Food Delivery Platform",
    summary:
      "Full-stack food ordering and delivery platform connecting customers, restaurants, and delivery updates in real time.",
    problem:
      "Coordinating multi-role workflows across customers, restaurant menus, and live delivery status requires reliable state synchronization and checkout verification.",
    solution:
      "Engineered a Socket.IO-backed Node/Express server paired with Redux Toolkit storefront state, Razorpay checkout, and Cloudinary media storage.",
    decision:
      "Persisted order transitions in MongoDB prior to emitting room-scoped Socket.IO events so clients recover accurately after disconnects.",
    features: [
      "Location-based restaurant discovery, cart, and checkout",
      "Real-time delivery tracking via Socket.IO & OTP verification",
      "Razorpay payment verification",
      "Role-based auth & Cloudinary image management",
    ],
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Redux Toolkit",
      "Socket.IO",
      "Razorpay",
      "Cloudinary",
    ],
    github: "https://github.com/priyanshuguptacoder/Vingo-Food-Delivery-App",
    live: "https://vingo-food-delivery-app-1.onrender.com/",
    image: vingoImg,
    imageWebp: vingoWebp,
    imageWidth: 1024,
    imageHeight: 585,
    imageAlt: "Vingo Food Delivery live web application interface",
    imageNote: "Live deployment screenshot · vingo-food-delivery-app-1.onrender.com",
  },
  {
    number: "02",
    name: "ExamNotesAI / PrepMind AI",
    category: "AI-Powered Exam Preparation Platform",
    summary:
      "Smart exam preparation workspace powered by Google Gemini AI to generate, visualize, and export structured revision notes.",
    problem:
      "Students spend excessive hours condensing scattered lecture materials into concise, exam-ready revision summaries.",
    solution:
      "Built a responsive study platform backed by Express REST APIs, Google Gemini AI, MongoDB indexing, and Razorpay integration.",
    decision:
      "Separated AI note synthesis workflows from the reading layout so exam notes, Mermaid diagrams, charts, and PDF exports remain predictable across viewports.",
    features: [
      "Google Gemini AI exam & project note generation",
      "Interactive visualizations & Mermaid diagrams",
      "Downloadable PDF exports & notes history",
      "Credit-based generation with Razorpay checkout",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Gemini API", "Razorpay", "Tailwind CSS"],
    github: "https://github.com/priyanshuguptacoder/ExamNotesAI",
    live: "https://prepmind-ai-xpzl.onrender.com/",
    image: prepmindImg,
    imageWebp: prepmindWebp,
    imageWidth: 1024,
    imageHeight: 640,
    imageAlt: "PrepMind AI live application interface",
    imageNote: "Live deployment screenshot · prepmind-ai-xpzl.onrender.com",
  },
  {
    number: "03",
    name: "Competitive Programming Analytics Platform",
    category: "Developer Analytics Tool",
    summary:
      "Full-stack discipline engine tracking LeetCode and Codeforces streaks, monthly goals, revision insights, and problem distribution.",
    problem:
      "Tracking progress manually across competitive judges makes it harder to spot forgotten topics, revision gaps, and daily streaks.",
    solution:
      "Developed a full-stack tracking dashboard syncing LeetCode and Codeforces stats with streak monitoring, spaced revision insights, and monthly planners.",
    decision:
      "Normalized LeetCode and Codeforces submissions into unified MongoDB schemas so streak calculation, pace metrics, and revision reminders stay consistent.",
    features: [
      "Unified LeetCode & Codeforces sync and streak tracking",
      "Difficulty breakdown & 7-day activity analytics",
      "Monthly pace planner & daily revision recommendations",
      "RESTful Node/Express data aggregation",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/priyanshuguptacoder/LeetCode-Tracker",
    live: "https://competativeprogrammingtrackerpriyanshu.vercel.app/",
    image: cptrackerImg,
    imageWebp: cptrackerWebp,
    imageWidth: 1024,
    imageHeight: 761,
    imageAlt: "Competitive Programming Analytics Platform live interface",
    imageNote: "Live deployment dashboard · competativeprogrammingtrackerpriyanshu.vercel.app",
  },
  {
    number: "04",
    name: "Hostel Management System",
    category: "Campus Operations Application",
    summary:
      "Role-based campus hostel portal automating attendance, billing, room allocation, complaints, and announcements.",
    problem:
      "Manual hostel spreadsheets and paper records create bottlenecks for wardens and students managing attendance, bills, and maintenance requests.",
    solution:
      "Implemented a Node.js, Express, and MongoDB application with Google OAuth, JWT role-based access control, and student/warden dashboards.",
    decision:
      "Enforced role boundaries at Express middleware layers so administrative actions remain strictly isolated from student endpoints.",
    features: [
      "Google OAuth & multi-role JWT authentication (Student / Warden)",
      "Attendance overview, billing status, and room tracking",
      "Complaint submission and hostel announcements",
      "MongoDB schema modeling with Express REST APIs",
    ],
    tech: ["Node.js", "Express", "MongoDB", "JWT", "Google OAuth", "JavaScript"],
    github: "https://github.com/priyanshuguptacoder/hostelpriyanshu",
    live: "https://hostel-management-system-hqg0.onrender.com/",
    image: hostelImg,
    imageWebp: hostelWebp,
    imageWidth: 1024,
    imageHeight: 555,
    imageAlt: "Hostel Management System live application portal",
    imageNote: "Live deployment screenshot · hostel-management-system-hqg0.onrender.com",
  },
];

const ProjectShowcaseRow = ({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) => {
  const [expanded, setExpanded] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isReversed = index % 2 === 1;

  return (
    <article className="py-16 md:py-24 first:pt-12 last:pb-0 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-center">
      {/* Visual column (7 cols on desktop — visually dominant) */}
      <motion.div
        variants={prefersReducedMotion ? undefined : maskReveal}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className={`lg:col-span-7 ${isReversed ? "lg:order-2" : "lg:order-1"}`}
      >
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.name} live deployment`}
          className="group block overflow-hidden rounded-xl border border-[rgba(245,245,240,0.12)] bg-[#181A1F]"
        >
          <div className="aspect-[16/10] w-full overflow-hidden bg-[#101114]">
            <picture>
              <source srcSet={project.imageWebp} type="image/webp" />
              <img
                src={project.image}
                alt={project.imageAlt}
                width={project.imageWidth}
                height={project.imageHeight}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
              />
            </picture>
          </div>
          <div className="flex items-center justify-between border-t border-[rgba(245,245,240,0.08)] px-4 py-2.5 font-mono text-[11px] text-[#9CA3AF]">
            <span className="truncate">{project.imageNote}</span>
            <span className="inline-flex items-center gap-1 shrink-0 text-[#F5F5F0] group-hover:text-[#60A5FA] transition-colors">
              Live
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </span>
          </div>
        </a>
      </motion.div>

      {/* Narrative column (5 cols on desktop) */}
      <motion.div
        variants={prefersReducedMotion ? undefined : fadeUpItem}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className={`lg:col-span-5 space-y-5 ${isReversed ? "lg:order-1" : "lg:order-2"}`}
      >
        <div className="flex items-center gap-3 font-mono text-xs md:text-[13px]">
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="font-semibold text-[#60A5FA]"
          >
            {project.number}
          </motion.span>
          <span aria-hidden="true" className="text-[#9CA3AF]">
            /
          </span>
          <span className="text-[#9CA3AF]">{project.category}</span>
        </div>

        <h3
          className="font-display font-bold tracking-[-0.025em] text-[#F5F5F0] leading-[1.1]"
          style={{ fontSize: "clamp(1.85rem, 3vw, 2.75rem)" }}
        >
          {project.name}
        </h3>

        <p className="text-base md:text-[17px] leading-relaxed text-[#9CA3AF]">
          {project.summary}
        </p>

        {/* Staggered tech tags */}
        <motion.div
          variants={prefersReducedMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-wrap gap-2 pt-1"
        >
          {project.tech.map((t) => (
            <motion.span
              key={t}
              variants={prefersReducedMotion ? undefined : fadeUpItem}
              className="rounded border border-[rgba(245,245,240,0.12)] bg-[#181A1F] px-2.5 py-1 font-mono text-xs text-[#F5F5F0]"
            >
              {t}
            </motion.span>
          ))}
        </motion.div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-md bg-[#2457E6] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] active:scale-[0.98] transition-all duration-200"
          >
            Live Demo
            <ExternalLink
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-[rgba(245,245,240,0.18)] bg-[#181A1F] px-4 py-2.5 text-sm font-medium text-[#F5F5F0] hover:border-[#60A5FA] hover:text-[#60A5FA] active:scale-[0.98] transition-all duration-200"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            GitHub
          </a>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 font-mono text-xs text-[#9CA3AF] hover:text-[#F5F5F0] transition-colors"
          >
            <span>{expanded ? "Hide Details" : "Engineering Details"}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                expanded ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Progressive disclosure engineering details */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="overflow-hidden"
            >
              <div className="mt-3 space-y-4 rounded-xl border border-[rgba(245,245,240,0.10)] bg-[#181A1F] p-5 text-sm">
                <div>
                  <h4 className="font-mono text-xs font-semibold text-[#60A5FA] mb-1">
                    Problem
                  </h4>
                  <p className="text-[#9CA3AF] leading-relaxed">{project.problem}</p>
                </div>
                <div>
                  <h4 className="font-mono text-xs font-semibold text-[#60A5FA] mb-1">
                    Solution &amp; Architecture
                  </h4>
                  <p className="text-[#9CA3AF] leading-relaxed">{project.solution}</p>
                </div>
                <div>
                  <h4 className="font-mono text-xs font-semibold text-[#60A5FA] mb-1">
                    Key Engineering Decision
                  </h4>
                  <p className="text-[#F5F5F0]/90 leading-relaxed">{project.decision}</p>
                </div>
                <div>
                  <h4 className="font-mono text-xs font-semibold text-[#60A5FA] mb-1.5">
                    Main Features
                  </h4>
                  <ul className="space-y-1.5 text-[#9CA3AF]">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1 w-1 rounded-full bg-[#60A5FA] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </article>
  );
};

const Projects = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="projects"
      aria-label="Selected Engineering Projects"
      className="border-b border-[rgba(245,245,240,0.10)] bg-[#101114] text-[#F5F5F0]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-20 md:py-28">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between pb-12 border-b border-[rgba(245,245,240,0.12)]"
        >
          <div>
            <p className="font-mono text-xs md:text-[13px] font-medium text-[#60A5FA]">
              02 / Selected Work
            </p>
            <h2
              className="mt-2 font-display font-bold tracking-[-0.03em] text-[#F5F5F0] leading-[1.08]"
              style={{ fontSize: "clamp(2.25rem, 3.8vw, 3.25rem)" }}
            >
              Engineering Projects
            </h2>
          </div>
          <p className="max-w-[46ch] text-base text-[#9CA3AF] leading-relaxed">
            Production web applications built end-to-end—click any showcase to launch the live app or expand engineering decisions.
          </p>
        </motion.div>

        <div className="divide-y divide-[rgba(245,245,240,0.10)]">
          {projects.map((project, index) => (
            <ProjectShowcaseRow key={project.name} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
