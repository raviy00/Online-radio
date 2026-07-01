## 2024-05-24 - Framer Motion Layout Thrashing
**Learning:** Animating layout properties like `height` or `width` with Framer Motion in a continuous loop (like a visualizer) causes severe layout thrashing on the main thread, leading to dropped frames.
**Action:** Always animate `transform` properties instead, such as replacing `height` animations with `scaleY` combined with `origin-bottom` to offload work to the GPU and maintain 60fps.
