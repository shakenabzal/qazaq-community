export default function Support() {
  return (
    <section id="support" className="py-16 px-6 bg-[#fafaf8]">
      <div className="max-w-6xl mx-auto">
        <div
          className="relative rounded-3xl overflow-hidden px-8 py-16 text-center"
          style={{
            background: "linear-gradient(135deg, #0a1a50 0%, #0f2d6e 50%, #1a4a9f 100%)",
          }}
        >
          {/* Decorative orbs */}
          <div
            className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-10 -translate-y-1/2 translate-x-1/2"
            style={{ background: "#c9a84c" }}
            aria-hidden
          />
          <div
            className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10 translate-y-1/2 -translate-x-1/2"
            style={{ background: "#1a4a9f" }}
            aria-hidden
          />

          <div className="relative z-10">
            <span className="gold-line mx-auto" />
            <p className="text-xs font-semibold tracking-widest uppercase text-[#c9a84c] mb-4">
              Support Our School
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-6">
              Help Preserve Qazaq Culture
            </h2>
            <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
              Your contribution directly funds our Qazaq language school, cultural events, and
              community programs — ensuring the next generation stays connected to their roots.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="https://www.gofundme.com/f/support-cqc-preserve-qazaq-culture-for-kids"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 rounded-xl text-[#0f2d6e] font-semibold text-base transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  background: "linear-gradient(135deg, #c9a84c, #e0b94a)",
                  boxShadow: "0 4px 24px rgba(201,168,76,0.4)",
                }}
              >
                Donate Now ✦
              </a>
              <a
                href="#contact"
                className="inline-block px-8 py-4 rounded-xl border border-white/30 bg-white/10 text-white font-semibold text-base hover:bg-white/20 transition-all duration-200"
              >
                Volunteer Instead
              </a>
            </div>

            {/* Stats row */}
            <div className="mt-12 grid grid-cols-3 divide-x divide-white/15 max-w-lg mx-auto">
              {[
                { num: "2021", label: "Founded" },
                { num: "Every Sat", label: "Classes held" },
                { num: "Free", label: "For all kids" },
              ].map((s) => (
                <div key={s.label} className="px-6">
                  <p className="font-display text-2xl font-bold text-white">{s.num}</p>
                  <p className="text-white/50 text-xs mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
