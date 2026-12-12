import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import profileImg from "@/assets/profile.jpg";
import { Code2, Trophy, Server, ExternalLink, Zap } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ParallaxLayer } from "@/components/ui/ParallaxLayer";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { sectionVariants, itemVariants } from "@/lib/animations";
import { PORTFOLIO_STATS } from "@/lib/portfolioStats";

// --- LOCAL COMPONENT: PRIMARY STAT CARD ---
const PrimaryStatCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const isTouch = matchMedia("(pointer: coarse)").matches;
    const prefersReducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || prefersReducedMotion) return;

    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--local-x', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--local-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`primary-stat-card p-6 flex flex-col justify-center ${className}`}
      data-cursor="view"
    >
      {children}
    </div>
  );
};

// ── Stagger container with fast cadence ────────────────────────────────────
const fastStaggerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const stats = [
  {
    icon: Code2,
    value: PORTFOLIO_STATS.leetcode.problemsSolved,
    suffix: "+",
    label: "LEETCODE PROBLEMS SOLVED",
    detail: "Strong coverage across core DSA topics with consistent problem solving.",
    extraInfo: `Rating: ${PORTFOLIO_STATS.leetcode.rating} • ${PORTFOLIO_STATS.leetcode.tier} • Top ${PORTFOLIO_STATS.leetcode.topPercentage}`,
    linkText: "View Profile",
    linkUrl: "https://leetcode.com/u/invisiblemanfromheart/"
  },
  {
    icon: Server,
    value: PORTFOLIO_STATS.total.problemsSolved,
    suffix: "+",
    label: "TOTAL QUESTIONS SOLVED",
    detail: "Combined problem solving across coding platforms",
    extraInfo: "LeetCode • Codeforces • CodeChef • AtCoder • GFG",
    linkText: "View Codolio",
    linkUrl: "https://codolio.com/profile/priyanshuguptacoder",
    isDominant: true,
  },
  {
    icon: Trophy,
    value: PORTFOLIO_STATS.codeforces.problemsSolved,
    suffix: "+",
    label: "PROBLEMS SOLVED (CODEFORCES)",
    detail: "Building competitive programming fundamentals with focus on speed and implementation.",
    extraInfo: `Rating: ${PORTFOLIO_STATS.codeforces.rating} (${PORTFOLIO_STATS.codeforces.tier})`,
    linkText: "View Profile",
    linkUrl: "https://codeforces.com/profile/priyanshuguptacoder"
  },
];

const CountUp = ({ end, prefix = "", suffix = "", duration = 2 }: { end: number; prefix?: string; suffix?: string; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start * 10) / 10);
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [end, duration, inView]);

  const display = Number.isInteger(end) ? Math.floor(count) : count.toFixed(1);
  return <span ref={ref}>{prefix}{display}{suffix}</span>;
};

import { useMotionValue, useSpring, useMotionTemplate } from "framer-motion";

