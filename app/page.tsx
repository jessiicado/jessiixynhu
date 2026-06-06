import Hero from "@/components/Hero"

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Content that scrolls over the 3D scene */}
      <section className="relative z-10 bg-[#080810] min-h-screen px-6 py-32 max-w-4xl mx-auto">
        <p className="text-xs tracking-[0.3em] uppercase text-slate-500 mb-4">
          Selected Work
        </p>
        <h2
          className="text-5xl md:text-6xl font-thin text-slate-100 mb-16"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Projects
        </h2>

        {/* Placeholder project cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-800">
          {["Project One", "Project Two", "Project Three", "Project Four"].map((name) => (
            <div
              key={name}
              className="bg-[#080810] p-10 hover:bg-slate-900 transition-colors duration-300 group cursor-pointer"
            >
              <div className="w-full aspect-video bg-slate-900 mb-6 group-hover:bg-slate-800 transition-colors" />
              <p className="text-slate-200 text-lg font-light mb-2">{name}</p>
              <p className="text-slate-500 text-sm">Next.js · Tailwind · TypeScript</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}