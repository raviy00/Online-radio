## 2024-06-17 - Framer Motion Visualizer Optimization
**Learning:** Animating layout properties like `height` or `width` with Framer Motion causes main-thread layout thrashing, which is especially noticeable in continuous visualizers.
**Action:** Always animate `transform` properties instead (e.g., `scaleY`). Combine with utility classes like `h-full` and `origin-bottom` to achieve the same visual effect while offloading work to the GPU and maintaining 60fps.
