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
      <div className="flex items-center justify-between p-4 backdrop-blur-xl bg-black/80 border border-white/10 rounded-2xl shadow-2xl">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center justify-center w-12 h-12 bg-white text-black rounded-full hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-1" />
            )}
          </button>

          <div className="flex flex-col">
            <span className="text-xs font-semibold text-red-500 uppercase flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              Live
            </span>
            <span className="font-medium text-white truncate max-w-[150px] md:max-w-[200px]">
              Midnight Synthwave
            </span>
            <span className="text-xs text-gray-400">DJ Kael</span>
          </div>
        </div>

        {/* Visualizer when playing */}
        {isPlaying && (
          <div className="hidden md:flex items-end h-6 space-x-1 mx-4">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1 bg-white/50 rounded-t-sm"
                animate={{
                  height: ["20%", "100%", "40%", "80%", "30%", "20%"],
                }}
                transition={{
                  duration: 1 + i * 0.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
        )}

        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-2 group">
            <button onClick={() => setIsMuted(!isMuted)} className="text-gray-400 hover:text-white transition-colors">
              {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
            <div className="w-20 h-1.5 bg-gray-800 rounded-full overflow-hidden cursor-pointer">
              <div
                className="h-full bg-white transition-all group-hover:bg-gray-200"
                style={{ width: isMuted ? "0%" : `${volume}%` }}
              />
            </div>
          </div>

          <button className="text-gray-400 hover:text-white transition-colors">
            <Maximize2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
