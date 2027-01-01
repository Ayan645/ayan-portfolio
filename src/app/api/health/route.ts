export function GET() {
  return Response.json({
    ok: true,
    service: "ayan-portfolio",
    webhookConfigured: Boolean(process.env.CONTACT_WEBHOOK_URL?.trim()),
  });
}
