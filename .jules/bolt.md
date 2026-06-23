## 2026-06-23 - Prevent Layout Thrashing in Continuous Animations
**Learning:** Animating layout properties like `height` or `width` with Framer Motion (or CSS) on a continuous basis (e.g., repeating audio visualizers) causes significant main-thread layout thrashing and drops frames, failing to meet the 60fps global animation target.
**Action:** Always animate `transform` properties instead. Use `scaleY` (or `scaleX`) combined with utility classes like `h-full` and `origin-bottom` to achieve the exact same visual effect while completely offloading the rendering work to the GPU.
