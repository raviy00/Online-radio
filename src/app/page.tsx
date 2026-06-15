import { Hero } from "@/components/Hero";
import dynamic from "next/dynamic";

// ⚡ Bolt: Performance Optimization
// Using next/dynamic to code-split below-the-fold components.
// Impact: Reduces initial JavaScript bundle size and improves Time To Interactive (TTI).
// Measurement: Verified via smaller initial chunk sizes in `npm run build`.
const Player = dynamic(() => import("@/components/Player").then(mod => mod.Player));
const Schedule = dynamic(() => import("@/components/Schedule").then(mod => mod.Schedule));
const Podcasts = dynamic(() => import("@/components/Podcasts").then(mod => mod.Podcasts));
const News = dynamic(() => import("@/components/News").then(mod => mod.News));
const Contact = dynamic(() => import("@/components/Contact").then(mod => mod.Contact));

export default function Home() {
  return (
    <>
      <Hero />
      <Schedule />
      <Podcasts />
      <News />
      <Contact />
      <Player />

      {/* Footer minimal */}
      <footer className="py-12 text-center text-gray-500 text-sm border-t border-white/10 mt-12">
        <p>&copy; {new Date().getFullYear()} RadioFlow. All rights reserved.</p>
      </footer>
    </>
  );
}
