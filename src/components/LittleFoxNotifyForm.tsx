"use client";

import { useState } from "react";

const inputClass =
  "w-full border border-forest-900/20 rounded-xl px-4 py-3 text-sm text-forest-900 bg-white placeholder:text-forest-900/40 focus:outline-none focus:border-copper-500 transition-colors";
const labelClass =
  "block text-xs font-semibold tracking-[0.15em] uppercase text-forest-900/60 mb-2";

export default function LittleFoxNotifyForm() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const note = String(fd.get("note") || "").trim();
    const parts = name.split(/\s+/).filter(Boolean);
    const payload = {
      firstName: parts[0] || "Little",
      lastName: parts.slice(1).join(" ") || "Fox Reader",
      email: fd.get("email"),
      subject: "Little Fox release notification",
      message: [
        "Please notify me when Little Fox's Journey: A Shamanic Tale is released (coming January 20, 2027).",
        name ? `Name: ${name}` : "Name: not provided",
        note ? `Note: ${note}` : "Note: none",
      ].join("\n"),
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed");
      setSubmitted(true);
    } catch {
      setError(
        "Something went wrong. Please try again or email us directly at evokewellness719@gmail.com."
      );
    } finally {
      setSending(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white border border-forest-900/10 rounded-2xl p-10 text-center">
        <p className="text-copper-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">
          You&apos;re on the list
        </p>
        <h3 className="font-serif text-2xl text-forest-900 mb-3">
          See you on the forest path.
        </h3>
        <p className="text-forest-900/70 text-sm leading-relaxed">
          Thank you — we&apos;ll email you when <em>Little Fox&apos;s Journey</em>{" "}
          is released on January 20, 2027.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-forest-900/10 rounded-2xl p-8 space-y-5 text-left shadow-[0_24px_60px_-30px_rgba(12,18,14,0.45)]"
    >
      <div>
        <label htmlFor="lf-name" className={labelClass}>
          Name (optional)
        </label>
        <input
          id="lf-name"
          name="name"
          autoComplete="name"
          className={inputClass}
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="lf-email" className={labelClass}>
          Email
        </label>
        <input
          id="lf-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={inputClass}
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="lf-note" className={labelClass}>
          Note (optional)
        </label>
        <textarea
          id="lf-note"
          name="note"
          rows={3}
          className={`${inputClass} resize-none`}
          placeholder="Parent, teacher, bookstore, library — or just excited."
        />
      </div>
      <p className="text-xs text-forest-900/55 leading-relaxed">
        One release email, no spam. Your information is used only to notify
        you about this book.
      </p>
      {error && <p className="text-sm text-red-700">{error}</p>}
      <button
        type="submit"
        disabled={sending}
        className="w-full bg-copper-400 text-ink text-sm font-semibold py-3.5 rounded-full hover:bg-copper-300 transition-colors disabled:opacity-60"
      >
        {sending ? "Sending…" : "Notify me at release"}
      </button>
    </form>
  );
}
