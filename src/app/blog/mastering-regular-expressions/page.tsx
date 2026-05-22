// src/app/blog/mastering-regular-expressions/page.tsx
import type { Metadata } from "next";
import BlogLayout from "@/components/BlogLayout";
import Link from "next/link";
import { getArticle } from "@/data/blog";

const article = getArticle("mastering-regular-expressions")!;

export const metadata: Metadata = {
  title: "Mastering Regular Expressions: From Basics to Advanced Patterns | DevToolkit Blog",
  description: article.description,
};

export default function Article() {
  return (
    <BlogLayout {...article}>
      <p>
        Regular expressions are the Swiss Army knife of text processing. A single line of regex can replace dozens of lines of string manipulation code. But regex has a reputation for being cryptic and unreadable — a reputation that is mostly undeserved once you understand the underlying mechanics.
      </p>

      <p>
        This guide takes you from literal character matching to advanced constructs like lookaheads and backreferences. Every pattern is tested and explained with concrete examples you can try in the <Link href="/tools/regex-tester/">DevToolkit Regex Tester</Link>.
      </p>

      <h2>Part 1: The Building Blocks</h2>

      <h3>Literal Characters</h3>

      <p>
        The simplest regex is a literal string. The pattern <code>hello</code> matches exactly the characters "hello" in order. Spaces, digits, and punctuation are also literals — <code>404 Not Found</code> matches that exact string.
      </p>

      <h3>Character Classes</h3>

      <p>
        Square brackets define a set of characters to match. <code>[aeiou]</code> matches any single vowel. <code>[0-9]</code> matches any digit. <code>[a-zA-Z]</code> matches any letter. You can combine ranges: <code>[a-zA-Z0-9_]</code> matches any word character (equivalent to <code>\w</code>). Negating a class with <code>^</code> at the start — <code>[^0-9]</code> — matches any character that is NOT a digit.
      </p>

      <h3>Predefined Character Classes (Shorthands)</h3>

      <table>
        <thead><tr><th>Shorthand</th><th>Meaning</th><th>Equivalent</th></tr></thead>
        <tbody>
          <tr><td><code>\d</code></td><td>Any digit</td><td><code>[0-9]</code></td></tr>
          <tr><td><code>\w</code></td><td>Any word character</td><td><code>[a-zA-Z0-9_]</code></td></tr>
          <tr><td><code>\s</code></td><td>Any whitespace</td><td><code>[ \t\n\r]</code></td></tr>
          <tr><td><code>\D</code></td><td>Any non-digit</td><td><code>[^0-9]</code></td></tr>
          <tr><td><code>\W</code></td><td>Any non-word character</td><td><code>[^a-zA-Z0-9_]</code></td></tr>
          <tr><td><code>\S</code></td><td>Any non-whitespace</td><td><code>[^ \t\n\r]</code></td></tr>
          <tr><td><code>.</code></td><td>Any character except newline</td><td>—</td></tr>
        </tbody>
      </table>

      <h3>Anchors: Matching Position, Not Characters</h3>

      <p>
        Anchors do not match characters — they match positions within the string. <code>^</code> matches the start of the string (or start of a line with the <code>m</code> flag). <code>$</code> matches the end. <code>\b</code> matches a word boundary — the position between a word character and a non-word character.
      </p>

      <p>
        <code>^\d+$</code> matches a string that consists entirely of digits — the <code>^</code> anchors to the start, <code>\d+</code> matches one or more digits, and <code>$</code> anchors to the end. Without the anchors, <code>\d+</code> would match digits anywhere in the string.
      </p>

      <h3>Quantifiers: Controlling Repetition</h3>

      <table>
        <thead><tr><th>Quantifier</th><th>Meaning</th></tr></thead>
        <tbody>
          <tr><td><code>?</code></td><td>Zero or one (optional)</td></tr>
          <tr><td><code>*</code></td><td>Zero or more</td></tr>
          <tr><td><code>+</code></td><td>One or more</td></tr>
          <tr><td><code>{'{n}'}</code></td><td>Exactly n times</td></tr>
          <tr><td><code>{'{n,}'}</code></td><td>At least n times</td></tr>
          <tr><td><code>{'{n,m}'}</code></td><td>Between n and m times</td></tr>
        </tbody>
      </table>

      <p>
        Quantifiers are greedy by default — they match as many characters as possible. Adding <code>?</code> after a quantifier makes it lazy: <code>+?</code> matches as few characters as possible while still allowing the overall pattern to succeed. This distinction matters when your pattern contains multiple quantified groups.
      </p>

      <h2>Part 2: Grouping and Capturing</h2>

      <h3>Capturing Groups</h3>

      <p>
        Parentheses create a capturing group. The pattern <code>(\d{3})-(\d{4})</code> matches a phone number segment like "123-4567" and captures "123" as group 1 and "4567" as group 2. You can reference captured groups later in the replacement string using <code>$1</code>, <code>$2</code>, etc.
      </p>

      <h3>Non-Capturing Groups</h3>

      <p>
        <code>(?:...)</code> groups without capturing. Use this when you need to apply a quantifier to a group but do not need to extract the result. <code>(?:https?://)?(.*)</code> optionally matches a protocol prefix but only captures the rest of the URL.
      </p>

      <h3>Backreferences</h3>

      <p>
        Backreferences let you match the same text that was captured earlier. <code>(\w+)\s+\1</code> matches a repeated word — <code>\1</code> references whatever was captured by the first group. This pattern matches "the the" but not "the quick".
      </p>

      <h2>Part 3: Lookaheads and Lookbehinds</h2>

      <p>
        Lookarounds match a position based on what comes before or after it, without consuming those characters.
      </p>

      <p>
        <strong>Positive lookahead</strong> (<code>(?=...)</code>): asserts that what follows matches the pattern. <code>\d+(?=\.\d{2})</code> matches digits that are followed by a decimal point and exactly two digits — useful for matching the dollar amount in "$123.45" without capturing the cents.
      </p>

      <p>
        <strong>Negative lookahead</strong> (<code>(?!...)</code>): asserts that what follows does NOT match. <code>(?!.*\.test\.).*\.com$</code> matches .com domains that do not contain ".test." in them.
      </p>

      <p>
        <strong>Positive lookbehind</strong> (<code>(?&lt;=...)</code>): asserts that what precedes matches. <code>(?&lt;=\$)\d+</code> matches digits preceded by a dollar sign, without including the dollar sign in the match.
      </p>

      <p>
        <strong>Negative lookbehind</strong> (<code>(?&lt;!...)</code>): asserts that what precedes does NOT match. <code>(?&lt;!-)\d+</code> matches digits not preceded by a minus sign.
      </p>

      <h2>Part 4: Practical Patterns</h2>

      <h3>Email Validation</h3>

      <p>
        A reasonable email pattern (not RFC-compliant but practical for most applications):
      </p>

      <pre><code>{`^[\\w.-]+@[\\w.-]+\\.\\w{2,}$`}</code></pre>

      <p>
        This matches <code>user@example.com</code>, <code>first.last@sub.domain.co.uk</code>, and rejects obviously invalid formats. For full RFC 5322 compliance, you would need a much more complex pattern — but in practice, the right approach is to send a verification email rather than validate exhaustively with regex.
      </p>

      <h3>URL Extraction</h3>

      <pre><code>{`https?://[\\w.-]+(:\\d+)?(/[\\w./-]*)?`}</code></pre>

      <p>
        This matches HTTP and HTTPS URLs with optional port numbers and paths. Use the <code>g</code> flag to find all URLs in a block of text.
      </p>

      <h3>IPv4 Address</h3>

      <pre><code>{`^((25[0-5]|2[0-4]\\d|1\\d{2}|[1-9]?\\d)\\.){3}(25[0-5]|2[0-4]\\d|1\\d{2}|[1-9]?\\d)$`}</code></pre>

      <p>
        This correctly validates IPv4 addresses, rejecting octets above 255 and leading zeros. Try it in the <Link href="/tools/regex-tester/">Regex Tester</Link> against valid and invalid IP addresses.
      </p>

      <h2>Part 5: Flags That Change Behavior</h2>

      <table>
        <thead><tr><th>Flag</th><th>Effect</th></tr></thead>
        <tbody>
          <tr><td><code>g</code></td><td>Global — find all matches, not just the first</td></tr>
          <tr><td><code>i</code></td><td>Case-insensitive — <code>[a-z]</code> also matches <code>[A-Z]</code></td></tr>
          <tr><td><code>m</code></td><td>Multiline — <code>^</code> and <code>$</code> match start/end of each line, not just the whole string</td></tr>
          <tr><td><code>s</code></td><td>Dotall — <code>.</code> also matches newline characters</td></tr>
          <tr><td><code>u</code></td><td>Unicode — enables full Unicode matching (important for non-ASCII text)</td></tr>
        </tbody>
      </table>

      <h2>Testing Your Regex</h2>

      <p>
        The best way to learn regex is to experiment. Open the <Link href="/tools/regex-tester/">DevToolkit Regex Tester</Link>, pick a template from the Common Patterns library, and start modifying it. Change quantifiers, add anchors, try different flags. See the matches update instantly. This feedback loop is far faster than writing code, running it, and checking the output.
      </p>

      <p>
        Regex is not magic — it is a precise notation for describing patterns in text. Master the building blocks, understand greediness, and you will go from copy-pasting Stack Overflow answers to confidently writing your own patterns.
      </p>
    </BlogLayout>
  );
}
