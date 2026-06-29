## 2024-10-18 - Framer Motion GPU Acceleration Pattern
**Learning:** Animating layout properties (like `height` or `width`) with Framer Motion causes main-thread layout thrashing, which can cause significant performance degradation and dropped frames, especially during continuous animations like an audio visualizer.
**Action:** Avoid animating layout properties directly. Instead, animate `transform` properties like `scaleY` and combine them with utility classes like `origin-bottom` and `h-full` to offload the animation work to the GPU and maintain 60fps.
