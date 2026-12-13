import { Mail, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { trackContactClick } from "@/lib/analytics";

const codingProfiles = [
  { label: "LeetCode", href: "https://leetcode.com/u/invisiblemanfromheart/" },
  { label: "Codeforces", href: "https://codeforces.com/profile/invisiblemanfromheart" },
  { label: "CodeChef", href: "https://www.codechef.com/users/invisibleman01" },
  { label: "AtCoder", href: "https://atcoder.jp/users/priyanshu_01" },
];

const Contact = () => {
  return (
    <section
      id="contact"
      className="border-b border-[rgba(18,20,23,0.10)] bg-white"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 items-start">
          <div className="lg:col-span-6 space-y-4">
            <p className="font-mono text-xs font-medium text-[#1D4ED8]">
              06 / Contact
            </p>
            <h2
              className="font-display font-bold tracking-[-0.025em] text-[#121417]"
              style={{ fontSize: "clamp(1.85rem, 3.2vw, 2.5rem)" }}
            >
              Get in Touch
            </h2>
            <p className="max-w-[52ch] text-base leading-relaxed text-[#525760]">
              Open to software engineering internships, full-stack projects, open-source collaboration, and technical conversations.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="mailto:priyanshuguptanitian9696@gmail.com"
                onClick={() => trackContactClick("email")}
                className="inline-flex items-center gap-2 rounded-md bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Send Email
              </a>
              <a
                href="https://www.linkedin.com/in/priyanshuguptacoder/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick("linkedin")}
                className="inline-flex items-center gap-2 rounded-md border border-[rgba(18,20,23,0.16)] bg-[#FAF9F5] px-4 py-2.5 text-sm font-medium text-[#121417] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href="https://github.com/priyanshuguptacoder"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick("github")}
                className="inline-flex items-center gap-2 rounded-md border border-[rgba(18,20,23,0.16)] bg-[#FAF9F5] px-4 py-2.5 text-sm font-medium text-[#121417] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl border border-[rgba(18,20,23,0.10)] bg-[#FAF9F5] p-6 space-y-5">
            <div>
              <p className="font-mono text-xs text-[#525760]">Direct Email</p>
              <a
                href="mailto:priyanshuguptanitian9696@gmail.com"
                onClick={() => trackContactClick("email_copy_link")}
                className="mt-1 inline-block font-mono text-sm font-medium text-[#121417] hover:text-[#1D4ED8] transition-colors break-all"
              >
                priyanshuguptanitian9696@gmail.com
              </a>
            </div>

            <div className="border-t border-[rgba(18,20,23,0.10)] pt-4">
              <p className="font-mono text-xs text-[#525760] mb-3">
                Competitive Programming Profiles
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {codingProfiles.map((profile) => (
                  <a
                    key={profile.label}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-md border border-[rgba(18,20,23,0.10)] bg-white px-3.5 py-2.5 font-mono text-xs font-medium text-[#121417] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
                  >
                    <span>{profile.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#525760]" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
