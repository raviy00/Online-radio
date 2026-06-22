## 2023-10-27 - Framer Motion Layout Thrashing
**Learning:** Animating layout properties like `height` or `width` with Framer Motion causes continuous main-thread layout thrashing, which is a significant performance anti-pattern in this codebase, especially for continuously repeating animations like audio visualizers.
**Action:** Always animate `transform` properties (e.g., `scaleY`, `scaleX`, `x`, `y`) combined with appropriate origin utility classes (e.g., `origin-bottom`) to offload the animation to the GPU and maintain a stable 60fps frame rate.
