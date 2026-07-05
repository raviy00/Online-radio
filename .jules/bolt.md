## 2026-07-05 - Framer Motion GPU Offloading for Infinite Animations
**Learning:** Infinite loop animations on layout properties (like `height`) cause severe main-thread layout thrashing, severely impacting the 60fps target.
**Action:** Always animate `transform` properties (like `scaleY`) combined with utility classes like `origin-bottom` and `h-full` to offload the work to the GPU when using Framer Motion.
