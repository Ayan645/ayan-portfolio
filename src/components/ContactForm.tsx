"use client";

import { useState } from "react";
import {
  CONTACT_EMAIL,
  type ContactFieldErrors,
  validateContactPayload,
} from "@/lib/contact";

type SubmitState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "delivered"; message: string }
  | { kind: "mailto"; message: string; mailtoUrl: string }
  | { kind: "error"; message: string; mailtoUrl?: string };

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [project, setProject] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCopied(false);

    const validation = validateContactPayload({ name, email, project });
    if (!validation.ok) {
      setFieldErrors(validation.errors);
      setSubmitState({
        kind: "error",
        message: "Please fix the highlighted fields before submitting.",
      });
      return;
    }

    setFieldErrors({});
    setSubmitState({ kind: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        mode?: "delivered" | "mailto";
        message?: string;
        error?: string;
        errors?: ContactFieldErrors;
        mailtoUrl?: string;
      };

      if (!response.ok || !result.ok) {
        if (result.errors) {
          setFieldErrors(result.errors);
        }
        setSubmitState({
          kind: "error",
          message:
            result.error ??
            `Unable to send automatically. Email ${CONTACT_EMAIL} directly.`,
          mailtoUrl: result.mailtoUrl,
        });
        return;
      }

      if (result.mode === "delivered") {
        setSubmitState({
          kind: "delivered",
          message: result.message ?? "Message delivered. Thanks for reaching out!",
        });
        setName("");
        setEmail("");
        setProject("");
        return;
      }

      const mailtoUrl = result.mailtoUrl ?? `mailto:${CONTACT_EMAIL}`;
      setSubmitState({
        kind: "mailto",
        mailtoUrl,
        message:
          result.message ??
          "Email draft prepared. Open your email client or copy the message below.",
      });
      window.location.href = mailtoUrl;
    } catch {
      setSubmitState({
        kind: "error",
        message: `Network error submitting form. Please email ${CONTACT_EMAIL} directly.`,
      });
    }
  };

  const handleCopy = async () => {
    const formatted = `To: ${CONTACT_EMAIL}\nFrom: ${name.trim()} <${email.trim()}>\n\n${project.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setProject("");
    setFieldErrors({});
    setCopied(false);
    setSubmitState({ kind: "idle" });
  };

  const isSubmitting = submitState.kind === "submitting";

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8 w-full max-w-2xl">
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-xs font-bold tracking-[0.2em] text-secondary uppercase">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          autoComplete="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(fieldErrors.name)}
          aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
          className="bg-transparent border-b border-white/20 pb-4 text-xl font-bold focus:outline-none focus:border-accent transition-colors rounded-none"
        />
        {fieldErrors.name && (
          <p id="contact-name-error" className="text-xs text-red-400 font-medium">
            {fieldErrors.name}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-xs font-bold tracking-[0.2em] text-secondary uppercase">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
          className="bg-transparent border-b border-white/20 pb-4 text-xl font-bold focus:outline-none focus:border-accent transition-colors rounded-none"
        />
        {fieldErrors.email && (
          <p id="contact-email-error" className="text-xs text-red-400 font-medium">
            {fieldErrors.email}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="project" className="text-xs font-bold tracking-[0.2em] text-secondary uppercase">
          Project or Role Details
        </label>
        <textarea
          id="project"
          name="project"
          required
          rows={3}
          value={project}
          onChange={(e) => setProject(e.target.value)}
          aria-invalid={Boolean(fieldErrors.project)}
          aria-describedby={fieldErrors.project ? "contact-project-error" : undefined}
          className="bg-transparent border-b border-white/20 pb-4 text-xl font-bold focus:outline-none focus:border-accent transition-colors resize-none rounded-none"
        />
        {fieldErrors.project && (
          <p id="contact-project-error" className="text-xs text-red-400 font-medium">
            {fieldErrors.project}
          </p>
        )}
      </div>

      {submitState.kind === "error" && (
        <div
          role="alert"
          className="border border-red-400/40 bg-red-950/30 px-4 py-3 text-xs text-red-200 flex flex-col gap-3"
        >
          <p>{submitState.message}</p>
          {submitState.mailtoUrl && (
            <a
              href={submitState.mailtoUrl}
              className="w-fit font-bold uppercase tracking-[0.15em] text-accent hover:underline"
            >
              Open Direct Email Draft ↗
            </a>
          )}
        </div>
      )}

      {submitState.kind === "delivered" && (
        <div
          role="status"
          className="border border-accent/40 bg-accent/10 px-4 py-4 text-xs text-white flex flex-col gap-3"
        >
          <p className="font-bold uppercase tracking-[0.15em] text-accent">
            {submitState.message}
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="w-fit uppercase tracking-[0.15em] text-secondary hover:text-white underline"
          >
            Send Another Inquiry
          </button>
        </div>
      )}

      {submitState.kind === "mailto" && (
        <div
          role="status"
          className="border border-accent/40 bg-[#080808] px-5 py-4 text-xs text-white/90 flex flex-col gap-3"
        >
          <p>{submitState.message}</p>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href={submitState.mailtoUrl}
              className="px-4 py-2 bg-accent text-black font-bold uppercase tracking-[0.15em] hover:bg-white transition-colors"
            >
              Open Email App ↗
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="px-4 py-2 border border-white/20 text-white font-bold uppercase tracking-[0.15em] hover:border-white transition-colors"
            >
              {copied ? "Copied Details" : "Copy Message"}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="uppercase tracking-[0.15em] text-secondary hover:text-white underline"
            >
              Reset
            </button>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="self-start mt-2 px-10 py-5 bg-white text-black text-xs font-bold tracking-[0.2em] uppercase hover:bg-accent transition-colors disabled:opacity-50 cursor-pointer"
      >
        {isSubmitting ? "Preparing..." : "Send Inquiry"}
      </button>
    </form>
  );
}
