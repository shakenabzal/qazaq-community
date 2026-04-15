"use client";

/**
 * Hero Section — Video or Image Background
 *
 * HOW TO CUSTOMIZE THE BACKGROUND:
 *
 * Option A — Use a LOCAL VIDEO (recommended for best quality):
 *   1. Place your video file in /public/videos/hero.mp4  (and optionally /public/videos/hero.webm)
 *   2. Set:  const BG_MODE = "video"
 *            const VIDEO_SRC = "/videos/hero.mp4"
 *
 * Option B — Use a YOUTUBE / VIMEO video embed:
 *   1. Get the embed URL (e.g. https://player.vimeo.com/video/YOUR_ID?autoplay=1&loop=1&muted=1&background=1)
 *   2. Set:  const BG_MODE = "iframe"
 *            const IFRAME_SRC = "https://player.vimeo.com/video/YOUR_ID?autoplay=1&loop=1&muted=1&background=1"
 *
 * Option C — Use a LOCAL IMAGE:
 *   1. Place your image in /public/images/hero.jpg  (jpg, png, webp all work)
 *   2. Set:  const BG_MODE = "image"
 *            const IMAGE_SRC = "/images/hero.jpg"
 *
 * Option D — Use a REMOTE IMAGE URL:
 *   1. Set:  const BG_MODE = "image"
 *            const IMAGE_SRC = "https://your-image-url.com/photo.jpg"
 *   2. Also add the hostname to next.config.mjs → images.remotePatterns
 *
 * The overlay darkens the background so text stays legible.
 * Adjust OVERLAY_OPACITY (0 = transparent, 1 = fully dark) to taste.
 */

// ─── CONFIGURE YOUR BACKGROUND HERE ──────────────────────────────────────────
const BG_MODE: "video" | "iframe" | "image" | "gradient" = "gradient";

const VIDEO_SRC = "/videos/hero.mp4";        // local video path
const VIDEO_WEBM = "/videos/hero.webm";      // optional webm for better compression
const IFRAME_SRC =                           // Vimeo background embed example
  "https://player.vimeo.com/video/1434406855?autoplay=1&loop=1&muted=1&background=1&quality=720p";
const IMAGE_SRC = "/images/hero.jpg";        // local or remote image
const OVERLAY_OPACITY = 0.62;               // 0–1; increase to darken
// ─────────────────────────────────────────────────────────────────────────────

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* ── Background Layer ─────────────────────────────── */}
      {BG_MODE === "video" && (
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/hero-poster.jpg"
        >
          <source src={VIDEO_WEBM} type="video/webm" />
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>
      )}

      {BG_MODE === "iframe" && (
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
          {/* Extra wrapper to scale iframe beyond bounds so no letterbox shows */}
          <div className="absolute -inset-[10%] w-[120%] h-[120%]">
            <iframe
              src={IFRAME_SRC}
              className="w-full h-full border-0"
              allow="autoplay; fullscreen"
              title="Background video"
            />
          </div>
        </div>
      )}

      {BG_MODE === "image" && (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={IMAGE_SRC}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {BG_MODE === "gradient" && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #0a1a50 0%, #0f2d6e 35%, #1a5c8a 65%, #0a7c5c 100%)",
          }}
        />
      )}

      {/* ── Overlay ─────────────────────────────────────── */}
      {BG_MODE !== "gradient" && (
        <div
          className="absolute inset-0 hero-overlay"
          style={{ opacity: OVERLAY_OPACITY / 0.62 }}
          aria-hidden
        />
      )}

      {/* Subtle pattern on top of everything */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 80%, rgba(201,168,76,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(26,74,159,0.15) 0%, transparent 50%)",
        }}
        aria-hidden
      />

      {/* ── Content ─────────────────────────────────────── */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <span
          className="animate-fade-in delay-100 opacity-0 inline-block mb-5 px-4 py-1.5 rounded-full border border-white/25 bg-white/10 backdrop-blur-sm text-white/85 text-xs font-medium tracking-widest uppercase"
        >
          Established January 2021 · Glendale, CA
        </span>

        <h1
          className="animate-fade-up delay-200 opacity-0 font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
        >
          California<br />
          <span style={{ color: "#c9a84c" }}>Qazaq</span> Community
        </h1>

        <p
          className="animate-fade-up delay-300 opacity-0 text-white/75 text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl mx-auto"
        >
          Connecting Kazakhs across Greater Los Angeles — preserving our
          language, culture, and traditions for generations to come.
        </p>

        <div className="animate-fade-up delay-400 opacity-0 flex flex-wrap gap-4 justify-center">
          <a
            href="#about"
            className="px-7 py-3 rounded-lg bg-white text-[#0f2d6e] text-sm font-semibold hover:bg-white/90 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Learn More
          </a>
          <a
            href="#contact"
            className="px-7 py-3 rounded-lg border border-white/40 bg-white/10 backdrop-blur-sm text-white text-sm font-semibold hover:bg-white/20 transition-all duration-200"
          >
            Get In Touch
          </a>
          <a
            href="https://www.gofundme.com/f/support-cqc-preserve-qazaq-culture-for-kids"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3 rounded-lg text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: "linear-gradient(135deg, #c9a84c, #e0b94a)",
              color: "#0f2d6e",
              boxShadow: "0 4px 20px rgba(201,168,76,0.4)",
            }}
          >
            Donate Now ✦
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="animate-fade-in delay-500 opacity-0 mt-16 flex justify-center">
          <a href="#about" aria-label="Scroll down">
            <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center pt-1.5">
              <div
                className="w-1 h-2.5 bg-white/60 rounded-full"
                style={{ animation: "scrollDot 1.6s ease-in-out infinite" }}
              />
            </div>
          </a>
        </div>
      </div>

      <style>{`
        @keyframes scrollDot {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(8px); opacity: 0.3; }
        }
      `}</style>
    </section>
  );
}
