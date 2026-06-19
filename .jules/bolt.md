## 2023-10-24 - Framer Motion Layout Thrashing
**Learning:** Animating layout properties like `height` or `width` with Framer Motion triggers expensive main-thread layout recalculations, which can cause layout thrashing and drop frames, especially when multiple elements are animated continuously (like a visualizer).
**Action:** When animating the scale/size of elements, always animate CSS transform properties like `scaleY` or `scaleX` instead, combined with utilities like `h-full origin-bottom` or `w-full origin-left`. This offloads the animation to the GPU to maintain 60fps.
