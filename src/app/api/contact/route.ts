import { buildContactMailtoUrl, validateContactPayload } from "@/lib/contact";

function isAllowedWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === "https:") {
      return true;
    }
    if (
      parsed.protocol === "http:" &&
      (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1")
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  const validation = validateContactPayload(body);
  if (!validation.ok) {
    return Response.json(
      {
        ok: false,
        error: "Please fix the highlighted fields before submitting.",
        errors: validation.errors,
      },
      { status: 400 },
    );
  }

  const mailtoUrl = buildContactMailtoUrl(validation.data);
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  if (webhookUrl) {
    if (!isAllowedWebhookUrl(webhookUrl)) {
      return Response.json(
        {
          ok: false,
          error: "Contact webhook is misconfigured. Please email directly instead.",
          mailtoUrl,
        },
        { status: 500 },
      );
    }

    try {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...validation.data,
          source: "ayan-portfolio",
          submittedAt: new Date().toISOString(),
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (!upstream.ok) {
        return Response.json(
          {
            ok: false,
            error: "Message relay returned an error. Use the direct email draft below.",
            mailtoUrl,
          },
          { status: 502 },
        );
      }

      return Response.json({
        ok: true,
        mode: "delivered",
        message: "Message delivered. Thanks for reaching out!",
      });
    } catch {
      return Response.json(
        {
          ok: false,
          error: "Unable to reach the message relay. Use the direct email draft below.",
          mailtoUrl,
        },
        { status: 502 },
      );
    }
  }

  return Response.json({
    ok: true,
    mode: "mailto",
    mailtoUrl,
    message:
      "Email draft prepared. Open your mail client or copy the message below to send directly.",
  });
}
