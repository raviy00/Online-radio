"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";

export function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[90vh] py-20 px-8">
      <div className="relative z-10 max-w-4xl w-full mx-auto flex flex-col items-center text-center space-y-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-jules-card border-2 border-jules-pink rounded-sm text-jules-pink shadow-[4px_4px_0_0_var(--color-jules-border)]">
            <span className="w-2 h-2 bg-jules-pink animate-pulse rounded-full" />
            <span className="text-sm font-bold font-pixel uppercase tracking-widest">System Online: Live</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-pixel text-jules-text tracking-widest drop-shadow-[4px_4px_0_var(--color-jules-border)]">
            RADIO<span className="text-jules-cyan">FLOW</span>
          </h1>
          <p className="text-lg md:text-xl text-jules-text-muted max-w-2xl mx-auto">
            {"//"} Automated streaming sequences initialized. <br/>
            {"//"} Transmitting audio protocols worldwide.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full max-w-2xl bg-[#140026] border-2 border-jules-border rounded-lg shadow-xl overflow-hidden mt-8 text-left"
        >
          {/* Code Editor Header */}
          <div className="flex items-center px-4 py-2 border-b border-jules-border bg-jules-card space-x-2">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-jules-pink" />
              <div className="w-3 h-3 rounded-full bg-jules-yellow" />
              <div className="w-3 h-3 rounded-full bg-jules-cyan" />
            </div>
            <span className="ml-4 text-xs text-jules-text-muted">stream.config.ts</span>
          </div>

          {/* Code Editor Body */}
          <div className="p-6 font-mono text-sm overflow-x-auto text-jules-text">
            <pre className="leading-relaxed">
              <span className="text-jules-pink">export const</span> <span className="text-jules-yellow">RadioConfig</span> = {"{"}
              <br/>
              {"  "}frequency: <span className="text-jules-cyan">&quot;104.5 MHz&quot;</span>,
              <br/>
              {"  "}listeners: <span className="text-jules-pink">243</span>,
              <br/>
              {"  "}status: <span className="text-jules-cyan">&quot;Broadcasting&quot;</span>,
              <br/>
              {"  "}init: <span className="text-jules-pink">async</span> () {"=>"} {"{"}
              <br/>
              {"    "}<span className="text-jules-text-muted">{"// Start the stream"}</span>
              <br/>
              {"    "}<span className="text-jules-yellow">await</span> <span className="text-jules-cyan">connect</span>();
              <br/>
              {"  "}{"}"}
              <br/>
              {"}"};
            </pre>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col items-center mt-12 space-y-6"
        >
          <button className="group relative inline-flex items-center justify-center px-8 py-4 space-x-3 bg-jules-cyan text-[#1e003a] font-bold border-2 border-transparent hover:bg-[#1e003a] hover:text-jules-cyan hover:border-jules-cyan shadow-[4px_4px_0_0_var(--color-jules-pink)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all rounded-sm">
            <Play className="w-5 h-5 fill-current" />
            <span className="font-pixel text-2xl tracking-widest">LISTEN LIVE</span>
          </button>
        </motion.div>

      </div>
    </section>
  );
}
