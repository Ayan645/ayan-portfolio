export const CONTACT_EMAIL = "ayanshxikh2@gmail.com";
export const GITHUB_URL = "https://github.com/Ayan645";
export const LINKEDIN_URL = "https://www.linkedin.com/in/ayanshxikh";
export const INSTAGRAM_URL = "https://www.instagram.com/insigniaedits/";

export interface ContactPayload {
  name: string;
  email: string;
  project: string;
}

export type ContactFieldErrors = Partial<Record<keyof ContactPayload, string>>;

export type ContactValidationResult =
  | { ok: true; data: ContactPayload }
  | { ok: false; errors: ContactFieldErrors };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactPayload(input: unknown): ContactValidationResult {
  if (!input || typeof input !== "object") {
    return {
      ok: false,
      errors: {
        name: "Please enter your name.",
        email: "Please enter a valid email address.",
        project: "Please include a short project or role description.",
      },
    };
  }

  const record = input as Record<string, unknown>;
  const name = typeof record.name === "string" ? record.name.trim() : "";
  const email = typeof record.email === "string" ? record.email.trim() : "";
  const project = typeof record.project === "string" ? record.project.trim() : "";

  const errors: ContactFieldErrors = {};

  if (name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (name.length > 100 || /[\r\n]/.test(name)) {
    errors.name = "Name must be a single line under 100 characters.";
  }

  if (!EMAIL_REGEX.test(email) || email.length > 254 || /[\r\n]/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (project.length < 10) {
    errors.project = "Please share at least 10 characters about your project or inquiry.";
  } else if (project.length > 2000) {
    errors.project = "Message must be under 2,000 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return { ok: true, data: { name, email, project } };
}

export function buildContactMailtoUrl(data: ContactPayload): string {
  const subject = `Portfolio inquiry from ${data.name}`;
  const body = `Name: ${data.name}\nEmail: ${data.email}\n\n${data.project}`;
  const params = new URLSearchParams({ subject, body });
  return `mailto:${CONTACT_EMAIL}?${params.toString().replace(/\+/g, "%20")}`;
}
