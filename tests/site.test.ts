import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { GET } from "@/app/api/health/route";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { engineeringProjects } from "@/data/engineeringProjects";
import { projects } from "@/data/projects";
import { getSiteUrl } from "@/lib/site";

describe("portfolio site metadata and health route", () => {
  const originalSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const originalWebhook = process.env.CONTACT_WEBHOOK_URL;

  afterEach(() => {
    if (originalSiteUrl === undefined) {
      delete process.env.NEXT_PUBLIC_SITE_URL;
    } else {
      process.env.NEXT_PUBLIC_SITE_URL = originalSiteUrl;
    }
    if (originalWebhook === undefined) {
      delete process.env.CONTACT_WEBHOOK_URL;
    } else {
      process.env.CONTACT_WEBHOOK_URL = originalWebhook;
    }
  });

  it("normalizes NEXT_PUBLIC_SITE_URL and falls back cleanly on invalid input", () => {
    assert.equal(getSiteUrl(undefined), "https://ayan-sheikh.vercel.app");
    assert.equal(getSiteUrl("not a url"), "https://ayan-sheikh.vercel.app");
    assert.equal(getSiteUrl("ftp://example.com"), "https://ayan-sheikh.vercel.app");
    assert.equal(
      getSiteUrl("https://ayan.dev/custom/path?x=1"),
      "https://ayan.dev",
    );
  });

  it("generates robots.txt and sitemap.xml referencing the resolved site origin", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://ayansheikh.dev";
    const robotsConfig = robots();
    assert.equal(robotsConfig.sitemap, "https://ayansheikh.dev/sitemap.xml");

    const sitemapEntries = sitemap();
    assert.equal(sitemapEntries.length, 1);
    assert.equal(sitemapEntries[0].url, "https://ayansheikh.dev/");
  });

  it("exposes GET /api/health with webhook status without leaking secrets", async () => {
    delete process.env.CONTACT_WEBHOOK_URL;
    let res = GET();
    assert.equal(res.status, 200);
    let body = await res.json();
    assert.deepEqual(body, {
      ok: true,
      service: "ayan-portfolio",
      webhookConfigured: false,
    });

    process.env.CONTACT_WEBHOOK_URL = "https://hooks.example.com/secret";
    res = GET();
    body = await res.json();
    assert.equal(body.webhookConfigured, true);
    assert.equal("CONTACT_WEBHOOK_URL" in body, false);
  });

  it("keeps engineering and creative project catalogs well-formed", () => {
    const engineeringIds = new Set(engineeringProjects.map((p) => p.id));
    assert.equal(engineeringIds.size, engineeringProjects.length);
    for (const item of engineeringProjects) {
      assert.ok(item.title.length > 0);
      assert.ok(item.summary.length > 0);
      assert.ok(item.stack.length > 0);
      assert.ok(item.repoUrl.startsWith("https://github.com/Ayan645/"));
    }

    const reelIds = new Set(projects.map((p) => p.id));
    assert.equal(reelIds.size, projects.length);
    for (const reel of projects) {
      assert.ok(reel.video.startsWith("https://"));
      assert.ok(reel.thumbnail.startsWith("https://"));
    }
  });
});
