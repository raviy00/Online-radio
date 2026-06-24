## 2026-06-24 - Framer Motion Performance Optimization
**Learning:** Animating layout properties (like `height`, `width`) with Framer Motion in Next.js applications causes main-thread layout thrashing, which can drastically reduce performance and frame rates, especially for continuous animations like a visualizer.
**Action:** Always animate `transform` properties instead (e.g., `scaleY`, `scaleX`) combined with utility classes like `origin-bottom` to offload the animation work to the GPU and maintain 60fps.
