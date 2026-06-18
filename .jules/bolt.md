## 2024-05-15 - Framer Motion Layout Thrashing
**Learning:** Animating `height` or `width` properties in Framer Motion causes main-thread layout thrashing, which can drastically reduce frame rates, especially for continuous animations like visualizers.
**Action:** Always animate `transform` properties like `scaleY` and `scaleX` instead of `height` and `width`. Use utility classes like `origin-bottom` or `origin-left` to maintain correct positioning.
