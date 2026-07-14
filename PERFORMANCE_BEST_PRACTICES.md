# Performance Best Practices Guide

Follow these guidelines when developing new components to maintain optimal performance.

## Image Optimization Best Practices

### ✅ Do

```tsx
import Image from "next/image";

// Above-the-fold images
<Image
  src="/images/logo.png"
  alt="Descriptive alt text"
  width={330}
  height={120}
  priority
  quality={85}
/>

// Below-the-fold images
<Image
  src="/images/project.png"
  alt="Project preview"
  width={800}
  height={600}
  quality={80}
/>
```

### ❌ Don't

```tsx
// Don't use <img> tags
<img src="/images/logo.png" alt="Logo" />

// Don't forget alt text
<Image src="/images/logo.png" width={200} height={200} />

// Don't use priority for all images
<Image src="/images/logo.png" width={200} height={200} priority />
```

## Code Splitting Best Practices

### ✅ Do

```tsx
// For heavy components below the fold
const HeavyComponent = dynamic(() => import("@/components/heavy-component"), {
  loading: () => null,
});

// For route-based code splitting
export const Projects = dynamic(
  () => import("@/components/sections/projects"),
  { loading: () => <div>Loading...</div> },
);
```

### ❌ Don't

```tsx
// Don't dynamically import above-the-fold components
const Hero = dynamic(() => import("@/components/sections/hero"));

// Don't forget ssr: false for client-only components if needed
const ClientOnly = dynamic(() => import("@/components/client-only"));
```

## Animation Best Practices

### ✅ Do

```tsx
"use client";

import { useReducedMotion } from "@/hooks/usePerformanceOptimization";
import { motion } from "framer-motion";

export function AnimatedComponent() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      animate={{ opacity: 1 }}
      transition={{ duration: prefersReducedMotion ? 0.01 : 0.3 }}
    >
      Content
    </motion.div>
  );
}
```

### ❌ Don't

```tsx
// Don't use complex animations without checking for reduced motion
<motion.div animate={{ opacity: 1 }} />

// Don't use too many simultaneous animations
<motion.div animate={{ x: 100, y: 100, rotate: 180, scale: 1.5 }} />
```

## Event Listener Best Practices

### ✅ Do

```tsx
"use client";

import { useEffect, useState } from "react";

export function EventOptimized() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // Check device type first
    setIsDesktop(window.innerWidth >= 768);

    // Only attach listeners if needed
    if (!isDesktop) return;

    const handleEvent = (e: Event) => {
      // Handle event
    };

    window.addEventListener("mousemove", handleEvent);
    return () => window.removeEventListener("mousemove", handleEvent);
  }, [isDesktop]);

  return <div>Content</div>;
}
```

### ❌ Don't

```tsx
// Don't attach listeners to all devices
useEffect(() => {
  window.addEventListener("mousemove", handleMouseMove);
  window.addEventListener("touchmove", handleTouchMove);
  window.addEventListener("click", handleClick);
  // ... many more listeners without cleanup or conditions
});

// Don't forget cleanup
useEffect(() => {
  window.addEventListener("resize", handleResize);
  // Missing return cleanup!
});
```

## Font Best Practices

### ✅ Do

```tsx
// In layout.tsx
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap", // Use system font while loading
});
```

### ❌ Don't

```tsx
// Don't load unnecessary font variants
const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
});
```

## State Management Best Practices

### ✅ Do

```tsx
// Use proper memo for expensive components
import { memo } from "react";

export const ExpensiveComponent = memo(function Expensive({ data }) {
  return <div>{data}</div>;
});

// Use useCallback for stable function references
const handleClick = useCallback(() => {
  // Handle click
}, []);
```

### ❌ Don't

```tsx
// Don't recreate functions on every render
export function Component() {
  const handleClick = () => {
    // Handle click
  };
  return <Child onClick={handleClick} />;
}

// Don't put entire tree in a ref
const ref = useRef();
```

## Responsive Design Best Practices

### ✅ Do

```tsx
// Use Tailwind responsive classes
<div className="text-sm md:text-base lg:text-lg">
  Responsive text
</div>

// Use mobile-first approach
<div className="flex flex-col md:flex-row lg:flex-row">
  Content
</div>
```

### ❌ Don't

```tsx
// Don't use custom media queries everywhere
<div
  style={{
    fontSize: "12px",
    "@media (min-width: 768px)": { fontSize: "16px" },
  }}
>
  Text
</div>
```

## Bundle Size Best Practices

### ✅ Do

```tsx
// Import only what you need
import { Button } from "@/components/ui/button";
import { useMemo } from "react";

// Use named imports from libraries
import { motion } from "framer-motion";
```

### ❌ Don't

```tsx
// Don't import entire modules when you need one thing
import * as UI from "@/components/ui";
const Button = UI.button;

// Don't import unnecessary components
import { Button, Card, Dialog, Dropdown } from "component-library";
// if you only use Button
```

## Lazy Loading Best Practices

### ✅ Do

```tsx
// Use Next.js Image lazy loading
<Image
  src="/images/below-fold.png"
  alt="Below fold content"
  width={400}
  height={300}
  loading="lazy"
/>;

// Use dynamic imports for heavy components
const HeavyWidget = dynamic(() => import("@/widgets/heavy"), {
  loading: () => <Skeleton />,
  ssr: false, // Client-side only if needed
});
```

### ❌ Don't

```tsx
// Don't load all images as priority
<Image src="/image.png" width={200} height={200} priority />

// Don't use regular img tags for optimization
<img src="/image.png" alt="Logo" loading="lazy" />
```

## Testing Performance

```bash
# Build and analyze
npm run build

# Test locally
npm run start

# Use Lighthouse in DevTools (F12 → Lighthouse)
# Test with throttling: Slow 4G or Fast 3G
```

## Key Metrics to Monitor

- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1
- **TTFB** (Time to First Byte): < 600ms
- **FCP** (First Contentful Paint): < 1.8s

---

**Remember**: Performance is a feature, not an afterthought!
