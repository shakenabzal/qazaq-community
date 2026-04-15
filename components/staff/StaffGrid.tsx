import Link from "next/link";

/**
 * ─────────────────────────────────────────────────────────────────
 *  EDIT YOUR STAFF HERE
 *
 *  To add a staff member, copy one of the objects in the `staff`
 *  array and fill in the details.
 *
 *  Fields:
 *   name      — Full name
 *   role      — Job title / position
 *   bio       — Short biography (1–3 sentences)
 *   initials  — 2-letter initials shown in avatar (if no photo)
 *   photo     — (optional) path to photo, e.g. "/images/staff/raushan.jpg"
 *               Place photos in /public/images/staff/
 *   email     — (optional) contact email
 *   color     — avatar background: "blue" | "green" | "gold" | "navy"
 *
 *  To mark someone as the FOUNDER, set `isFounder: true`.
 *  They will be displayed prominently at the top.
 * ─────────────────────────────────────────────────────────────────
 */

type StaffMember = {
  name: string;
  role: string;
  bio: string;
  initials: string;
  photo?: string;
  email?: string;
  color: "blue" | "green" | "gold" | "navy";
  isFounder?: boolean;
};

const staff: StaffMember[] = [
  {
    name: "Raushan Mukhtar",
    role: "Founder & President",
    bio: "Raushan founded the California Qazaq Community in January 2021 with a vision of connecting Kazakhs across Greater Los Angeles and preserving Qazaq language and culture for the next generation.",
    initials: "RM",
    color: "gold",
    isFounder: true,
    // photo: "/images/staff/raushan.jpg",   ← uncomment and add your photo
    // email: "raushan@example.com",
  },
  // ── Add more staff members below ──────────────────────────────
  // {
  //   name: "Aigerim Bekova",
  //   role: "Language Teacher",
  //   bio: "Aigerim leads our Saturday Kazakh language classes for children, bringing years of teaching experience and a passion for the Qazaq language.",
  //   initials: "AB",
  //   color: "blue",
  //   email: "aigerim@example.com",
  // },
  // {
  //   name: "Daniyar Seitkali",
  //   role: "Events Coordinator",
  //   bio: "Daniyar organizes our community events, cultural celebrations, and outreach programs throughout the Greater Los Angeles area.",
  //   initials: "DS",
  //   color: "green",
  // },
];

const avatarColors = {
  blue:  { bg: "#1a4a9f", text: "#ffffff" },
  green: { bg: "#0a7c5c", text: "#ffffff" },
  gold:  { bg: "#c9a84c", text: "#0f2d6e" },
  navy:  { bg: "#0a1a50", text: "#ffffff" },
};

function StaffCard({ member }: { member: StaffMember }) {
  const av = avatarColors[member.color];

  return (
    <div
      className={`card-hover bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden flex flex-col ${
        member.isFounder ? "ring-2 ring-[#c9a84c]/40" : ""
      }`}
    >
      {/* Card top accent */}
      <div
        className="h-1.5 w-full"
        style={{
          background: member.isFounder
            ? "linear-gradient(90deg, #c9a84c, #e0b94a)"
            : member.color === "green"
            ? "linear-gradient(90deg, #0a7c5c, #1a9e77)"
            : "linear-gradient(90deg, #0f2d6e, #1a4a9f)",
        }}
      />

      <div className="p-8 flex flex-col items-center text-center flex-1">
        {/* Avatar */}
        {member.photo ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={member.photo}
            alt={member.name}
            className="w-28 h-28 rounded-full object-cover mb-6 shadow-md ring-4 ring-white"
          />
        ) : (
          <div
            className="w-28 h-28 rounded-full mb-6 flex items-center justify-center text-3xl font-display font-bold shadow-md ring-4 ring-white select-none"
            style={{ background: av.bg, color: av.text }}
          >
            {member.initials}
          </div>
        )}

        {/* Badge */}
        {member.isFounder && (
          <span
            className="mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-wide"
            style={{ background: "#fdf5e0", color: "#9a6c00" }}
          >
            ✦ Founder
          </span>
        )}

        <h3 className="font-display text-xl font-bold text-[#0f2d6e] mb-1">
          {member.name}
        </h3>
        <p
          className="text-sm font-semibold mb-4"
          style={{ color: member.isFounder ? "#c9a84c" : "#1a4a9f" }}
        >
          {member.role}
        </p>
        <p className="text-slate-500 text-sm leading-relaxed flex-1">{member.bio}</p>

        {/* Email link */}
        {member.email && (
          <a
            href={`mailto:${member.email}`}
            className="mt-6 inline-flex items-center gap-2 text-sm text-[#1a4a9f] hover:text-[#0f2d6e] font-medium transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            {member.email}
          </a>
        )}
      </div>
    </div>
  );
}

export default function StaffGrid() {
  const founders = staff.filter((s) => s.isFounder);
  const rest = staff.filter((s) => !s.isFounder);

  return (
    <section className="py-24 px-6 bg-[#fafaf8]">
      <div className="max-w-6xl mx-auto">

        {/* Founder(s) — centered, larger */}
        {founders.length > 0 && (
          <div className="mb-16">
            <div
              className={`grid gap-8 justify-center ${
                founders.length === 1
                  ? "grid-cols-1 max-w-sm mx-auto"
                  : "grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto"
              }`}
            >
              {founders.map((m) => (
                <StaffCard key={m.name} member={m} />
              ))}
            </div>
          </div>
        )}

        {/* Rest of staff */}
        {rest.length > 0 && (
          <>
            <div className="section-divider mb-12" />
            <h2 className="font-display text-3xl font-bold text-[#0f2d6e] text-center mb-10">
              Team Members
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((m) => (
                <StaffCard key={m.name} member={m} />
              ))}
            </div>
          </>
        )}

        {/* Join the team CTA */}
        <div
          className="mt-20 rounded-3xl p-10 text-center"
          style={{ background: "linear-gradient(135deg, #0f2d6e, #1a4a9f)" }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#c9a84c] mb-3">
            Get Involved
          </p>
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Want to Join Our Team?
          </h2>
          <p className="text-white/65 leading-relaxed max-w-xl mx-auto mb-8">
            We're always looking for passionate volunteers who want to help
            preserve Qazaq culture and support our growing community.
          </p>
          <Link
            href="/#contact"
            className="inline-block px-8 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl"
            style={{
              background: "linear-gradient(135deg, #c9a84c, #e0b94a)",
              color: "#0f2d6e",
              boxShadow: "0 4px 20px rgba(201,168,76,0.35)",
            }}
          >
            Contact Us ✦
          </Link>
        </div>
      </div>
    </section>
  );
}
