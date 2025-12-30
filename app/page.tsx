"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800">
      {/* Stars layer */}
      <div className="absolute inset-0 opacity-40">
        {[...Array(80)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 60}%`,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Moon */}
      <motion.div
        className="absolute w-32 h-32 rounded-full bg-gradient-radial from-slate-100 via-slate-200 to-slate-300 opacity-90 blur-sm"
        style={{ top: "15%", right: "20%" }}
        animate={{
          opacity: [0.7, 0.9, 0.7],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      />
      <div
        className="absolute w-32 h-32 rounded-full bg-slate-100 opacity-80"
        style={{ top: "15%", right: "20%" }}
      />

      {/* Moonlight glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-700/10 via-transparent to-transparent pointer-events-none" />

      {/* Water base */}
      <div className="absolute bottom-0 left-0 right-0 h-[45%] bg-gradient-to-b from-slate-800/80 via-slate-900/90 to-slate-950">
        {/* Water surface line with moonlight reflection */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-slate-400/40 to-transparent" />

        {/* Moon reflection in water */}
        <motion.div
          className="absolute top-[15%] left-1/2 -translate-x-1/2 w-16 h-40"
          animate={{
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
        >
          <div className="w-full h-full bg-gradient-to-b from-slate-300/30 via-slate-400/20 to-transparent blur-md" />
        </motion.div>

        {/* Water ripples */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-slate-500/20 to-transparent"
            style={{ top: `${10 + i * 15}%` }}
            animate={{
              x: ["-100%", "100%"],
              opacity: [0, 0.4, 0],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              delay: i * 1.5,
            }}
          />
        ))}
      </div>

      {/* Reeds left side */}
      <div className="absolute bottom-0 left-0 w-1/4 h-[55%] opacity-60">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bottom-0 w-1 bg-gradient-to-t from-slate-700 via-slate-600 to-transparent"
            style={{
              left: `${i * 5}%`,
              height: `${40 + Math.random() * 30}%`,
              transformOrigin: "bottom",
            }}
            animate={{
              rotate: [0, 2, -1, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Reeds right side */}
      <div className="absolute bottom-0 right-0 w-1/4 h-[55%] opacity-60">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bottom-0 w-1 bg-gradient-to-t from-slate-700 via-slate-600 to-transparent"
            style={{
              right: `${i * 5}%`,
              height: `${40 + Math.random() * 30}%`,
              transformOrigin: "bottom",
            }}
            animate={{
              rotate: [0, -2, 1, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Ancient trees silhouettes */}
      <div className="absolute bottom-[45%] left-[5%] w-32 h-48 opacity-70">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-32 bg-gradient-to-t from-slate-800 to-slate-700" />
        <div className="absolute bottom-24 left-0 w-full h-32">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-20 bg-slate-700 origin-bottom"
              style={{
                left: `${20 * i}%`,
                transform: `rotate(${-40 + i * 20}deg)`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="absolute bottom-[45%] right-[8%] w-40 h-56 opacity-70">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-40 bg-gradient-to-t from-slate-800 to-slate-700" />
        <div className="absolute bottom-32 left-0 w-full h-40">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-24 bg-slate-700 origin-bottom"
              style={{
                left: `${15 * i}%`,
                transform: `rotate(${-50 + i * 20}deg)`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Fog layers */}
      <motion.div
        className="absolute bottom-[40%] left-0 right-0 h-32 bg-gradient-to-t from-slate-600/20 to-transparent"
        animate={{
          opacity: [0.3, 0.5, 0.3],
          x: [0, 30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
      />
      <motion.div
        className="absolute bottom-[35%] left-0 right-0 h-40 bg-gradient-to-t from-slate-500/15 to-transparent"
        animate={{
          opacity: [0.2, 0.4, 0.2],
          x: [0, -40, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
        }}
      />

      {/* The Spirit - Aïsha Qandisha */}
      <motion.div
        className="absolute bottom-[45%] left-1/2 -translate-x-1/2"
        initial={{ scale: 0.3, opacity: 0, y: 100 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 8, ease: "easeOut" }}
      >
        {/* Glow aura around the figure */}
        <motion.div
          className="absolute inset-0 -translate-y-8 scale-110"
          animate={{
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
        >
          <div className="w-32 h-48 bg-gradient-radial from-slate-400/20 to-transparent blur-2xl" />
        </motion.div>

        {/* Main figure */}
        <div className="relative">
          {/* Head and face */}
          <motion.div
            className="relative w-16 h-20 mx-auto bg-gradient-to-b from-slate-400/80 to-slate-500/70 rounded-full"
            animate={{
              y: [0, -3, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          >
            {/* Hair */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-24 bg-gradient-to-b from-slate-900 to-slate-700/80 rounded-t-full" />
            <div className="absolute top-16 left-0 w-6 h-16 bg-gradient-to-b from-slate-700/60 to-transparent rounded-b-full" />
            <div className="absolute top-16 right-0 w-6 h-16 bg-gradient-to-b from-slate-700/60 to-transparent rounded-b-full" />

            {/* Glowing eyes */}
            <motion.div
              className="absolute top-8 left-4 w-2 h-2 rounded-full bg-amber-400/90 shadow-lg shadow-amber-400/50"
              animate={{
                opacity: [0.6, 1, 0.6],
                boxShadow: [
                  "0 0 10px rgba(251, 191, 36, 0.5)",
                  "0 0 20px rgba(251, 191, 36, 0.8)",
                  "0 0 10px rgba(251, 191, 36, 0.5)",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
            <motion.div
              className="absolute top-8 right-4 w-2 h-2 rounded-full bg-amber-400/90 shadow-lg shadow-amber-400/50"
              animate={{
                opacity: [0.6, 1, 0.6],
                boxShadow: [
                  "0 0 10px rgba(251, 191, 36, 0.5)",
                  "0 0 20px rgba(251, 191, 36, 0.8)",
                  "0 0 10px rgba(251, 191, 36, 0.5)",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          </motion.div>

          {/* Body and traditional garments */}
          <motion.div
            className="relative mt-2"
            animate={{
              y: [0, -3, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: 0.1,
            }}
          >
            {/* Upper body */}
            <div className="w-24 h-32 mx-auto bg-gradient-to-b from-slate-600/70 via-slate-700/60 to-slate-800/50 rounded-t-lg" />

            {/* Flowing garments */}
            <motion.div
              className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-40 bg-gradient-to-b from-slate-700/40 via-slate-800/50 to-transparent"
              style={{
                clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)",
              }}
              animate={{
                scale: [1, 1.02, 1],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
            />

            {/* Fabric folds - left side */}
            <motion.div
              className="absolute top-8 -left-6 w-16 h-32 bg-gradient-to-br from-slate-600/30 to-transparent"
              animate={{
                x: [0, -3, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
              }}
            />

            {/* Fabric folds - right side */}
            <motion.div
              className="absolute top-8 -right-6 w-16 h-32 bg-gradient-to-bl from-slate-600/30 to-transparent"
              animate={{
                x: [0, 3, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                delay: 0.5,
              }}
            />
          </motion.div>

          {/* Lower body transitioning to mist */}
          <div className="relative -mt-8">
            <div className="w-28 h-24 mx-auto bg-gradient-to-b from-slate-800/40 to-transparent blur-sm" />

            {/* Mist covering the legs area */}
            <motion.div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-32 bg-gradient-to-b from-slate-600/30 to-transparent blur-md"
              animate={{
                opacity: [0.5, 0.8, 0.5],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
            />

            {/* Subtle hint of hooves barely visible through mist */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-8 opacity-30">
              <div className="w-3 h-8 bg-slate-700/60 rounded-b-sm blur-[1px]" />
              <div className="w-3 h-8 bg-slate-700/60 rounded-b-sm blur-[1px]" />
            </div>
          </div>
        </div>

        {/* Cinematic camera zoom effect - subtle vignette focus */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ scale: 1.5 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: "easeOut" }}
        />
      </motion.div>

      {/* Heavy atmosphere overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-slate-950/20 to-slate-950/60 pointer-events-none" />

      {/* Vignette effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950/80 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-slate-950/60 pointer-events-none" />

      {/* Cinematic letterbox bars */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-black opacity-90 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-black opacity-90 pointer-events-none" />
    </main>
  );
}
