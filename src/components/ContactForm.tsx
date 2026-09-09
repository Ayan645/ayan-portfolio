"use client";

import { useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-10 w-full max-w-2xl">
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-xs font-bold tracking-[0.2em] text-secondary uppercase">
          Name
        </label>
        <input
          type="text"
          id="name"
          required
          className="bg-transparent border-b border-white/20 pb-4 text-xl font-bold uppercase focus:outline-none focus:border-accent transition-colors rounded-none"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-xs font-bold tracking-[0.2em] text-secondary uppercase">
          Email
        </label>
        <input
          type="email"
          id="email"
          required
          className="bg-transparent border-b border-white/20 pb-4 text-xl font-bold uppercase focus:outline-none focus:border-accent transition-colors rounded-none"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="project" className="text-xs font-bold tracking-[0.2em] text-secondary uppercase">
          Project Details
        </label>
        <textarea
          id="project"
          required
          rows={3}
          className="bg-transparent border-b border-white/20 pb-4 text-xl font-bold focus:outline-none focus:border-accent transition-colors resize-none rounded-none"
        />
      </div>
      <button
        type="submit"
        disabled={status !== "idle"}
        className="self-start mt-4 px-10 py-5 bg-white text-black text-xs font-bold tracking-[0.2em] uppercase hover:bg-accent transition-colors disabled:opacity-50"
      >
        {status === "idle" ? "Send Message" : status === "submitting" ? "Sending..." : "Message Sent"}
      </button>
    </form>
  );
}
