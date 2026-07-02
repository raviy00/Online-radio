## 2024-10-24 - Framer Motion Performance Optimization
**Learning:** Animating layout properties like `height` or `width` in Framer Motion causes main-thread layout thrashing, which can cause performance bottlenecks and jankiness in continuous animations.
**Action:** Always animate `transform` properties instead (e.g., `scaleY`, `scaleX`, `y`, `x`) and use utility classes like `origin-bottom` or `origin-left` to achieve the desired effect. This offloads work to the GPU and maintains 60fps.