const InteractivePortrait = () => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { damping: 20, stiffness: 100, mass: 1 };
  const rotateX = useSpring(useMotionTemplate`${y}deg`, springConfig);
  const rotateY = useSpring(useMotionTemplate`${x}deg`, springConfig);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    mouseX.set(localX);
    mouseY.set(localY);
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    x.set(((localX - centerX) / centerX) * 3); // max 3 degrees
    y.set(-((localY - centerY) / centerY) * 2); // max 2 degrees
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative z-10 w-64 h-64 lg:w-[320px] lg:h-[320px] rounded-3xl overflow-hidden group"
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        boxShadow: "0 0 0 1px rgba(255,255,255,0.07), 0 0 50px -12px rgba(34,211,238,0.25), 0 32px 64px -16px rgba(0,0,0,0.6)",
        "--mouse-x": useMotionTemplate`${mouseX}px`,
        "--mouse-y": useMotionTemplate`${mouseY}px`,
      } as any}
    >
      <img
        src={profileImg}
        alt="Priyanshu Gupta — Full Stack Web Developer at NIT Jalandhar"
        loading="eager"
        decoding="async"
        fetchPriority="high"
        className="w-full h-full object-cover brightness-105 transition-transform duration-700 group-hover:scale-105"
      />
      {/* Subtle light reflection on hover */}
      <div 
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-500 group-hover:opacity-100 mix-blend-overlay"
        style={{
          background: "radial-gradient(200px circle at var(--mouse-x) var(--mouse-y), rgba(255, 255, 255, 0.15), transparent 60%)"
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-1/3 z-10 bg-gradient-to-t from-[#020617]/50 to-transparent pointer-events-none" />
    </motion.div>
  );
};

const Hero = () => {
  return (
    <>
      {/* HERO SECTION */}
      <section className="min-h-screen flex items-center pt-28 pb-16 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-20">

            {/* ── LEFT: TEXT CONTENT ─────────────────────── */}
            <motion.div
              className="flex-1 text-center lg:text-left max-w-2xl mx-auto lg:mx-0"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={sectionVariants}
            >

              {/* Status pill */}
              <motion.div
                variants={itemVariants}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-8"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
                </span>
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">
                  Open to Internship
                </span>
              </motion.div>

              {/* Greeting */}
              <motion.p
                variants={itemVariants}
                className="text-lg text-white/50 font-light mb-3 tracking-wide"
              >
                Hello, I'm
              </motion.p>

              {/* Name */}
              <motion.h1
                className="font-heading text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-5 flex flex-wrap justify-center lg:justify-start gap-3"
              >
                <motion.span variants={itemVariants} className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text drop-shadow-[0_0_30px_rgba(34,211,238,0.25)]">
                  Priyanshu
                </motion.span>
                <motion.span variants={itemVariants} className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text drop-shadow-[0_0_30px_rgba(34,211,238,0.25)]">
                  Gupta
                </motion.span>
              </motion.h1>

              {/* Role — 2-line structure */}
              <motion.div variants={itemVariants} className="mb-5">
                {/* Line 1 */}
                <p className="text-base sm:text-lg font-medium text-white leading-snug mb-1.5">
                  CSE '29 @ NIT Jalandhar
                  <span className="text-white/30 mx-2">·</span>
                  Full-Stack Web Developer
                </p>
                {/* Line 2 */}
                <p className="text-sm sm:text-base font-medium text-white/65 leading-snug flex flex-wrap items-center gap-1.5 sm:gap-3">
                  <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs text-white/75 backdrop-blur-md transition-all duration-300 hover:border-cyan-300/40 hover:bg-white/10 hover:text-white hover:shadow-[0_0_18px_rgba(34,211,238,0.25)] sm:px-3 sm:py-1 sm:text-base">
                    Full-Stack Web Development
                  </span>
                  <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs text-white/75 backdrop-blur-md transition-all duration-300 hover:border-cyan-300/40 hover:bg-white/10 hover:text-white hover:shadow-[0_0_18px_rgba(34,211,238,0.25)] sm:px-3 sm:py-1 sm:text-base">
                    Data Structures & Algorithms
                  </span>
                  <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs text-white/75 backdrop-blur-md transition-all duration-300 hover:border-cyan-300/40 hover:bg-white/10 hover:text-white hover:shadow-[0_0_18px_rgba(34,211,238,0.25)] sm:px-3 sm:py-1 sm:text-base">
                    Competitive Programming
                  </span>
                </p>
              </motion.div>

              {/* Description */}
              <motion.p
                variants={itemVariants}
                className="text-sm sm:text-[15px] text-white/55 max-w-[580px] mx-auto lg:mx-0 mb-10 leading-[1.75] font-normal"
              >
                Building scalable systems using React.js, Node.js, Express.js, MongoDB, GraphQL, JWT, Tailwind CSS.
                Solved {PORTFOLIO_STATS.total.problemsSolved}+ Problems and actively improving through contests.
                Open to Internship Opportunities.
              </motion.p>

              {/* CTAs */}
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap gap-4 justify-center lg:justify-start"
              >
                <MagneticButton
                  href="#projects"
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-full font-bold text-sm hover:scale-105 hover:shadow-[0_0_28px_rgba(34,211,238,0.35)] active:scale-95 transition-all duration-300"
                >
                  View Projects
                </MagneticButton>
                <MagneticButton
                  href="#contact"
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-full font-bold text-sm hover:scale-105 hover:shadow-[0_0_28px_rgba(34,211,238,0.35)] active:scale-95 transition-all duration-300"
                >
                  Contact Me
                </MagneticButton>
                <MagneticButton
                  href="/Resume.pdf"
                  className="bg-white/5 border border-white/10 text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-white/10 hover:scale-105 hover:shadow-[0_0_28px_rgba(255,255,255,0.1)] active:scale-95 transition-all duration-300"
                >
                  View Resume
                </MagneticButton>
              </motion.div>
            </motion.div>

            {/* ── RIGHT: PROFILE IMAGE ───────────────────── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.25, 0.1, 0, 1] }}
              className="relative shrink-0"
            >
              {/* Parallax Layers */}
              {/* Layer 1 - Background */}
              <ParallaxLayer multiplier={0.2} zIndex={-2} className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent blur-[120px] rounded-full scale-[1.5] transition-all duration-[10000ms] animate-pulse" />
              {/* Layer 2 - Midground */}
              <ParallaxLayer multiplier={0.5} zIndex={-1} className="absolute inset-0 bg-gradient-to-tr from-transparent to-blue-500/20 blur-[80px] rounded-full scale-125" />
              {/* Layer 3 - Foreground (Handled by the image card itself on hover, but we can wrap it slightly) */}
              <ParallaxLayer multiplier={0.8} zIndex={10}>
              <InteractivePortrait />
              </ParallaxLayer>

            </motion.div>

          </div>
        </div>
      </section>

      {/* PROOF OF WORK */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={sectionVariants}
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                variants={itemVariants}
                className="h-full"
              >
                {/* Staggered float: card1=0s, card2=0.5s, card3=1s */}
                <div
                  className={`stats-card h-full group ${s.isDominant ? "stats-card-featured" : ""}`}
                  style={{ animationDelay: `${i * 0.5}s` }}
                >
                  <div className={`relative p-8 flex flex-col items-center text-center h-full ${s.isDominant ? "z-[2]" : "z-10"}`}>
                    <div
                      className={`stats-icon w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-colors duration-300 ${s.isDominant
                          ? "bg-cyan-500/10 text-cyan-400"
                          : "bg-white/[0.06] text-white/70"
                        }`}
                      style={{ animationDelay: `${i * 0.3}s` }}
                    >
                      <s.icon size={22} />
                    </div>
                    <div className="text-4xl sm:text-5xl font-black mb-2 tracking-tighter text-white transition-transform duration-300 group-hover:scale-105">
                      <CountUp end={s.value} suffix={s.suffix} />
                    </div>
                    <h3 className="text-[11px] font-bold text-white/80 mb-2 uppercase tracking-[0.2em]">{s.label}</h3>
                    <p className="text-xs text-white/40 leading-relaxed font-light mb-4">{s.detail}</p>

                    {s.extraInfo && (
                      <p className="text-sm font-semibold text-cyan-400 mt-auto mb-3">{s.extraInfo}</p>
                    )}
                    {s.linkUrl && (
                      <a
                        href={s.linkUrl}
                        {...(s.linkUrl !== "#" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="mt-auto inline-flex items-center gap-2 text-[12px] font-semibold rounded-full px-5 py-2 z-20 transition-all duration-300 group/link bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-cyan-500/40 text-cyan-300 hover:from-blue-500/35 hover:to-cyan-500/35 hover:border-cyan-400/70 hover:text-white hover:shadow-[0_0_18px_rgba(0,180,255,0.3)]"
                      >
                        {s.linkText.replace(" ↗", "")}
                        <ExternalLink
                          size={11}
                          className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>      {/* COMPETITIVE & ALGORITHMIC PROWESS */}
      <section className="py-32 relative overflow-hidden bg-white/[0.01] border-y border-white/5">
        <ParallaxLayer multiplier={0.15} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/8 blur-[120px] rounded-full pointer-events-none" />
        <ParallaxLayer multiplier={0.1} className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-purple-500/6 blur-[100px] rounded-full pointer-events-none" />

        <motion.div
          className="container mx-auto px-6 relative z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fastStaggerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <p className="text-cyan-400 font-mono text-[10px] tracking-[0.3em] uppercase mb-4 font-bold">Metrics</p>
            <h2 className="font-heading text-4xl sm:text-5xl font-black text-white" style={{ scrollMarginTop: 'calc(var(--navbar-height, 4rem) + 2rem)' }}>Algorithmic Proficiency</h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            
            {/* BLOCK 1: LEETCODE */}
            <motion.div variants={itemVariants} className="flex flex-col relative">
              <PremiumCard isActive={true} className="flex-1 h-full flex flex-col p-8 lg:p-12 group/card">
                <div className="relative z-10 flex-1 flex flex-col">
                  <h3 className="text-2xl font-black text-white mb-2">LeetCode Performance</h3>
                  <p className="text-sm text-white/50 mb-8 leading-relaxed font-light">
                    Consistent DSA practice with focus on pattern recognition and interview-level problem solving.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {/* Stat Card 1: 625+ */}
                    <PrimaryStatCard className="relative overflow-hidden">
                      {/* Knight Visual inside Solved card */}
                      <div className="absolute right-[-10px] bottom-[-10px] w-24 h-24 pointer-events-none opacity-[0.15] group-hover/card:opacity-40 transition-opacity duration-500 knight-parallax z-0">
                        <svg className="w-full h-full knight-visual" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 52 L20 12 L30 20 L40 12 L50 52" stroke="#00aaff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      
                      <div className="relative z-10">
                        <p className="text-[10px] font-mono text-white/50 uppercase tracking-widest mb-3 font-semibold">Solved</p>
                        <span className="stat-number text-5xl font-black text-white"><CountUp end={PORTFOLIO_STATS.leetcode.problemsSolved} /><span className="text-cyan-400">+</span></span>
                        
                        <p className="text-[10px] font-mono text-white/50 uppercase tracking-widest mb-3 font-semibold">Badge</p>
                        <span className="stat-number text-2xl font-black text-white">{PORTFOLIO_STATS.leetcode.tier}</span>
                      </div>
                    </PrimaryStatCard>
                    
                    {/* Stat Card 2: 1940+ */}
                    <PrimaryStatCard>
                      <p className="text-[10px] font-mono text-white/50 uppercase tracking-widest mb-1 font-semibold">Contest Rating</p>
                      <span className="stat-number text-3xl font-black text-white mb-4 block"><CountUp end={PORTFOLIO_STATS.leetcode.rating} /><span className="text-cyan-400">+</span></span>
                      
                      <p className="text-[10px] font-mono text-white/50 uppercase tracking-widest mb-1 font-semibold">Global Ranking</p>
                      <p className="text-sm font-bold text-white/80">Top {PORTFOLIO_STATS.leetcode.topPercentage}</p>
                    </PrimaryStatCard>
                  </div>

                  {/* PROBLEM-SOLVING FOCUS */}
                  <div className="mb-8 p-5 secondary-stat-box flex-1 flex flex-col">
                    <div>
                      <h4 className="text-xs font-black text-blue-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                        <Zap size={14} /> DSA & Problem-Solving
                      </h4>
                      <p className="text-xs text-white/50 leading-relaxed mb-5">
                        Building efficient solutions through strong fundamentals, clear reasoning, and careful implementation.
                      </p>
                      <div className="grid sm:grid-cols-3 gap-3">
                        <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-3">
                          <p className="text-xs font-bold text-white/85 mb-1">Pattern Recognition</p>
                          <p className="text-[10px] leading-relaxed text-white/40">Identify the right approach faster.</p>
                        </div>
                        <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-3">
                          <p className="text-xs font-bold text-white/85 mb-1">Optimization</p>
                          <p className="text-[10px] leading-relaxed text-white/40">Improve time and space complexity.</p>
                        </div>
                        <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-3">
                          <p className="text-xs font-bold text-white/85 mb-1">Implementation</p>
                          <p className="text-[10px] leading-relaxed text-white/40">Handle edge cases with clean code.</p>
                        </div>
                      </div>
                    </div>
                    <p className="mt-auto pt-5 text-[10px] font-mono uppercase tracking-widest text-white/35">
                      Interview Preparation <span className="text-cyan-400/60 mx-2">•</span> Competitive Programming
                    </p>
                  </div>
                </div>

                <a href="https://leetcode.com/u/invisiblemanfromheart/" className="relative z-10 inline-flex items-center justify-center w-full gap-2 px-6 py-4 rounded-xl bg-white/5 hover:bg-cyan-500/10 text-white font-bold text-sm border border-white/10 hover:border-cyan-500/40 transition-all group mt-auto" data-cursor="view">
                  View LeetCode Profile <ExternalLink size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform text-cyan-400" />
                </a>
              </PremiumCard>
            </motion.div>

            {/* BLOCK 2: CODEFORCES & CODECHEF */}
            <motion.div variants={itemVariants} className="flex flex-col">
              <PremiumCard isActive={true} className="flex-1 h-full flex flex-col p-8 lg:p-12 group/card">
                <div className="relative z-10 flex-1 flex flex-col">
                  <h3 className="text-2xl font-black text-white mb-2">
                    Competitive Programming<br />
                    <span className="text-lg text-white/60">(Codeforces, CodeChef, AtCoder)</span>
                  </h3>
                  <p className="text-sm text-white/50 mb-8 leading-relaxed font-light">
                    Focusing on improving speed, implementation, and contest performance under pressure.
                  </p>
                  
                  <div className="mb-8">
                    <PrimaryStatCard className="!p-8">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 items-center">
                        <div>
                          <p className="text-[10px] font-mono text-white/50 uppercase tracking-widest mb-3 font-semibold">Solved</p>
                          <span className="stat-number text-5xl font-black text-white"><CountUp end={PORTFOLIO_STATS.codeforces.problemsSolved} /><span className="text-blue-400 ">+</span></span>
                        </div>
                        <div className="border-t border-white/10 pt-6 sm:border-t-0 sm:pt-0 sm:border-l sm:pl-8">
                          <p className="text-[10px] font-mono text-white/50 uppercase tracking-widest mb-1 font-semibold">Codeforces Rating</p>
                          <span className="stat-number text-3xl font-black text-white mb-4 block"><CountUp end={PORTFOLIO_STATS.codeforces.rating} /><span className="text-blue-400 ">+</span></span>
                          <p className="text-[10px] font-mono text-white/50 uppercase tracking-widest mb-1 font-semibold">Rank</p>
                          <p className="text-sm font-bold text-white/80">{PORTFOLIO_STATS.codeforces.tier}</p>
                        </div>
                      </div>
                    </PrimaryStatCard>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 mb-8 flex-1">
                    <div className="secondary-stat-box p-5">
                      <p className="text-[10px] font-mono text-white/50 uppercase tracking-widest mb-4 font-semibold">CodeChef</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-1">Stars</p>
                          <p className="text-lg font-bold text-white/80">{PORTFOLIO_STATS.codechef.stars}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-1">Rating</p>
                          <p className="text-lg font-bold text-white/80"><CountUp end={PORTFOLIO_STATS.codechef.rating} /><span className="text-blue-400 ">+</span></p>
                        </div>
                      </div>
                      <p className="mt-4 pt-3 border-t border-white/10 text-[10px] font-mono uppercase tracking-widest text-white/40">
                        DSA Practice <span className="text-orange-400/70 mx-1">•</span> Contest Problem Solving
                      </p>
                    </div>
                    <div className="secondary-stat-box p-5">
                      <p className="text-[10px] font-mono text-white/50 uppercase tracking-widest mb-4 font-semibold">AtCoder</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-1">Rank</p>
                          <p className="text-lg font-bold" style={{ color: PORTFOLIO_STATS.atcoder.tierTextColor }}>{PORTFOLIO_STATS.atcoder.tier} Coder</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-1">Rating</p>
                          <p className="text-lg font-bold text-white/80"><CountUp end={PORTFOLIO_STATS.atcoder.rating} /><span className="text-blue-400 ">+</span></p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-3 mt-auto">
                    <a href="https://codeforces.com/profile/priyanshuguptacoder" className="inline-flex items-center justify-center w-full gap-2 px-6 py-4 rounded-xl bg-white/5 hover:bg-blue-500/10 text-white font-bold text-sm border border-white/10 hover:border-blue-500/40 transition-all group" data-cursor="view">
                      View Codeforces Profile <ExternalLink size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform text-blue-400" />
                    </a>
                    <a href="https://codechef.com/users/priyanshu9696" className="inline-flex items-center justify-center w-full gap-2 px-6 py-4 rounded-xl bg-white/5 hover:bg-orange-500/10 text-white font-bold text-sm border border-white/10 hover:border-orange-500/40 transition-all group" data-cursor="view">
                      View CodeChef Profile <ExternalLink size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform text-orange-400" />
                    </a>
                    <a href="https://atcoder.jp/users/TheAlgoEdge" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center w-full gap-2 px-6 py-4 rounded-xl bg-white/5 hover:bg-green-500/10 text-white font-bold text-sm border border-white/10 hover:border-green-500/40 transition-all group" data-cursor="view">
                      View AtCoder Profile <ExternalLink size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform text-green-400" />
                    </a>
                  </div>
                </div>
              </PremiumCard>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default Hero;
