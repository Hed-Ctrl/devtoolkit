// src/app/blog/url-encoding-guide/page.tsx
import type { Metadata } from "next";
import BlogLayout from "@/components/BlogLayout";
import Link from "next/link";
import { getArticle } from "@/data/blog";

const article = getArticle("url-encoding-guide")!;

export const metadata: Metadata = {
  title: "URL Encoding Explained: Why Your URLs Break and How to Fix Them | DevToolkit Blog",
  description: article.description,
};

export default function Article() {
  return (
    <BlogLayout {...article}>
      <p>
        You have probably seen <code>%20</code> in a URL and wondered what it meant. Or pasted a URL with Chinese characters into a browser and watched it transform into a string of percent signs and hex digits. This is URL encoding — also called percent-encoding — and it is one of those fundamental web technologies that every developer encounters but few fully understand.
      </p>

      <p>
        This guide explains what URL encoding is, which characters get encoded and why, and the most common pitfalls that break URLs in production.
      </p>

      <h2>Why URLs Need Encoding</h2>

      <p>
        URLs are restricted to a specific set of characters defined by RFC 3986. The allowed set includes: letters (A-Z, a-z), digits (0-9), and a small set of special characters called "reserved" and "unreserved" characters (<code>- _ . ~</code> and <code>: / ? # [ ] @ ! $ & ' ( ) * + , ; =</code>).
      </p>

      <p>
        Everything else — spaces, non-ASCII characters like Chinese or Arabic, binary data — must be percent-encoded. The encoding replaces each disallowed byte with a percent sign followed by two hexadecimal digits representing the byte's value. For example, the space character (ASCII 32, hex 0x20) becomes <code>%20</code>.
      </p>

      <h2>The Encoding Table: Characters You Will See</h2>

      <table>
        <thead><tr><th>Character</th><th>Encoded</th><th>Why</th></tr></thead>
        <tbody>
          <tr><td>Space</td><td><code>%20</code></td><td>Spaces are not allowed in URLs. Browsers sometimes accept <code>+</code> as a space in query strings (legacy <code>application/x-www-form-urlencoded</code> behavior), but <code>%20</code> is the correct encoding.</td></tr>
          <tr><td><code>#</code></td><td><code>%23</code></td><td>Unencoded <code>#</code> starts the fragment identifier. If your data contains a literal hash, encode it.</td></tr>
          <tr><td><code>&amp;</code></td><td><code>%26</code></td><td>Unencoded <code>&amp;</code> separates query parameters. A literal ampersand in a value will split your query string incorrectly.</td></tr>
          <tr><td><code>+</code></td><td><code>%2B</code></td><td>In query strings, <code>+</code> is often decoded as a space (legacy behavior). Encode literal plus signs to avoid ambiguity.</td></tr>
          <tr><td><code>/</code></td><td><code>%2F</code></td><td>Slashes separate path segments. If your path parameter contains a slash, encode it — though some frameworks handle this differently.</td></tr>
          <tr><td><code>?</code></td><td><code>%3F</code></td><td>Unencoded <code>?</code> starts the query string. A literal question mark must be encoded.</td></tr>
          <tr><td><code>=</code></td><td><code>%3D</code></td><td>Unencoded <code>=</code> separates query parameter keys from values. A literal equals sign must be encoded.</td></tr>
        </tbody>
      </table>

      <h2>Reserved vs. Unreserved Characters</h2>

      <p>
        RFC 3986 divides URL characters into two groups:
      </p>

      <ul>
        <li><strong>Unreserved:</strong> <code>A-Z a-z 0-9 - _ . ~</code> — These never need encoding. They have no special meaning in any URL component.</li>
        <li><strong>Reserved:</strong> <code>: / ? # [ ] @ ! $ & ' ( ) * + , ; =</code> — These have special meaning in specific URL components. They only need encoding when used as literal data (not as delimiters). For example, <code>/</code> is a path delimiter — you would not encode every slash in a URL path, only a slash that is part of a path segment's value.</li>
      </ul>

      <p>
        This distinction is the source of many encoding bugs: encoding a reserved character when it should be a delimiter, or failing to encode it when it should be data.
      </p>

      <h2>URL Components and When to Encode</h2>

      <p>
        Different URL components have different rules. Consider this URL:
      </p>

      <pre><code>https://example.com/path/to/page?name=John+Doe&amp;city=New%20York#section</code></pre>

      <ul>
        <li><strong>Scheme</strong> (<code>https</code>) — No encoding needed (always ASCII letters, digits, <code>+</code>, <code>-</code>, <code>.</code>).</li>
        <li><strong>Host</strong> (<code>example.com</code>) — No encoding for ASCII hostnames. International domain names use Punycode, not percent-encoding.</li>
        <li><strong>Path</strong> (<code>/path/to/page</code>) — Each segment is percent-encoded separately. Slashes between segments are delimiters; slashes within a segment must be encoded as <code>%2F</code>.</li>
        <li><strong>Query string</strong> (<code>?name=John+Doe&amp;city=New%20York</code>) — Key and value are encoded separately. <code>encodeURIComponent()</code> in JavaScript handles this correctly. Never use <code>encodeURI()</code> for query strings — it does not encode <code>&amp;</code>, <code>=</code>, or <code>?</code>.</li>
        <li><strong>Fragment</strong> (<code>#section</code>) — Similar encoding rules to the query string. Fragments are client-side only and are never sent to the server.</li>
      </ul>

      <h2>The JavaScript Encoding Trap</h2>

      <p>
        JavaScript has two URL encoding functions, and using the wrong one is a classic bug:
      </p>

      <ul>
        <li><code>encodeURI()</code> — Encodes a complete URL, preserving reserved characters that are part of the URL structure (<code>: / ? # [ ] @</code>). Does <strong>not</strong> encode <code>&amp; = +</code>. Use this for encoding full URLs, never for query string values.</li>
        <li><code>encodeURIComponent()</code> — Encodes a single URL component (a query parameter value, a path segment). Encodes <strong>every</strong> reserved character except <code>- _ . ! ~ * ' ( )</code>. Use this for encoding values that go into query strings or path segments.</li>
      </ul>

      <pre><code>{`const name = "John Doe & Sons";
console.log(encodeURI(name));          // "John%20Doe%20&%20Sons" — WRONG, & not encoded
console.log(encodeURIComponent(name)); // "John%20Doe%20%26%20Sons" — CORRECT`}</code></pre>

      <h2>International Characters and UTF-8</h2>

      <p>
        Non-ASCII characters (Chinese, Arabic, emoji, accented Latin) are encoded using UTF-8 byte sequences, with each byte percent-encoded. For example, the Chinese character "中" (U+4E2D) encodes to UTF-8 as three bytes: <code>E4 B8 AD</code>, which becomes <code>%E4%B8%AD</code> in a URL.
      </p>

      <p>
        This is why a URL like <code>https://example.com/搜索</code> becomes <code>https://example.com/%E6%90%9C%E7%B4%A2</code> in the browser's address bar. The browser displays the decoded form for readability but sends the encoded form over the wire. Every browser, server, and HTTP library handles this consistently — but only if you use UTF-8. If your server expects a different encoding (like GBK for Chinese), the percent-encoded bytes will decode to different characters on each end.
      </p>

      <h2>Troubleshooting Common URL Encoding Bugs</h2>

      <p>
        <strong>Bug 1: Double encoding.</strong> You call <code>encodeURIComponent()</code> on a value that is already encoded. <code>%20</code> becomes <code>%2520</code> (the <code>%</code> gets encoded to <code>%25</code>). The fix: always know whether your input is already encoded. If in doubt, decode first, then re-encode.
      </p>

      <p>
        <strong>Bug 2: Encoding the entire URL.</strong> Running <code>encodeURIComponent()</code> on a complete URL turns <code>https://example.com/path</code> into <code>https%3A%2F%2Fexample.com%2Fpath</code> — not what you want. Use <code>encodeURI()</code> for full URLs, <code>encodeURIComponent()</code> for individual components.
      </p>

      <p>
        <strong>Bug 3: The plus sign problem.</strong> In <code>application/x-www-form-urlencoded</code> POST bodies (HTML forms), spaces are encoded as <code>+</code>, not <code>%20</code>. Some server frameworks decode <code>+</code> to space in query strings as well. This is legacy behavior but remains common. If you need a literal <code>+</code> in a query string, encode it as <code>%2B</code>.
      </p>

      <p>
        Need to encode or decode a URL right now? Open the <Link href="/tools/url-encoder/">DevToolkit URL Encoder/Decoder</Link>. Paste your text, choose encode or decode, and get the result instantly. The tool handles batch processing — paste multiple lines and encode them all at once.
      </p>
    </BlogLayout>
  );
}
