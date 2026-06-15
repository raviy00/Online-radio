import { Hero } from "@/components/Hero";
import { Player } from "@/components/Player";
import { Schedule } from "@/components/Schedule";
import { Podcasts } from "@/components/Podcasts";
import { News } from "@/components/News";
import { Contact } from "@/components/Contact";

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
