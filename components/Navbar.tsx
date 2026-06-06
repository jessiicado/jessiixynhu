"use client"

import Link from "next/link"
import { useScroll, useTransform, motion } from "framer-motion"

const links = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Work" },
  { href: "/contact", label: "Contact" },
]

export default function Navbar() {
  const { scrollYProgress } = useScroll()
  const borderOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 1])

  return (
    <motion.nav
      style={{ borderBottomColor: `rgba(255,255,255,${borderOpacity})` }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-5 flex items-center justify-between border-b border-transparent backdrop-blur-sm"
    >
      <Link
        href="/"
        className="text-xs tracking-[0.3em] uppercase text-slate-300 hover:text-white transition-colors"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        JN
      </Link>

      <ul className="flex items-center gap-10">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className="text-xs tracking-[0.2em] uppercase text-slate-400 hover:text-white transition-colors duration-200"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </motion.nav>
  )
}