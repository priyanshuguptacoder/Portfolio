import React, { useState } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { Check, Copy } from "lucide-react";
import { normalizeContent, slugifyHeading } from "./markdownUtils";

interface BlogRendererProps {
  content: string;
}

function extractTextFromChildren(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractTextFromChildren).join("");
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractTextFromChildren(node.props.children);
  }
  return "";
}

const CodeBlockWithCopy = ({ children }: { children: React.ReactNode }) => {
  const [copied, setCopied] = useState(false);

  let language = "code";
  if (React.isValidElement<{ className?: string }>(children)) {
    const cls = children.props.className ?? "";
    const match = cls.match(/language-([\w-]+)/);
    if (match) language = match[1];
  }

  const handleCopy = async () => {
    const codeText = extractTextFromChildren(children);
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[rgba(40,34,23,0.16)] bg-[#16181D] shadow-sm">
      <div className="flex items-center justify-between border-b border-white/10 bg-[#1D2027] px-4 py-2 font-mono text-[11px] text-[#9CA3AF]">
        <span className="uppercase tracking-wider">{language}</span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-[#E5E7EB] hover:bg-white/10 transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-5 text-[13px] leading-relaxed text-[#F5F5F0]">
        {children}
      </pre>
    </div>
  );
};

const components: Components = {
  h1: ({ children }) => (
    <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1D1C19] mt-10 mb-5 leading-tight tracking-tight">
      {children}
    </h1>
  ),
  h2: ({ children }) => {
    const id = slugifyHeading(extractTextFromChildren(children));
    return (
      <h2
        id={id}
        className="scroll-mt-24 font-display text-2xl font-bold text-[#1D1C19] mt-11 mb-4 leading-snug border-b border-[rgba(40,34,23,0.10)] pb-2.5"
      >
        {children}
      </h2>
    );
  },
  h3: ({ children }) => {
    const id = slugifyHeading(extractTextFromChildren(children));
    return (
      <h3
        id={id}
        className="scroll-mt-24 font-display text-xl font-bold text-[#1D1C19] mt-8 mb-3 leading-snug"
      >
        {children}
      </h3>
    );
  },
  h4: ({ children }) => (
    <h4 className="font-mono text-xs font-semibold text-[#2457E6] mt-6 mb-2 uppercase tracking-wider">
      {children}
    </h4>
  ),
  p: ({ children }) => (
    <p className="text-[#2D2B27] text-base md:text-[17px] leading-[1.78] mb-5">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="space-y-2.5 mb-5 pl-0 list-none">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal list-inside space-y-2.5 mb-5 text-[#2D2B27] text-base md:text-[17px] leading-relaxed">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="flex items-start gap-2.5 text-[#2D2B27] text-base md:text-[17px] leading-relaxed">
      <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#2457E6] shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </li>
  ),
  code: ({ className, children }) => {
    const isBlock = Boolean(className) || String(children).includes("\n");
    if (!isBlock) {
      return (
        <code className="bg-[#EFECE3] text-[#2457E6] px-1.5 py-0.5 rounded text-[13px] font-mono border border-[rgba(40,34,23,0.08)]">
          {children}
        </code>
      );
    }
    return (
      <code className={`block text-[13px] font-mono leading-relaxed whitespace-pre ${className ?? ""}`}>
        {children}
      </code>
    );
  },
  pre: ({ children }) => <CodeBlockWithCopy>{children}</CodeBlockWithCopy>,
  blockquote: ({ children }) => (
    <blockquote className="border border-[rgba(40,34,23,0.12)] bg-[#F3EEDF]/70 px-5 py-4 my-6 text-[#4A463F] italic text-base leading-relaxed rounded-xl">
      {children}
    </blockquote>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto my-6 rounded-xl border border-[rgba(40,34,23,0.12)] bg-[#FFFEFA]">
      <table className="w-full text-sm border-collapse">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-[#F3EEDF] border-b border-[rgba(40,34,23,0.10)]">{children}</thead>
  ),
  th: ({ children }) => (
    <th className="text-left px-4 py-3 text-[#1D1C19] font-mono font-semibold text-xs uppercase tracking-wider">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-3 text-[#2D2B27] border-b border-[rgba(40,34,23,0.06)]">
      {children}
    </td>
  ),
  img: ({ src, alt }) => (
    <img
      src={src}
      alt={alt ?? ""}
      loading="lazy"
      className="my-6 w-full rounded-xl border border-[rgba(40,34,23,0.12)]"
    />
  ),
  hr: () => <hr className="border-none h-px bg-[rgba(40,34,23,0.10)] my-10" />,
  strong: ({ children }) => (
    <strong className="text-[#1D1C19] font-semibold">{children}</strong>
  ),
  em: ({ children }) => <em className="text-[#68645D] italic">{children}</em>,
  a: ({ href, children }) => (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      className="text-[#2457E6] hover:text-[#1D4ED8] underline underline-offset-2 transition-colors"
    >
      {children}
    </a>
  ),
};

const BlogRenderer = ({ content }: BlogRendererProps) => {
  const normalized = normalizeContent(content);

  return (
    <div className="blog-content max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={components}
      >
        {normalized}
      </ReactMarkdown>
    </div>
  );
};

export default BlogRenderer;
