// src/app/blog/css-gradients-modern-web/page.tsx
import type { Metadata } from "next";
import BlogLayout from "@/components/BlogLayout";
import Link from "next/link";
import { getArticle } from "@/data/blog";

const article = getArticle("css-gradients-modern-web")!;

export const metadata: Metadata = {
  title: "CSS Gradients in Modern Web Design: Beyond the Basics | DevToolkit Blog",
  description: article.description,
};

export default function Article() {
  return (
    <BlogLayout {...article}>
      <p>
        CSS gradients have come a long way from the simple top-to-bottom fades of the early 2010s. Modern CSS supports multi-stop linear gradients, radial gradients, conic gradients, and even animated gradient transitions. Best of all, gradients are rendered by the browser's compositing engine — they use zero HTTP requests, are resolution-independent, and can be animated at 60fps without JavaScript.
      </p>

      <p>
        In this guide, we will go beyond <code>linear-gradient(red, blue)</code> and explore the full gradient toolkit available to modern web developers.
      </p>

      <h2>The Four Types of CSS Gradients</h2>

      <h3>1. Linear Gradients</h3>

      <p>
        The most common type. A linear gradient transitions colors along a straight line defined by an angle or direction:
      </p>

      <pre><code>{`background: linear-gradient(90deg, #58a6ff, #3fb950);`}</code></pre>

      <p>
        The angle (90deg) defines the direction — 0deg points upward, 90deg points right, 180deg points downward. You can also use keywords: <code>to right</code>, <code>to bottom left</code>, etc. Color stops can include position percentages to control where each color appears:
      </p>

      <pre><code>{`background: linear-gradient(90deg, #58a6ff 0%, #3fb950 50%, #d29922 100%);`}</code></pre>

      <h3>2. Radial Gradients</h3>

      <p>
        Radial gradients radiate outward from a center point in a circular or elliptical shape:
      </p>

      <pre><code>{`background: radial-gradient(circle at center, #58a6ff, #0d1117);`}</code></pre>

      <p>
        The <code>at center</code> keyword positions the gradient's origin — you can use <code>at top left</code>, <code>at 75% 25%</code>, or any CSS position value. The shape can be <code>circle</code> or <code>ellipse</code>.
      </p>

      <h3>3. Conic Gradients</h3>

      <p>
        Conic gradients rotate around a center point like a color wheel, creating pie-chart-like effects:
      </p>

      <pre><code>{`background: conic-gradient(from 0deg, red, yellow, lime, cyan, blue, magenta, red);`}</code></pre>

      <p>
        Conic gradients are excellent for progress indicators, pie charts, and loading spinners implemented entirely in CSS. The <code>from</code> keyword sets the starting angle.
      </p>

      <h3>4. Repeating Gradients</h3>

      <p>
        Each gradient type has a repeating variant: <code>repeating-linear-gradient()</code>, <code>repeating-radial-gradient()</code>, <code>repeating-conic-gradient()</code>. These tile the gradient pattern at defined intervals:
      </p>

      <pre><code>{`background: repeating-linear-gradient(
  45deg,
  #58a6ff 0px,
  #58a6ff 10px,
  #0d1117 10px,
  #0d1117 20px
);`}</code></pre>

      <p>
        This creates a striped pattern — useful for progress bar fills, decorative borders, and retro design effects.
      </p>

      <h2>Multi-Stop Gradients: The Key to Complex Effects</h2>

      <p>
        Most developers use gradients with two color stops. But you can add as many stops as you want. Multi-stop gradients create sophisticated effects without images:
      </p>

      <pre><code>{`background: linear-gradient(
  135deg,
  #667eea 0%,
  #764ba2 25%,
  #f093fb 50%,
  #f5576c 75%,
  #4facfe 100%
);`}</code></pre>

      <p>
        With enough color stops, you can approximate complex lighting effects, metallic surfaces, and even 3D-like shading — all with pure CSS.
      </p>

      <h2>Hard Color Stops for Sharp Transitions</h2>

      <p>
        A "hard" stop occurs when two colors share the same position, creating a sharp line instead of a smooth transition:
      </p>

      <pre><code>{`background: linear-gradient(
  to right,
  #58a6ff 50%,
  #0d1117 50%
);`}</code></pre>

      <p>
        Both colors stop at 50%, so the transition is instantaneous. This technique creates split backgrounds, two-column effects, and diagonal dividers without SVG or clip-path.
      </p>

      <h2>Using the CSS Gradient Generator</h2>

      <p>
        Writing gradient CSS by hand, especially with multiple stops and precise positions, is tedious. The <Link href="/tools/css-gradient/">DevToolkit CSS Gradient Generator</Link> gives you visual controls — color pickers, position sliders, angle adjustment — and generates the CSS code for you. Tweak the gradient visually and copy the code when you are happy with the result.
      </p>

      <h2>Gradients and Performance</h2>

      <p>
        CSS gradients are generally performant, but there are edge cases. The browser rasterizes gradients on the GPU as part of compositing. Simple two-stop gradients have negligible cost. Very wide or tall gradient backgrounds with many stops can increase paint time, especially on mobile devices. If you notice jank during scroll on a page with a complex gradient background, try simplifying the gradient or using <code>will-change: transform</code> on the scrolling container.
      </p>

      <p>
        A common anti-pattern is stacking multiple gradient layers with transparency. Each layer is composited separately, and the GPU must blend them all. Two or three stacked gradients are fine — ten is not. If you find yourself stacking many gradients, consider pre-rendering the result as a static image or using a simpler approach.
      </p>

      <h2>Gradients vs. Images: When to Use Which</h2>

      <p>
        Use CSS gradients when the effect is geometric, you need resolution independence, or you want to animate the colors. Use images when the visual is photographic, contains complex textures, or would require dozens of gradient stops to approximate.
      </p>

      <p>
        Gradients also work well as overlays on images. A semi-transparent gradient over a background image creates depth and improves text readability:
      </p>

      <pre><code>{`background:
  linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.8)),
  url('hero-image.jpg');`}</code></pre>

      <h2>Animating Gradients</h2>

      <p>
        CSS gradients themselves cannot be animated with <code>transition</code> — the browser cannot interpolate between two gradient values. But you can animate gradient-looking effects using pseudo-elements and opacity transitions, or use CSS <code>@property</code> to register custom properties for gradient colors and animate those.
      </p>

      <pre><code>{`@property --gradient-color-1 {
  syntax: '<color>';
  initial-value: #58a6ff;
  inherits: false;
}

@property --gradient-color-2 {
  syntax: '<color>';
  initial-value: #3fb950;
  inherits: false;
}

.animated-gradient {
  background: linear-gradient(
    90deg,
    var(--gradient-color-1),
    var(--gradient-color-2)
  );
  transition: --gradient-color-1 2s, --gradient-color-2 2s;
}

.animated-gradient:hover {
  --gradient-color-1: #d29922;
  --gradient-color-2: #f5576c;
}`}</code></pre>

      <p>
        This technique, supported in Chrome and Edge, enables smooth animated gradient color transitions — something previously only possible with JavaScript or canvas. The <code>@property</code> rule tells the browser the type of the custom property so it knows how to interpolate between values.
      </p>

      <h2>Accessibility Considerations</h2>

      <p>
        Gradients behind text must maintain sufficient contrast. A gradient that looks beautiful can render text unreadable if the luminance varies too much across the text block. Always test text-over-gradient with accessibility tools. A gradient overlay (like the image overlay example above) helps — darkening the entire background creates a more consistent luminance surface for text.
      </p>

      <p>
        CSS gradients are one of the most underutilized tools in web design. They are supported everywhere, cost zero bytes over the network, and can replace dozens of image assets. Next time you reach for a background image, ask yourself: can I build this with gradients instead?
      </p>
    </BlogLayout>
  );
}
