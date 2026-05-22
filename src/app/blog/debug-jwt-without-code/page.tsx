// src/app/blog/debug-jwt-without-code/page.tsx
import type { Metadata } from "next";
import BlogLayout from "@/components/BlogLayout";
import { getArticle } from "@/data/blog";

const article = getArticle("debug-jwt-without-code")!;

export const metadata: Metadata = {
  title: "How to Debug JWTs Without Writing Code | DevToolkit Blog",
  description: article.description,
};

export default function Article() {
  return (
    <BlogLayout {...article}>
      <p>
        JSON Web Tokens (JWTs) are everywhere in modern web development. They authenticate API requests, carry session data, and secure microservice communication. But when something goes wrong — a 401 Unauthorized response, an expired token, or confusing claims — debugging JWTs can feel like untangling a knot. You copy the token, paste it somewhere, try to decode it, and stare at what looks like random gibberish.
      </p>

      <p>
        Here is the good news: you do not need to write a single line of code to debug most JWT issues. With the right approach and a browser-based decoder, you can inspect, validate, and troubleshoot JWTs faster than writing a debugging script. This guide shows you how.
      </p>

      <h2>What Makes Up a JWT?</h2>

      <p>
        Before debugging, you need to know what you are looking at. A JWT consists of three parts separated by dots:
      </p>

      <pre><code>header.payload.signature</code></pre>

      <p>
        Each part is Base64url-encoded JSON. Let us break down a real token:
      </p>

      <pre><code>{`eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9
.
eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ
.
SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c`}</code></pre>

      <p>
        <strong>The header</strong> (first segment) contains metadata about the token: which algorithm was used to sign it (HS256, RS256, etc.) and the token type (JWT). <strong>The payload</strong> (second segment) contains the claims — the actual data the token carries, like user ID, roles, permissions, and expiration time. <strong>The signature</strong> (third segment) is a cryptographic hash that verifies the token was not tampered with.
      </p>

      <h2>Step 1: Decode Without Code</h2>

      <p>
        The fastest way to inspect a JWT is to paste it into the <a href="/tools/jwt-decoder/">DevToolkit JWT Decoder</a>. Paste the entire token and click Decode. Instantly, you see the header and payload as formatted, readable JSON. No <code>atob()</code>, no <code>JSON.parse()</code>, no splitting strings manually.
      </p>

      <p>
        The header will typically look like this:
      </p>

      <pre><code>{`{
  "alg": "HS256",
  "typ": "JWT"
}`}</code></pre>

      <p>
        Pay attention to the <code>alg</code> field. HS256 means the token is signed with a symmetric HMAC using SHA-256. RS256 means asymmetric RSA signing. If you see <code>"alg": "none"</code>, the token is unsigned — which is a critical security vulnerability in production. Some JWT libraries have historically been vulnerable to "alg none" attacks where an attacker crafts a token with no signature and the server accepts it.
      </p>

      <p>
        The payload is where the real debugging happens. A typical payload looks like:
      </p>

      <pre><code>{`{
  "sub": "1234567890",
  "name": "John Doe",
  "email": "john@example.com",
  "iat": 1712345678,
  "exp": 1712432078,
  "role": "user"
}`}</code></pre>

      <h2>Step 2: Check the Expiration Time</h2>

      <p>
        The most common JWT issue is expiration. The <code>exp</code> claim is a Unix timestamp indicating when the token expires. The DevToolkit JWT Decoder automatically detects this claim and shows you whether the token is still valid, about to expire, or already expired.
      </p>

      <p>
        A green banner means the token is valid and has time remaining. An orange or red banner means the token has expired. The decoder also shows how many days and hours remain (or have passed), so you can estimate how long ago the token was issued and whether the expiration window makes sense for your use case.
      </p>

      <p>
        If the token has no <code>exp</code> claim at all, the decoder warns you that the token never expires. In some applications this is intentional (refresh tokens, long-lived API keys), but in authentication tokens it is usually a security risk.
      </p>

      <h2>Step 3: Verify the Issued-At and Not-Before Times</h2>

      <p>
        The <code>iat</code> (issued at) claim tells you when the token was created. Compare this to the current time to see how old the token is. If a token was issued hours ago but your session just started, something is wrong — possibly a clock skew issue between servers.
      </p>

      <p>
        The <code>nbf</code> (not before) claim, if present, specifies a future time before which the token must not be accepted. This is used when you want to issue a token now but have it become valid later. If you are getting rejected with a valid token, check whether <code>nbf</code> is set to a future time you have not reached yet.
      </p>

      <h2>Step 4: Audit the Claims</h2>

      <p>
        Beyond the standard registered claims (<code>iss</code>, <code>sub</code>, <code>aud</code>, <code>exp</code>, <code>nbf</code>, <code>iat</code>, <code>jti</code>), JWTs can carry custom claims. Look at every claim in the payload and ask:
      </p>

      <ul>
        <li><strong>Is the issuer (<code>iss</code>) correct?</strong> Does it match the domain or service you expect?</li>
        <li><strong>Is the audience (<code>aud</code>) correct?</strong> JWTs can be scoped to specific services. If your API expects a different audience value, it will reject the token.</li>
        <li><strong>Are the permissions/roles correct?</strong> If the token says <code>"role": "user"</code> but you expect admin access, the token is not the problem — the authorization logic or token issuance is.</li>
        <li><strong>Is sensitive data exposed?</strong> JWTs are only Base64url-encoded, not encrypted. Anyone who intercepts the token can read the payload. Never put passwords, credit card numbers, or other secrets in a JWT payload. Use opaque tokens or JWE (JSON Web Encryption) for sensitive data.</li>
      </ul>

      <h2>Step 5: Check the Signature (Conceptual Validation)</h2>

      <p>
        A browser-based decoder cannot cryptographically verify the signature — that requires the secret key or public key, which should never leave your server. But you can still derive useful information:
      </p>

      <ul>
        <li>The signature is shown as a raw Base64url string. If it is missing or unusually short, the token may be malformed.</li>
        <li>If the algorithm in the header does not match what your server expects, the signature validation will fail on the server side.</li>
        <li>For RS256/ES256 tokens, you can manually extract the public key from your JWKS endpoint and verify the signature using a tool like <code>openssl</code> or <code>jwt.io</code> — but for most debugging, decoding the payload is sufficient to diagnose the issue.</li>
      </ul>

      <h2>Step 6: Compare Tokens Side by Side</h2>

      <p>
        One of the most effective debugging techniques is comparing a working token to a broken one. Open two browser tabs with the JWT Decoder, paste the working token in one and the failing token in the other, and compare:
      </p>

      <ul>
        <li>Do they use the same algorithm?</li>
        <li>Are the claims structurally the same?</li>
        <li>Is the expiration window similar?</li>
        <li>Is the issuer the same?</li>
      </ul>

      <p>
        Differences in any of these fields point to the root cause. A common scenario: your development server issues tokens with <code>"iss": "http://localhost:3000"</code> but your production API expects <code>"iss": "https://api.example.com"</code>. The token is valid, but the issuer mismatch causes rejection.
      </p>

      <h2>Common JWT Issues and Their Symptoms</h2>

      <h3>401 Unauthorized — Token Expired</h3>
      <p>
        Symptom: every request returns 401. Decode the token and check <code>exp</code>. If it is in the past, the token is expired. The fix is to refresh the token (if you have a refresh token) or re-authenticate.
      </p>

      <h3>401 Unauthorized — Wrong Algorithm</h3>
      <p>
        Symptom: the server expects RS256 but the token uses HS256, or vice versa. Check the <code>alg</code> field in the header. The client and server must agree on the algorithm.
      </p>

      <h3>403 Forbidden — Missing Claims</h3>
      <p>
        Symptom: the server returns 403 even though the token is valid. Check the payload for missing roles, permissions, or scope claims. The token is authentic, but it does not grant the required access.
      </p>

      <h3>Token Works in Dev but Not in Prod</h3>
      <p>
        Symptom: the same token is accepted on <code>localhost</code> but rejected in production. Check <code>iss</code>, <code>aud</code>, and the signature algorithm. Different environments often use different signing keys or have different issuer/audience expectations.
      </p>

      <h2>Beyond the Browser: When You Need Code</h2>

      <p>
        For 90% of JWT debugging tasks, a browser-based decoder is all you need. But there are cases where writing code is necessary:
      </p>

      <ul>
        <li>You need to programmatically validate a batch of tokens</li>
        <li>You need to verify the signature against a specific public key</li>
        <li>You need to generate test tokens with specific claims</li>
        <li>You are debugging a JWT library integration issue</li>
      </ul>

      <p>
        For everything else, the <a href="/tools/jwt-decoder/">DevToolkit JWT Decoder</a> gets you from opaque token to clear answers in seconds — no code required.
      </p>
    </BlogLayout>
  );
}
