import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const WavyBackground = ({ children }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] overflow-hidden text-white font-sans">
      {/* The Ambient "Aura" */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 45, 0],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute -top-1/4 -left-1/4 w-[600px] h-[600px] bg-indigo-900/30 rounded-full blur-[120px]"
      />

      {/* Cursor Follower */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 bg-indigo-500/30 rounded-full blur-xl pointer-events-none z-50"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
        }}
        transition={{
          type: "spring",
          damping: 20,
          stiffness: 100,
          mass: 0.5
        }}
      />

      {/* Main Dashboard UI */}
      <main className="relative z-10 p-10 max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-6xl font-bold tracking-tight mb-2">ARCHITECT <span className="text-slate-500">v1.0</span></h1>
          <p className="text-indigo-400 font-mono tracking-widest">SYSTEM STATUS: ANALYZING VIRAL TRENDS</p>
        </header>

        {/* Glassmorphic Card */}
        <motion.div
          whileHover={{ scale: 1.01, rotateX: 1, rotateY: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="relative bg-white/5 backdrop-blur-[40px] p-8 rounded-3xl shadow-2xl overflow-hidden group"
          style={{
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          {/* Silk Border Effect via pseudo-element or separate overlay if needed,
              but using a gradient border directly on a wrapper or border-image is tricky with rounded corners in simple CSS.
              We can achieve the "Silk-Light" look with a subtle gradient overlay or border styling.
              The prompt suggests: linear-gradient(to bottom right, rgba(255,255,255,0.2), transparent)
          */}
          <div className="absolute inset-0 rounded-3xl pointer-events-none border border-transparent [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude] p-[1px] before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/20 before:to-transparent before:content-['']" />

          <h2 className="text-2xl font-semibold mb-6">Viral Script Generator</h2>
          <div className="min-h-[400px] bg-black/20 rounded-xl border border-white/5 p-4 font-mono text-sm">
             {/* AI Output would stream here */}
             <div className="mb-2 text-indigo-300">&gt; Initializing Elite Instagram Architect...</div>
             <div className="mb-2 text-indigo-300">&gt; Scoping high-retention hooks...</div>
             {children}
          </div>
        </motion.div>
      </main>
    </div>
  );
};
