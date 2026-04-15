import Link from "next/link";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Calendar", href: "#calendar" },
  { label: "News", href: "#news" },
  { label: "Gallery", href: "#gallery" },
  { label: "Community Staff", href: "#staff" },
  { label: "Support Us", href: "#support" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer
      className="py-14 px-6 border-t border-stone-200"
      style={{ background: "#0a1530" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-0 justify-between mb-10">

          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="flex items-center gap-3 justify-center md:justify-start mb-3">
              <div className="w-9 h-9 rounded-full bg-[#1a4a9f] flex items-center justify-center text-white text-sm font-display font-bold">
                CQ
              </div>
              <span className="font-display text-base font-semibold text-white">
                California Qazaq Community
              </span>
            </div>
            <p className="text-white/40 text-sm max-w-xs leading-relaxed">
              Preserving Qazaq heritage in the heart of Los Angeles since 2021.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 max-w-sm">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-white/40 text-sm hover:text-[#c9a84c] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom row */}
        <div
          className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/30 text-xs"
        >
          <p>© {new Date().getFullYear()} California Qazaq Community · All Rights Reserved.</p>
          <a
            href="mailto:californiaqazaqcenter@gmail.com"
            className="hover:text-[#c9a84c] transition-colors"
          >
            californiaqazaqcenter@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
