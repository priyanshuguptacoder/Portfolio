import { ExternalLink, Github, CheckCircle2, Sparkles, Activity, ShieldCheck } from "lucide-react";

interface ProjectItem {
  number: string;
  name: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  decision: string;
  tech: string[];
  github: string;
  live: string;
  mockup: "vingo" | "examnotes" | "cptracker" | "hostel";
}

const projects: ProjectItem[] = [
  {
    number: "01",
    name: "Vingo",
    category: "Food Delivery Platform",
    summary:
      "Full-stack food ordering and delivery platform with live order tracking, restaurant menus, online payments, and media uploads.",
    problem:
      "Coordinating orders across customers, restaurants, and delivery updates requires low-latency status synchronization and reliable checkout verification.",
    solution:
      "Built an event-driven Express + Socket.IO backend paired with a Redux Toolkit storefront, Razorpay payment verification, and Cloudinary media storage.",
    features: [
      "Customer menu browsing, cart management, and checkout",
      "Real-time order lifecycle updates via Socket.IO",
      "Online payment integration with Razorpay",
      "Role-based auth and Cloudinary image handling",
    ],
    decision:
      "Modeled order status transitions centrally in MongoDB before broadcasting room-scoped Socket.IO events so clients stay consistent after reloads.",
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
    mockup: "vingo",
  },
  {
    number: "02",
    name: "ExamNotesAI / PrepMind AI",
    category: "AI-Powered Exam Preparation Platform",
    summary:
      "Full-stack exam preparation platform helping students generate, search, and organize structured revision notes.",
    problem:
      "Students spend too much time condensing scattered lecture notes into structured, testable revision summaries before exams.",
    solution:
      "Developed a responsive study interface backed by REST APIs, MongoDB note indexing, and Razorpay integration for premium study resources.",
    features: [
      "Structured note generation and topic-level organization",
      "Fast note search and distraction-free study view",
      "Razorpay checkout for unlocking study resources",
      "MongoDB persistence for user notes and collections",
    ],
    decision:
      "Decoupled note synthesis APIs from the reading layout so generated study notes render consistently across desktop and mobile viewports.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Razorpay", "Tailwind CSS"],
    github: "https://github.com/priyanshuguptacoder/ExamNotesAI",
    live: "https://prepmind-ai-xpzl.onrender.com/",
    mockup: "examnotes",
  },
  {
    number: "03",
    name: "Competitive Programming Analytics Platform",
    category: "Developer Analytics Tool",
    summary:
      "Unified coding tracker aggregating competitive programming ratings, problem counts, and daily consistency streaks.",
    problem:
      "Tracking progress manually across LeetCode, Codeforces, and other platforms makes spotting weak topics and streak gaps difficult.",
    solution:
      "Built a full-stack analytics dashboard with automated platform syncing, streak computation, and topic-wise progress tracking.",
    features: [
      "Cross-platform rating and submission aggregation",
      "Daily streak and active-day tracking algorithms",
      "Topic-level breakdown across DSA categories",
      "Clean dashboard views for historical progress",
    ],
    decision:
      "Normalized external platform submissions into a single MongoDB schema so streak and topic queries run uniformly across judges.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/priyanshuguptacoder/LeetCode-Tracker",
    live: "https://competativeprogrammingtrackerpriyanshu.vercel.app/",
    mockup: "cptracker",
  },
  {
    number: "04",
    name: "Hostel Management System",
    category: "Campus Operations Application",
    summary:
      "Role-based hostel administration portal digitizing room allocation, student records, and operational requests.",
    problem:
      "Manual hostel spreadsheets and paper records create bottlenecks for wardens and students during room allocation and maintenance tracking.",
    solution:
      "Built a RESTful Node.js and Express system with MongoDB schemas and JWT role-based access control for students and administrators.",
    features: [
      "Multi-role JWT authentication (Admin / Student)",
      "Centralized room allocation and occupancy records",
      "Request and complaint status tracking",
      "Structured REST APIs with MongoDB validation",
    ],
    decision:
      "Enforced role permissions directly at Express middleware boundaries so student and warden endpoints remain strictly isolated.",
    tech: ["Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/priyanshuguptacoder/hostelpriyanshu",
    live: "https://hostel-management-system-hqg0.onrender.com/",
    mockup: "hostel",
  },
];

