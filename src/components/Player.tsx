"use client";

import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Maximize2 } from "lucide-react";
import { useState } from "react";

export function Player() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume] = useState(80);

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 30, delay: 1 }}
      className="fixed bottom-4 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-[600px] z-50"
    >
      <div className="flex items-center justify-between p-4 bg-jules-card border-2 border-jules-border shadow-[8px_8px_0_0_var(--color-jules-border)] rounded-sm">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center justify-center w-12 h-12 bg-jules-pink text-jules-bg rounded-sm hover:bg-jules-bg hover:text-jules-pink border-2 border-transparent hover:border-jules-pink transition-all"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-1" />
            )}
          </button>

          <div className="flex flex-col">
            <span className="text-xs font-bold text-jules-yellow uppercase flex items-center gap-1 font-pixel tracking-wider">
              <span className="w-2 h-2 bg-jules-yellow animate-pulse" />
              Live
            </span>
            <span className="font-bold text-jules-text truncate max-w-[150px] md:max-w-[200px]">
              Midnight.ts
            </span>
            <span className="text-xs text-jules-text-muted">{"// DJ Kael"}</span>
          </div>
        </div>

        {/* Visualizer when playing */}
        {isPlaying && (
          <div className="hidden md:flex items-end h-6 space-x-1 mx-4">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                // ⚡ Bolt Optimization: Added origin-bottom so scaleY scales up from the bottom
                // instead of the center.
                className={`w-2 h-full origin-bottom ${i % 2 === 0 ? 'bg-jules-cyan' : 'bg-jules-pink'}`}
                // ⚡ Bolt Optimization: Replaced layout-thrashing 'height' animation
                // with GPU-accelerated 'scaleY'. 'height' causes expensive reflows on the main
                // thread every frame. 'scaleY' moves the work to the compositor thread.
                animate={{
                  scaleY: [0.2, 1, 0.4, 0.8, 0.3, 0.2],
                }}
                transition={{
                  duration: 1 + i * 0.1,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            ))}
          </div>
        )}

        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-2 group">
            <button onClick={() => setIsMuted(!isMuted)} className="text-jules-text-muted hover:text-jules-cyan transition-colors">
              {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
            <div className="w-20 h-2 bg-jules-bg border border-jules-border cursor-pointer">
              <div
                className="h-full bg-jules-cyan transition-all"
                style={{ width: isMuted ? "0%" : `${volume}%` }}
              />
            </div>
          </div>

          <button className="text-jules-text-muted hover:text-jules-pink transition-colors">
            <Maximize2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
