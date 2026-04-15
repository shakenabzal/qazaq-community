export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[#fafaf8]">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="gold-line mx-auto" />
          <p className="text-xs font-semibold tracking-widest uppercase text-[#c9a84c] mb-3">Who We Are</p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#0f2d6e] mb-5">
            About California Qazaq
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            A community built on connection, culture, and the shared love of Kazakh heritage.
          </p>
        </div>

        {/* Two-column content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          {/* Image placeholder — replace src with your actual photo */}
          <div className="relative">
            <div
              className="rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl"
              style={{
                background: "linear-gradient(135deg, #0f2d6e 0%, #1a4a9f 50%, #0a7c5c 100%)",
              }}
            >
              {/*
               * TO ADD YOUR OWN PHOTO:
               * 1. Place it in /public/images/about.jpg
               * 2. Replace this <div> with:
               *    <Image src="/images/about.jpg" alt="Community gathering" fill className="object-cover" />
               *    (also import Image from "next/image" at the top)
               */}
              <div className="flex flex-col items-center justify-center h-full gap-4 opacity-60">
                <span style={{ fontSize: 64 }}>🇰🇿</span>
                <p className="text-white/70 text-sm">Add your community photo here</p>
              </div>
            </div>
            {/* Gold accent corner */}
            <div
              className="absolute -bottom-4 -right-4 w-24 h-24 rounded-xl -z-10"
              style={{ background: "linear-gradient(135deg, #c9a84c, #e0b94a)", opacity: 0.35 }}
            />
            <div
              className="absolute -top-4 -left-4 w-16 h-16 rounded-xl -z-10 border-2"
              style={{ borderColor: "#1a4a9f", opacity: 0.3 }}
            />
          </div>

          {/* Text */}
          <div>
            <span className="gold-line" />
            <h3 className="font-display text-2xl font-bold text-[#0f2d6e] mb-6">Our Mission</h3>

            <p className="text-slate-600 leading-relaxed mb-5">
              The California Qazaq Community Center has a twofold purpose.
            </p>
            <p className="text-slate-600 leading-relaxed mb-5">
              First, we aim to connect Kazakhs (Qazaqs) living in the Greater Los Angeles area and
              help newcomers adjust to life in California. Contact us to get in touch with other
              local Kazakhs and become involved in our activities.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              Second, we promote the maintenance of and respect for Kazakh culture, language, and
              tradition — especially for the younger generation. We offer weekly Kazakh language
              classes for children that focus on both language skills and cultural heritage.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-white text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              style={{ background: "linear-gradient(135deg, #0f2d6e, #1a4a9f)" }}
            >
              Join the Community
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: "🤝",
              color: "bg-blue-50",
              iconColor: "text-[#0f2d6e]",
              title: "Community Connection",
              desc: "Helping Qazaqs across the LA area find each other and supporting newcomers as they settle into life in California.",
            },
            {
              icon: "📚",
              color: "bg-emerald-50",
              iconColor: "text-[#0a7c5c]",
              title: "Kazakh Language Classes",
              desc: "Weekly classes every Saturday for children, focusing on both language skills and Qazaq cultural heritage.",
            },
            {
              icon: "🎭",
              color: "bg-amber-50",
              iconColor: "text-[#9a6c00]",
              title: "Cultural Preservation",
              desc: "Promoting Kazakh traditions, music, and arts for the younger generation growing up in the United States.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="card-hover bg-white rounded-2xl p-7 border border-stone-100 shadow-sm"
            >
              <div className={`w-12 h-12 ${card.color} rounded-xl flex items-center justify-center text-2xl mb-5`}>
                {card.icon}
              </div>
              <h4 className="font-display text-lg font-bold text-[#0f2d6e] mb-3">{card.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
