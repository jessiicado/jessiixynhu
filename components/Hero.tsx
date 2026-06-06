"use client"

import { useScroll, useTransform, motion } from "framer-motion"
import HeroScene from "./HeroScene"

export default function Hero() {
  const { scrollYProgress } = useScroll()

  // Text moves up faster than the 3D scene → creates depth
  const textY = useTransform(scrollYProgress, [0, 0.5], ["0%", "-30%"])
  const textOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0])

  return (
    <section className="relative h-[200vh]">
      {/* Fixed 3D canvas behind everything */}
      <HeroScene />

      {/* Sticky text that floats over the 3D scene */}
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-10 text-center px-6 select-none"
        >
          {/* Eyebrow label */}
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.3em" }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-xs uppercase tracking-[0.3em] text-slate-400 mb-6 font-light"
          >
            Creative Developer
          </motion.p>

          {/* Main name — large display */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-7xl md:text-9xl font-thin tracking-tight text-white mix-blend-difference leading-none"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Jessica
          </motion.h1>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-7xl md:text-9xl font-thin tracking-tight text-slate-300 leading-none mb-10"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Nhu
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-slate-400 text-sm md:text-base font-light max-w-sm mx-auto leading-relaxed"
          >
            Crafting digital experiences with bold design
            <br />
            and thoughtful engineering.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.0 }}
            className="mt-12 flex gap-4 justify-center"
          >
            <a
              href="/projects"
              className="px-8 py-3 border border-slate-500 text-slate-300 text-sm tracking-widest uppercase hover:border-slate-200 hover:text-white transition-all duration-300"
            >
              View Work
            </a>
            <a
              href="/contact"
              className="px-8 py-3 bg-white text-black text-sm tracking-widest uppercase hover:bg-slate-200 transition-all duration-300"
            >
              Contact
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs tracking-[0.25em] text-slate-500 uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-slate-500 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}