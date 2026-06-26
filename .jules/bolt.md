## 2023-10-24 - Framer Motion Layout Thrashing Prevention
**Learning:** Animating layout properties like `height` or `width` in Framer Motion triggers main-thread layout recalculations (layout thrashing), which can cause performance bottlenecks and dropped frames.
**Action:** Always animate `transform` properties instead. Use `scaleY` combined with `origin-bottom` and a fixed height to simulate vertical growth without layout thrashing.
