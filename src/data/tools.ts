// src/data/tools.ts

export interface ToolMeta {
  slug: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  featured: boolean;
}

export const tools: ToolMeta[] = [
  {
    slug: "json-formatter",
    name: "JSON Formatter",
    description: "Format, validate, and beautify JSON data with tree view navigation",
    category: "Data",
    icon: "Braces",
    featured: true,
  },
  {
    slug: "base64",
    name: "Base64 Encoder",
    description: "Encode and decode text, images, and files to/from Base64 format",
    category: "Encoding",
    icon: "Binary",
    featured: true,
  },
  {
    slug: "url-encoder",
    name: "URL Encoder",
    description: "Encode and decode URL strings with batch processing support",
    category: "Encoding",
    icon: "Link",
    featured: true,
  },
  {
    slug: "m3u8-player",
    name: "M3U8 Player",
    description: "Play HLS video streams online with built-in sample videos and history",
    category: "Video",
    icon: "Play",
    featured: false,
  },
  {
    slug: "regex-tester",
    name: "Regex Tester",
    description: "Test regular expressions with real-time highlighting and 50+ built-in templates",
    category: "Text",
    icon: "Code2",
    featured: false,
  },
  {
    slug: "diff-checker",
    name: "Diff Checker",
    description: "Compare text differences with inline highlighting and one-click merge",
    category: "Text",
    icon: "GitCompare",
    featured: false,
  },
  {
    slug: "jwt-decoder",
    name: "JWT Decoder",
    description: "Decode JWT tokens — inspect header and payload with expiry detection",
    category: "Security",
    icon: "Key",
    featured: false,
  },
  {
    slug: "markdown-preview",
    name: "Markdown Preview",
    description: "Live preview Markdown with GitHub-flavored rendering and HTML export",
    category: "Text",
    icon: "FileText",
    featured: false,
  },
  {
    slug: "color-converter",
    name: "Color Converter",
    description: "Convert between HEX, RGB, HSL, and HSV with color picker and palette",
    category: "CSS",
    icon: "Palette",
    featured: false,
  },
  {
    slug: "uuid-generator",
    name: "UUID Generator",
    description: "Generate UUID v1 and v4 in batch with one-click copy and export",
    category: "Generator",
    icon: "Fingerprint",
    featured: false,
  },
  {
    slug: "timestamp-converter",
    name: "Timestamp Converter",
    description: "Convert between Unix timestamps and human-readable dates",
    category: "Converter",
    icon: "Clock",
    featured: false,
  },
  {
    slug: "html-entity",
    name: "HTML Entity",
    description: "Encode and decode HTML entities for safe markup embedding",
    category: "Encoding",
    icon: "Code",
    featured: false,
  },
  {
    slug: "css-gradient",
    name: "CSS Gradient",
    description: "Visual CSS gradient generator with live preview and code export",
    category: "CSS",
    icon: "Paintbrush",
    featured: false,
  },
  {
    slug: "lorem-ipsum",
    name: "Lorem Ipsum",
    description: "Generate placeholder text with customizable paragraphs and word counts",
    category: "Generator",
    icon: "Type",
    featured: false,
  },
];

export const categories = [...new Set(tools.map((t) => t.category))];

export function getTool(slug: string): ToolMeta | undefined {
  return tools.find((t) => t.slug === slug);
}

export function getToolsByCategory(category: string): ToolMeta[] {
  return tools.filter((t) => t.category === category);
}
