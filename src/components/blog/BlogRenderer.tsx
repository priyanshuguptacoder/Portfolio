import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

interface BlogRendererProps {
  content: string;
}

function normalizeContent(raw: string): string {
  const lines = raw.split("\n");
  const result: string[] = [];
  let inCodeBlock = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed.startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      result.push(line);
      continue;
    }

    if (inCodeBlock) {
      result.push(line);
      continue;
    }

    const isLikelyH2 =
      trimmed.length > 0 &&
      trimmed.length <= 80 &&
      !trimmed.endsWith(".") &&
      !trimmed.endsWith(",") &&
      !trimmed.endsWith(":") &&
      !trimmed.startsWith("-") &&
      !trimmed.startsWith("*") &&
      !trimmed.startsWith("|") &&
      !trimmed.match(/^\d+\./) &&
      !trimmed.match(/^[a-z]/) &&
      i > 0 &&
      lines[i - 1].trim() === "" &&
      i < lines.length - 1 &&
      lines[i + 1].trim() !== "";

    if (trimmed.startsWith("#")) {
      result.push(line);
      continue;
    }

    if (isLikelyH2) {
      result.push(`## ${trimmed}`);
    } else {
      result.push(line);
    }
  }

  return result.join("\n");
}

const components: Components = {
  h1: ({ children }) => (
    <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#121417] mt-10 mb-5 leading-tight tracking-tight">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="font-display text-2xl font-bold text-[#121417] mt-10 mb-4 leading-snug border-b border-[rgba(18,20,23,0.10)] pb-2.5">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="font-display text-xl font-bold text-[#121417] mt-8 mb-3 leading-snug">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="font-mono text-xs font-semibold text-[#1D4ED8] mt-6 mb-2 uppercase tracking-wider">
      {children}
    </h4>
  ),
  p: ({ children }) => (
    <p className="text-[#2D3138] text-base leading-[1.75] mb-5">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="space-y-2 mb-5 pl-0 list-none">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal list-inside space-y-2 mb-5 text-[#2D3138] text-base leading-relaxed">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="flex items-start gap-2.5 text-[#2D3138] text-base leading-relaxed">
      <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#1D4ED8] shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </li>
  ),
  code: ({ className, children }) => {
    const isBlock = Boolean(className) || String(children).includes("\n");
    if (!isBlock) {
      return (
        <code className="bg-[#F2F0EA] text-[#1D4ED8] px-1.5 py-0.5 rounded text-[13px] font-mono border border-[rgba(18,20,23,0.08)]">
          {children}
        </code>
      );
    }
    return (
      <code className="block text-[13px] font-mono text-[#F5F5F0] leading-relaxed whitespace-pre">
        {children}
      </code>
    );
  },
  pre: ({ children }) => (
    <pre className="bg-[#121417] text-[#F5F5F0] border border-[rgba(18,20,23,0.16)] rounded-xl p-5 overflow-x-auto mb-6 text-[13px] leading-relaxed">
      {children}
    </pre>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border border-[rgba(18,20,23,0.12)] bg-[#F2F0EA]/60 px-5 py-3.5 my-6 text-[#525760] italic text-base leading-relaxed rounded-lg">
      {children}
    </blockquote>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto mb-6 rounded-xl border border-[rgba(18,20,23,0.12)] bg-white">
      <table className="w-full text-sm border-collapse">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-[#F2F0EA] border-b border-[rgba(18,20,23,0.10)]">
      {children}
    </thead>
  ),
  th: ({ children }) => (
    <th className="text-left px-4 py-3 text-[#121417] font-mono font-semibold text-xs uppercase tracking-wider">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-3 text-[#2D3138] border-b border-[rgba(18,20,23,0.06)]">
      {children}
    </td>
  ),
  hr: () => (
    <hr className="border-none h-px bg-[rgba(18,20,23,0.10)] my-10" />
  ),
  strong: ({ children }) => (
    <strong className="text-[#121417] font-semibold">{children}</strong>
  ),
  em: ({ children }) => (
    <em className="text-[#525760] italic">{children}</em>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      className="text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-2 transition-colors"
    >
      {children}
    </a>
  ),
};

const BlogRenderer = ({ content }: BlogRendererProps) => {
  const normalized = normalizeContent(content);

  return (
    <div className="blog-content max-w-none">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {normalized}
      </ReactMarkdown>
    </div>
  );
};

export default BlogRenderer;