const ProductMockup = ({ type }: { type: ProjectItem["mockup"] }) => {
  if (type === "vingo") {
    return (
      <div className="rounded-xl border border-[rgba(18,20,23,0.12)] bg-white shadow-[0_12px_32px_-12px_rgba(18,20,23,0.08)] overflow-hidden">
        <div className="flex items-center justify-between border-b border-[rgba(18,20,23,0.08)] bg-[#F2F0EA] px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[rgba(18,20,23,0.18)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[rgba(18,20,23,0.18)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[rgba(18,20,23,0.18)]" />
          </div>
          <span className="font-mono text-[11px] text-[#525760]">
            Illustrative UI · Vingo Order Flow
          </span>
          <span className="h-2 w-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
        </div>
        <div className="p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[rgba(18,20,23,0.08)] pb-3">
            <div>
              <p className="text-xs font-mono text-[#1D4ED8]">Order #VG-4082</p>
              <p className="text-sm font-semibold text-[#121417]">Live Kitchen &amp; Dispatch Sync</p>
            </div>
            <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#15803D]">
              Socket.IO Connected
            </span>
          </div>
          <div className="space-y-2.5">
            {[
              { step: "Order Confirmed & Paid (Razorpay)", status: "Done", active: true },
              { step: "Restaurant Preparing Items", status: "Active", active: true },
              { step: "Out for Delivery", status: "Pending", active: false },
            ].map((row) => (
              <div
                key={row.step}
                className="flex items-center justify-between rounded-lg border border-[rgba(18,20,23,0.08)] bg-[#FAF9F5] px-3.5 py-2.5 text-xs"
              >
                <span className="flex items-center gap-2 font-medium text-[#121417]">
                  <CheckCircle2
                    className={`h-3.5 w-3.5 ${row.active ? "text-[#1D4ED8]" : "text-[#9CA3AF]"}`}
                    aria-hidden="true"
                  />
                  {row.step}
                </span>
                <span className="font-mono text-[11px] text-[#525760]">{row.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === "examnotes") {
    return (
      <div className="rounded-xl border border-[rgba(18,20,23,0.12)] bg-white shadow-[0_12px_32px_-12px_rgba(18,20,23,0.08)] overflow-hidden">
        <div className="flex items-center justify-between border-b border-[rgba(18,20,23,0.08)] bg-[#F2F0EA] px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[rgba(18,20,23,0.18)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[rgba(18,20,23,0.18)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[rgba(18,20,23,0.18)]" />
          </div>
          <span className="font-mono text-[11px] text-[#525760]">
            Illustrative UI · PrepMind Study Workspace
          </span>
          <Sparkles className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
        </div>
        <div className="p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[rgba(18,20,23,0.08)] pb-3">
            <div>
              <p className="text-xs font-mono text-[#1D4ED8]">Operating Systems · Unit 03</p>
              <p className="text-sm font-semibold text-[#121417]">Deadlock Prevention &amp; Banker&apos;s Algorithm</p>
            </div>
            <span className="rounded border border-[rgba(18,20,23,0.12)] bg-[#FAF9F5] px-2 py-0.5 font-mono text-[11px] text-[#525760]">
              Revision Mode
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg border border-[rgba(18,20,23,0.08)] bg-[#FAF9F5] p-3">
              <p className="font-mono text-[11px] text-[#525760]">Core Conditions</p>
              <p className="mt-1 font-medium text-[#121417]">Mutual Exclusion, Hold &amp; Wait, No Preemption, Circular Wait</p>
            </div>
            <div className="rounded-lg border border-[rgba(18,20,23,0.08)] bg-[#FAF9F5] p-3">
              <p className="font-mono text-[11px] text-[#525760]">Quick Practice</p>
              <p className="mt-1 font-medium text-[#121417]">Safe sequence trace &amp; resource allocation check</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "cptracker") {
    return (
      <div className="rounded-xl border border-[rgba(18,20,23,0.12)] bg-white shadow-[0_12px_32px_-12px_rgba(18,20,23,0.08)] overflow-hidden">
        <div className="flex items-center justify-between border-b border-[rgba(18,20,23,0.08)] bg-[#F2F0EA] px-4 py-2.5">
          <span className="font-mono text-[11px] text-[#525760]">
            Illustrative UI · CP Tracker Sync
          </span>
          <Activity className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
        </div>
        <div className="p-5 grid grid-cols-3 gap-3 text-xs">
          <div className="rounded-lg border border-[rgba(18,20,23,0.08)] bg-[#FAF9F5] p-3">
            <p className="font-mono text-[11px] text-[#525760]">Graphs &amp; Trees</p>
            <p className="mt-1 font-display text-base font-bold text-[#121417]">Tracked</p>
          </div>
          <div className="rounded-lg border border-[rgba(18,20,23,0.08)] bg-[#FAF9F5] p-3">
            <p className="font-mono text-[11px] text-[#525760]">Dynamic Prog.</p>
            <p className="mt-1 font-display text-base font-bold text-[#121417]">Synced</p>
          </div>
          <div className="rounded-lg border border-[rgba(18,20,23,0.08)] bg-[#FAF9F5] p-3">
            <p className="font-mono text-[11px] text-[#525760]">Daily Streak</p>
            <p className="mt-1 font-display text-base font-bold text-[#1D4ED8]">Active</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[rgba(18,20,23,0.12)] bg-white shadow-[0_12px_32px_-12px_rgba(18,20,23,0.08)] overflow-hidden">
      <div className="flex items-center justify-between border-b border-[rgba(18,20,23,0.08)] bg-[#F2F0EA] px-4 py-2.5">
        <span className="font-mono text-[11px] text-[#525760]">
          Illustrative UI · Hostel Admin Portal
        </span>
        <ShieldCheck className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
      </div>
      <div className="p-5 space-y-2.5 text-xs">
        <div className="flex items-center justify-between rounded-lg border border-[rgba(18,20,23,0.08)] bg-[#FAF9F5] px-3.5 py-2.5">
          <span className="font-medium text-[#121417]">Room Allocation &amp; Occupancy</span>
          <span className="font-mono text-[#1D4ED8]">JWT Protected</span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-[rgba(18,20,23,0.08)] bg-[#FAF9F5] px-3.5 py-2.5">
          <span className="font-medium text-[#121417]">Student &amp; Warden Role Views</span>
          <span className="font-mono text-[#525760]">Express REST API</span>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <section
      id="projects"
      className="border-b border-[rgba(18,20,23,0.10)] bg-[#FAF9F5]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-16 md:py-24">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between pb-10 border-b border-[rgba(18,20,23,0.10)]">
          <div>
            <p className="font-mono text-xs font-medium text-[#1D4ED8]">
              02 / Selected Work
            </p>
            <h2
              className="mt-2 font-display font-bold tracking-[-0.025em] text-[#121417]"
              style={{ fontSize: "clamp(1.85rem, 3.2vw, 2.5rem)" }}
            >
              Engineering Projects
            </h2>
          </div>
          <p className="max-w-[46ch] text-sm md:text-base text-[#525760]">
            Full-stack applications built to solve real workflows with clean APIs, database modeling, and responsive UIs.
          </p>
        </div>

        <div className="divide-y divide-[rgba(18,20,23,0.10)]">
          {projects.map((project, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={project.name}
                className="py-14 first:pt-12 last:pb-0 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-center"
              >
                <div
                  className={`lg:col-span-7 space-y-5 ${
                    reversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="font-semibold text-[#1D4ED8]">{project.number}</span>
                    <span aria-hidden="true" className="text-[#525760]">/</span>
                    <span className="text-[#525760]">{project.category}</span>
                  </div>

                  <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#121417]">
                    {project.name}
                  </h3>

                  <p className="text-base leading-relaxed text-[#525760]">
                    {project.summary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
                    <div>
                      <h4 className="font-mono text-xs font-semibold text-[#121417] mb-1">
                        Problem
                      </h4>
                      <p className="text-sm leading-relaxed text-[#525760]">
                        {project.problem}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs font-semibold text-[#121417] mb-1">
                        Solution
                      </h4>
                      <p className="text-sm leading-relaxed text-[#525760]">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-semibold text-[#121417] mb-2">
                      Main Features &amp; Technical Decision
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#525760]">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <span
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1D4ED8] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-sm leading-relaxed text-[#525760] border-l-2 border-[#1D4ED8]/40 pl-3">
                      {project.decision}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-[rgba(18,20,23,0.12)] bg-white px-2.5 py-1 font-mono text-xs text-[#121417]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E40AF] transition-colors"
                    >
                      Live Demo
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-[rgba(18,20,23,0.16)] bg-white px-4 py-2 text-sm font-medium text-[#121417] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      GitHub Source
                    </a>
                  </div>
                </div>

                <div
                  className={`lg:col-span-5 ${
                    reversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <ProductMockup type={project.mockup} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
