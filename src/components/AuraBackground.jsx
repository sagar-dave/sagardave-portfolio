import { motion } from "motion/react";

function AuraBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Deep premium base */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_34%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.10),transparent_30%),linear-gradient(180deg,#020617_0%,#030712_45%,#020617_100%)]" />

      {/* Subtle luxury grid */}
      <div className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)] [background-size:72px_72px]" />

      {/* Soft vignette for expensive depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,6,23,0.26)_48%,rgba(2,6,23,0.92)_100%)]" />

      {/* Lightweight static mobile glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.10),transparent_42%),radial-gradient(circle_at_bottom,rgba(59,130,246,0.08),transparent_45%)] md:hidden" />

      {/* Animated cyan aura */}
      <motion.div
        className="hidden md:block absolute left-1/2 top-[-16rem] h-[44rem] w-[44rem] -translate-x-1/2 rounded-full bg-cyan-400/15 blur-3xl"
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.28, 0.48, 0.28],
          x: [0, 24, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Animated blue side aura */}
      <motion.div
        className="hidden md:block absolute right-[-14rem] top-1/3 h-[38rem] w-[38rem] rounded-full bg-blue-600/14 blur-3xl"
        animate={{
          scale: [1.08, 1, 1.08],
          opacity: [0.22, 0.42, 0.22],
          y: [0, -28, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Emerald low glow */}
      <motion.div
        className="hidden md:block absolute bottom-[-18rem] left-[-10rem] h-[36rem] w-[36rem] rounded-full bg-emerald-400/10 blur-3xl"
        animate={{
          scale: [1, 1.16, 1],
          opacity: [0.16, 0.3, 0.16],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Premium top shine */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent" />

      {/* Fine noise texture */}
      <div className="absolute inset-0 opacity-[0.055] [background-image:radial-gradient(rgba(255,255,255,0.8)_0.7px,transparent_0.7px)] [background-size:18px_18px]" />
    </div>
  );
}

export default AuraBackground;