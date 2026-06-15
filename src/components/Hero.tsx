"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";

export function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[90vh] overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/50 to-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
        />
        {/* Simple particle-like dots */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/5 via-black to-black opacity-50" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center space-y-8 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-4"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-semibold tracking-wider text-white uppercase">Live Now</span>
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-white">
            RADIOFLOW
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto font-light">
            The Future of Internet Radio
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col items-center space-y-6"
        >
          {/* Animated Visualizer Placeholder */}
          <div className="flex items-end justify-center h-16 space-x-1">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="w-2 bg-white rounded-t-sm"
                animate={{
                  height: ["10%", "100%", "20%", "80%", "40%", "10%"],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.1,
                }}
              />
            ))}
          </div>

          <button className="group relative inline-flex items-center justify-center px-8 py-4 space-x-3 bg-white text-black rounded-full overflow-hidden transition-transform hover:scale-105">
            <span className="absolute inset-0 w-full h-full bg-gray-200 opacity-0 group-hover:opacity-100 transition-opacity" />
            <Play className="relative z-10 w-5 h-5 fill-current" />
            <span className="relative z-10 font-bold tracking-wide">LISTEN LIVE</span>
          </button>

          <p className="text-sm text-gray-500 tracking-widest uppercase">
            243 Listeners Worldwide
          </p>
        </motion.div>
      </div>
    </section>
  );
}
