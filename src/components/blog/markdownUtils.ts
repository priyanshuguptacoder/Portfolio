export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function normalizeContent(raw: string): string {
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

    if (i === 0 && trimmed.startsWith("# ")) {
      continue;
    }

    if (trimmed.startsWith("#")) {
      result.push(line);
      continue;
    }

    const isLikelyH2 =
      trimmed.length > 0 &&
      trimmed.length <= 72 &&
      !trimmed.endsWith(".") &&
      !trimmed.endsWith(",") &&
      !trimmed.endsWith(":") &&
      !trimmed.startsWith("-") &&
      !trimmed.startsWith("*") &&
      !trimmed.startsWith("|") &&
      !trimmed.startsWith("Input:") &&
      !trimmed.startsWith("Output:") &&
      !trimmed.match(/^\d+\./) &&
      !trimmed.match(/^[a-z]/) &&
      i > 0 &&
      lines[i - 1].trim() === "" &&
      i < lines.length - 1 &&
      lines[i + 1].trim() !== "";

    if (isLikelyH2) {
      result.push(`## ${trimmed}`);
    } else {
      result.push(line);
    }
  }

  return result.join("\n").trim();
}

export function extractHeadings(raw: string): TocHeading[] {
  const normalized = normalizeContent(raw);
  const lines = normalized.split("\n");
  const headings: TocHeading[] = [];
  let inCode = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith("```")) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;

    if (trimmed.startsWith("## ")) {
      const text = trimmed.slice(3).trim();
      headings.push({ id: slugifyHeading(text), text, level: 2 });
    } else if (trimmed.startsWith("### ")) {
      const text = trimmed.slice(4).trim();
      headings.push({ id: slugifyHeading(text), text, level: 3 });
    }
  }

  return headings;
}
