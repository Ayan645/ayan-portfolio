import assert from "node:assert/strict";
import { afterEach, describe, it, mock } from "node:test";
import { buildContactMailtoUrl, CONTACT_EMAIL, validateContactPayload } from "@/lib/contact";
import { POST } from "@/app/api/contact/route";

describe("contact validation", () => {
  it("accepts and trims valid contact payloads", () => {
    const result = validateContactPayload({
      name: "  Ayan Sheikh  ",
      email: "  recruiter@example.com ",
      project: "Interested in discussing a 2027 SWE internship role.",
    });

    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.data.name, "Ayan Sheikh");
      assert.equal(result.data.email, "recruiter@example.com");
    }
  });

  it("rejects invalid emails, short messages, and header newlines", () => {
    const result = validateContactPayload({
      name: "A\nB",
      email: "not-an-email",
      project: "short",
    });

    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.ok(result.errors.name);
      assert.ok(result.errors.email);
      assert.ok(result.errors.project);
    }
  });

  it("builds a mailto URL targeting Ayan's verified email", () => {
    const url = buildContactMailtoUrl({
      name: "Jane Doe",
      email: "jane@example.com",
      project: "Looking to collaborate on a video tool.",
    });

    assert.ok(url.startsWith(`mailto:${CONTACT_EMAIL}?`));
    assert.ok(url.includes("Portfolio%20inquiry%20from%20Jane%20Doe"));
    assert.ok(url.includes("jane%40example.com"));
  });
});

describe("POST /api/contact", () => {
  const originalWebhook = process.env.CONTACT_WEBHOOK_URL;

  afterEach(() => {
    mock.restoreAll();
    if (originalWebhook === undefined) {
      delete process.env.CONTACT_WEBHOOK_URL;
    } else {
      process.env.CONTACT_WEBHOOK_URL = originalWebhook;
    }
  });

  it("returns 400 on malformed JSON", async () => {
    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      body: "{bad",
    });

    const res = await POST(req);
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.ok, false);
  });

  it("returns 400 with field errors on invalid input", async () => {
    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "A", email: "bad", project: "hi" }),
    });

    const res = await POST(req);
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.ok, false);
    assert.ok(body.errors.name);
    assert.ok(body.errors.email);
    assert.ok(body.errors.project);
  });

  it("returns honest mailto mode when CONTACT_WEBHOOK_URL is unset", async () => {
    delete process.env.CONTACT_WEBHOOK_URL;
    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Jane Doe",
        email: "jane@example.com",
        project: "Let us talk about a full-stack internship.",
      }),
    });

    const res = await POST(req);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.ok, true);
    assert.equal(body.mode, "mailto");
    assert.ok(body.mailtoUrl.startsWith(`mailto:${CONTACT_EMAIL}?`));
  });

  it("forwards to CONTACT_WEBHOOK_URL when configured", async () => {
    process.env.CONTACT_WEBHOOK_URL = "https://example.com/webhook";
    const fetchMock = mock.method(globalThis, "fetch", async () => {
      return new Response(JSON.stringify({ received: true }), { status: 200 });
    });

    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Jane Doe",
        email: "jane@example.com",
        project: "Let us talk about a full-stack internship.",
      }),
    });

    const res = await POST(req);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.ok, true);
    assert.equal(body.mode, "delivered");
    assert.equal(fetchMock.mock.callCount(), 1);
  });

  it("returns 502 with mailto fallback when webhook fails", async () => {
    process.env.CONTACT_WEBHOOK_URL = "https://example.com/webhook";
    mock.method(globalThis, "fetch", async () => {
      return new Response("upstream error", { status: 503 });
    });

    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Jane Doe",
        email: "jane@example.com",
        project: "Let us talk about a full-stack internship.",
      }),
    });

    const res = await POST(req);
    assert.equal(res.status, 502);
    const body = await res.json();
    assert.equal(body.ok, false);
    assert.ok(body.mailtoUrl.startsWith(`mailto:${CONTACT_EMAIL}?`));
  });

  it("rejects non-HTTPS non-localhost webhook URLs", async () => {
    process.env.CONTACT_WEBHOOK_URL = "http://insecure.example.com/webhook";

    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Jane Doe",
        email: "jane@example.com",
        project: "Let us talk about a full-stack internship.",
      }),
    });

    const res = await POST(req);
    assert.equal(res.status, 500);
    const body = await res.json();
    assert.equal(body.ok, false);
    assert.ok(body.mailtoUrl.startsWith(`mailto:${CONTACT_EMAIL}?`));
  });
});
