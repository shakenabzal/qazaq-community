"use client";

import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", source: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire up to your preferred form backend (Formspree, EmailJS, etc.)
    // Example with Formspree: fetch("https://formspree.io/f/YOUR_ID", { method:"POST", body: JSON.stringify(form) })
    setSubmitted(true);
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-stone-200 bg-white text-slate-800 text-sm transition-all duration-150 placeholder:text-slate-400";

  return (
    <section id="contact" className="py-24 px-6 bg-stone-50">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="gold-line mx-auto" />
          <p className="text-xs font-semibold tracking-widest uppercase text-[#c9a84c] mb-3">Get Involved</p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#0f2d6e] mb-4">
            Contact Us
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto leading-relaxed">
            We'd love to hear from you — whether you're new to LA or a longtime community member.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Form */}
          <div className="bg-white rounded-3xl shadow-sm border border-stone-100 p-8 lg:p-10">
            {submitted ? (
              <div className="text-center py-12">
                <div
                  className="w-16 h-16 rounded-full mx-auto mb-5 flex items-center justify-center text-3xl"
                  style={{ background: "#e1f5ee" }}
                >
                  ✓
                </div>
                <h3 className="font-display text-2xl font-bold text-[#0f2d6e] mb-3">Message Sent!</h3>
                <p className="text-slate-500">Thank you for reaching out. We'll be in touch soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h3 className="font-display text-xl font-bold text-[#0f2d6e] mb-2">Drop us a line</h3>

                <input
                  className={inputClass}
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                  className={inputClass}
                  type="email"
                  placeholder="Email address *"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <select
                  className={inputClass}
                  value={form.source}
                  onChange={(e) => setForm({ ...form, source: e.target.value })}
                >
                  <option value="">Where did you hear about us?</option>
                  <option>Friend or family</option>
                  <option>Social media</option>
                  <option>Google search</option>
                  <option>Community event</option>
                  <option>Other</option>
                </select>
                <textarea
                  className={inputClass}
                  rows={4}
                  placeholder="Your message..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
                <button
                  type="submit"
                  className="mt-2 px-8 py-3.5 rounded-xl text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                  style={{ background: "linear-gradient(135deg, #0f2d6e, #1a4a9f)" }}
                >
                  Send Message →
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-6 justify-center">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#0f2d6e] mb-3">
                Better yet, see us in person!
              </h3>
              <p className="text-slate-500 leading-relaxed">
                We love our community — feel free to visit us every Saturday.
                All are welcome, no registration required for your first visit.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {[
                {
                  icon: "📅",
                  bg: "bg-blue-50",
                  title: "Weekly Meetings",
                  detail: "Every Saturday from 12:00 PM to 3:00 PM",
                },
                {
                  icon: "📍",
                  bg: "bg-emerald-50",
                  title: "Location",
                  detail: "3639 Foothill Boulevard, Glendale, CA, USA",
                },
                {
                  icon: "✉️",
                  bg: "bg-amber-50",
                  title: "Email",
                  detail: "californiaqazaqcenter@gmail.com",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className={`w-11 h-11 ${item.bg} rounded-xl flex items-center justify-center text-xl flex-shrink-0`}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-[#0f2d6e] text-sm mb-0.5">{item.title}</p>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Subscribe */}
            <div
              className="mt-2 p-6 rounded-2xl border border-stone-100 bg-white"
            >
              <p className="font-semibold text-[#0f2d6e] text-sm mb-3">Subscribe to our newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 px-4 py-2.5 rounded-lg border border-stone-200 bg-stone-50 text-sm"
                />
                <button
                  className="px-5 py-2.5 rounded-lg text-white text-sm font-semibold transition-all hover:opacity-90"
                  style={{ background: "#0f2d6e" }}
                >
                  Sign up
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
