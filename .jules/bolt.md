## 2024-03-20 - Framer Motion Performance Optimization
**Learning:** Animating layout properties like `height` in Framer Motion causes main-thread layout thrashing, which can drop framerates below 60fps.
**Action:** Always animate `transform` properties (like `scaleY`) combined with utility classes (like `origin-bottom`) instead of layout properties to offload work to the GPU.
