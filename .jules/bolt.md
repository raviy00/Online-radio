## 2026-06-25 - Framer Motion Performance Pattern
**Learning:** Avoid animating layout properties (e.g., `height`, `width`) in Framer Motion as it causes main-thread layout thrashing and drops frames.
**Action:** Instead, animate `transform` properties (e.g., `scaleY`) combined with utility classes like `origin-bottom` to offload work to the GPU and maintain 60fps.
