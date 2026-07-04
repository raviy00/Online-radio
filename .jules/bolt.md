## 2024-06-25 - Offloading Animations to the GPU
**Learning:** Animating layout properties like `height` or `width` with Framer Motion causes main-thread layout thrashing, hurting performance. Found this anti-pattern in the `Player.tsx` visualizer component.
**Action:** Replace layout animations with `transform` properties. Use `scaleY` combined with utility classes like `origin-bottom` and `h-full` to achieve the same visual effect while maintaining 60fps by offloading work to the GPU.
