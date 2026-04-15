export default function StaffHero() {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0a1a50 0%, #0f2d6e 55%, #1a5c8a 100%)" }}
    >
      {/* Decorative orbs */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 -translate-y-1/3 translate-x-1/3 pointer-events-none"
        style={{ background: "#c9a84c" }}
        aria-hidden
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10 translate-y-1/2 -translate-x-1/4 pointer-events-none"
        style={{ background: "#1a4a9f" }}
        aria-hidden
      />
      {/* Pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <span className="inline-block mb-5 px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-white/80 text-xs font-medium tracking-widest uppercase">
          The People Behind CQC
        </span>
        <h1 className="font-display text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Community <span style={{ color: "#c9a84c" }}>Staff</span>
        </h1>
        <p className="text-white/65 text-lg leading-relaxed max-w-2xl mx-auto">
          Meet the dedicated volunteers and leaders who make the California
          Qazaq Community a welcoming home for Kazakhs across Los Angeles.
        </p>
      </div>
    </section>
  );
}
