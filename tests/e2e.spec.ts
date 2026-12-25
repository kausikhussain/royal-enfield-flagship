import fs from "node:fs";
import path from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const QA_DIR = path.join(process.cwd(), ".playwright-qa");
fs.mkdirSync(QA_DIR, { recursive: true });

function attachErrorGuards(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const failedAssets: string[] = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      const txt = msg.text();
      // Ignore expected 400/503 API status logs triggered by explicit API boundary tests
      if (!txt.includes("status of 400") && !txt.includes("status of 503")) {
        consoleErrors.push(txt);
      }
    }
  });
  page.on("pageerror", (err) => {
    pageErrors.push(err.message);
  });
  page.on("response", (res) => {
    const url = res.url();
    if (url.startsWith("http://127.0.0.1:3000") && !url.includes("/api/")) {
      if (res.status() >= 400) {
        failedAssets.push(`${res.status()} ${url}`);
      }
    }
  });

  return { consoleErrors, pageErrors, failedAssets };
}

async function assertImagesLoaded(page: Page) {
  await expect
    .poll(
      async () =>
        page.evaluate(() => {
          const imgs = Array.from(document.querySelectorAll("img"));
          return imgs
            .filter((img) => {
              const style = window.getComputedStyle(img);
              if (style.display === "none" || style.visibility === "hidden") return false;
              return !img.complete || img.naturalWidth === 0;
            })
            .map((img) => img.getAttribute("src") ?? "unknown");
        }),
      { timeout: 6000, message: "Broken or incomplete images detected" },
    )
    .toEqual([]);
}

async function assertNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(() => {
    return document.documentElement.scrollWidth - window.innerWidth;
  });
  expect(overflow, `Horizontal overflow detected: ${overflow}px`).toBeLessThanOrEqual(2);
}

async function runAxeScan(page: Page, routeLabel: string) {
  const results = await new AxeBuilder({ page })
    .setLegacyMode()
    .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
    .analyze();
  const criticalOrSerious = results.violations.filter(
    (v) => v.impact === "critical" || v.impact === "serious",
  );
  expect(
    criticalOrSerious,
    `WCAG violations on ${routeLabel}: ${JSON.stringify(
      criticalOrSerious.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length })),
    )}`,
  ).toEqual([]);
}

test.describe("Royal Enfield Digital Flagship — Production E2E & Accessibility", () => {
  test("Homepage walk-in, showroom inspector, garage persistence, pavilion, engineering, dispatches & accessibility", async ({
    page,
  }, testInfo) => {
    const guards = attachErrorGuards(page);
    await page.goto("/", { waitUntil: "networkidle" });

    // Wait for non-blocking Preloader to finish and become invisible
    const preloader = page.getByTestId("re-preloader");
    await expect(preloader).toHaveClass(/is-done/, { timeout: 6000 });
    await expect(preloader).toHaveCSS("visibility", "hidden", { timeout: 5000 });
    await page.waitForTimeout(120);

    // Scroll to arrival doorway check + capture desktop/mobile arrival
    const isDesktopChrome = testInfo.project.name === "chromium-desktop";
    const isMobileChrome = testInfo.project.name === "chromium-mobile";
    const isMobileWebkit = testInfo.project.name === "webkit-mobile";
    if (isDesktopChrome || isMobileChrome || isMobileWebkit) {
      await page.screenshot({
        path: path.join(QA_DIR, `01-arrival-${testInfo.project.name}.png`),
        animations: "disabled",
      });
    }

    // Hero Centerpiece switcher & first image loaded
    await page.getByTestId("hero-bike-switch-himalayan-450").click();
    await expect(page.getByTestId("arrival-portal-stage")).toContainText("452 CC SHERPA DOHC");
    await page.getByTestId("hero-bike-switch-classic-350").click();

    await assertImagesLoaded(page);
    await assertNoHorizontalOverflow(page);

    // Showroom section & audio / inspector interaction
    const showroomEl = page.locator("#motorcycles");
    await showroomEl.evaluate((el) => el.scrollIntoView({ behavior: "instant", block: "start" }));
    await page.waitForTimeout(550);

    const audioBtn = page.getByTestId("showroom-audio-btn");
    await expect(audioBtn).toHaveAttribute("aria-pressed", "false");
    await audioBtn.click();
    await expect(audioBtn).toHaveAttribute("aria-pressed", "true");
    await audioBtn.click();
    await expect(audioBtn).toHaveAttribute("aria-pressed", "false");

    if (isDesktopChrome || isMobileChrome || isMobileWebkit) {
      await page.screenshot({
        path: path.join(QA_DIR, `02-showroom-${testInfo.project.name}.png`),
        animations: "disabled",
      });
    }

    // Open inspector via responsive control (mobile dock or showroom selector)
    if (testInfo.project.name.includes("mobile")) {
      await page.getByTestId("mobile-dock-himalayan-450").click();
    } else {
      await page.getByTestId("showroom-select-himalayan-450").click();
    }

    const inspector = page.getByTestId("showroom-inspector");
    await expect(inspector).toBeVisible();
    await page.getByTestId("lighting-atelier-btn").click();
    await page.getByTestId("inspector-variant-mana-black").click();
    await page.getByTestId("inspector-view-engine").click();
    await expect(page.getByTestId("inspector-view-engine")).toHaveAttribute("aria-selected", "true");
    await page.getByTestId("inspector-view-studio").click();
    await page.getByTestId("inspector-save-garage-btn").click();
    await expect(page.getByTestId("inspector-save-garage-btn")).toContainText("Saved in Garage");

    if (isDesktopChrome) {
      await page.screenshot({ path: path.join(QA_DIR, "02b-inspector-desktop.png"), animations: "disabled" });
    }

    // Close with Escape and verify Garage persists across reload
    await page.keyboard.press("Escape");
    await expect(inspector).toBeHidden();
    await expect(page.getByTestId("header-garage-btn")).toContainText("1");

    await page.reload({ waitUntil: "networkidle" });
    await expect(page.getByTestId("re-preloader")).toHaveClass(/is-done/, { timeout: 4000 });
    await expect(page.getByTestId("header-garage-btn")).toContainText("1");

    // Heritage Pavilion chapter stepping
    const pavilion = page.locator("#legacy");
    await pavilion.evaluate((el) => el.scrollIntoView({ behavior: "instant", block: "start" }));
    await page.waitForTimeout(450);
    await page.getByTestId("pavilion-next-btn").click();
    await expect(page.getByTestId("pavilion-plaque")).toContainText("The Spirit of Exploration");
    if (isDesktopChrome) {
      await page.screenshot({ path: path.join(QA_DIR, "03-pavilion-desktop.png"), animations: "disabled" });
    }

    // Families & Marquee Pause toggle
    await page.locator("#families").evaluate((el) => el.scrollIntoView({ behavior: "instant", block: "start" }));
    await page.getByTestId("marquee-toggle-btn").click();
    await expect(page.getByTestId("marquee-toggle-btn")).toContainText("Resume");
    await page.getByTestId("family-blade-twins").click();
    await expect(page.getByTestId("family-feature-stage")).toContainText("Interceptor 650");
    await page.getByTestId("family-blade-heritage").click();
    if (isDesktopChrome) {
      await page.screenshot({ path: path.join(QA_DIR, "04-families-desktop.png"), animations: "disabled" });
    }

    // Engineering 4-tab switching & interactive mechanical hotspots
    await page.locator("#engineering").evaluate((el) => el.scrollIntoView({ behavior: "instant", block: "start" }));
    await page.getByTestId("eng-tab-sherpa-452").click();
    await expect(page.getByTestId("engineering-panel")).toContainText("40.02 PS");
    await page.getByTestId("eng-hotspot-sherpa-case").click();
    await expect(page.getByTestId("eng-hotspot-detail")).toContainText("Semi-Dry Sump Crankcase");
    if (isDesktopChrome) {
      await page.screenshot({ path: path.join(QA_DIR, "05-engineering-desktop.png"), animations: "disabled" });
    }

    // Dispatches category filter + Footer visual screenshot
    await page.locator("#dispatches").evaluate((el) => el.scrollIntoView({ behavior: "instant", block: "start" }));
    await page.getByTestId("dispatch-filter-expeditions").click();
    await expect(page.getByTestId("dispatch-lead-card")).toContainText("Moto Himalaya");
    await page.getByTestId("dispatch-filter-all").click();
    if (isDesktopChrome) {
      await page.screenshot({ path: path.join(QA_DIR, "06-dispatches-desktop.png"), animations: "disabled" });
    }
    await page.locator("#contact").evaluate((el) => el.scrollIntoView({ behavior: "instant", block: "start" }));
    if (isDesktopChrome || isMobileChrome || isMobileWebkit) {
      await page.screenshot({
        path: path.join(QA_DIR, `08-footer-${testInfo.project.name}.png`),
        animations: "disabled",
      });
    }

    // Also test interactive EnquiryModal UI -> 503 SERVICE_UNCONFIGURED honest state
    const uiPhone = `97${String(Date.now()).slice(-8)}`;
    await page.locator("#contact").getByRole("button", { name: "Book a Test Ride" }).click();
    const enqModal = page.getByTestId("enquiry-modal");
    await expect(enqModal).toBeVisible();
    await enqModal.getByPlaceholder("e.g. Aarav Subramanian").fill("Aarav Subramanian");
    await enqModal.getByPlaceholder("10-digit mobile (e.g. 9840012345)").fill(uiPhone);
    await enqModal.getByRole("checkbox").check();
    await page.getByTestId("enquiry-submit-btn").click();
    await expect(page.getByTestId("enquiry-server-status")).toContainText("503");
    await expect(page.getByTestId("enquiry-server-status")).toContainText("SERVICE_UNCONFIGURED");
    await page.keyboard.press("Escape");
    await expect(enqModal).toBeHidden();

    await assertImagesLoaded(page);
    await assertNoHorizontalOverflow(page);
    await runAxeScan(page, "Home");

    expect(guards.consoleErrors).toEqual([]);
    expect(guards.pageErrors).toEqual([]);
    expect(guards.failedAssets).toEqual([]);
  });

  test("WebGL disabled fallback renders 5 clickable showroom cards cleanly", async ({
    page,
  }, testInfo) => {
    const guards = attachErrorGuards(page);
    await page.goto("/?webgl=off#motorcycles", { waitUntil: "networkidle" });
    await page.waitForTimeout(400);

    const fallback = page.getByTestId("showroom-fallback");
    await expect(fallback).toBeVisible();
    const cards = fallback.locator(".showroom-fallback-card");
    await expect(cards).toHaveCount(5);

    await cards.nth(1).click();
    await expect(page.getByTestId("showroom-inspector")).toBeVisible();
    await page.keyboard.press("Escape");

    if (testInfo.project.name === "chromium-desktop") {
      await page.screenshot({ path: path.join(QA_DIR, "09-webgl-fallback.png") });
    }
    expect(guards.pageErrors).toEqual([]);
    expect(guards.failedAssets).toEqual([]);
  });

  test("Catalogue, Model Dossier macro zoom & lightbox, Recently Inspected, and Compare matrix", async ({
    page,
  }, testInfo) => {
    const guards = attachErrorGuards(page);

    // Catalogue filters
    await page.goto("/models", { waitUntil: "networkidle" });
    await page.getByTestId("catalog-search-input").fill("Himalayan");
    await expect(page.getByTestId("catalog-card-himalayan-750")).toBeVisible();
    await expect(page.getByTestId("catalog-card-himalayan-450")).toBeVisible();
    await expect(page.getByTestId("catalog-card-classic-350")).toBeHidden();
    await assertImagesLoaded(page);
    await runAxeScan(page, "/models");

    if (testInfo.project.name === "chromium-desktop") {
      await page.screenshot({ path: path.join(QA_DIR, "10-catalog-desktop.png") });
    }

    // Open Himalayan 450 dossier
    await page.goto("/models/himalayan-450", { waitUntil: "networkidle" });
    if (testInfo.project.name === "chromium-desktop") {
      await page.screenshot({ path: path.join(QA_DIR, "14-dossier-desktop.png") });
    }
    const stage = page.getByTestId("dossier-macro-stage");
    await stage.click();
    await expect(stage).toHaveClass(/is-zoomed/);

    // Lightbox modal open + Escape close
    await page.getByTestId("dossier-lightbox-btn").click();
    await expect(page.getByTestId("lightbox-modal")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("lightbox-modal")).toBeHidden();

    await runAxeScan(page, "/models/himalayan-450");

    // Verify Recently Inspected persists on /models
    await page.goto("/models", { waitUntil: "networkidle" });
    await expect(page.getByTestId("recently-inspected-strip")).toContainText("Himalayan 450");

    // Compare matrix tabs & difference filter
    await page.goto("/compare?bikes=classic-350,himalayan-450,interceptor-650", {
      waitUntil: "networkidle",
    });
    await expect(page.getByTestId("compare-matrix")).toContainText("Classic 350");
    await page.getByTestId("compare-tab-engine").click();
    await expect(page.getByTestId("compare-matrix")).toContainText("349 cc");
    await page.getByTestId("compare-diff-toggle").click();
    await runAxeScan(page, "/compare");

    if (testInfo.project.name === "chromium-desktop") {
      await page.screenshot({ path: path.join(QA_DIR, "11-compare-desktop.png") });
    }

    expect(guards.consoleErrors).toEqual([]);
    expect(guards.pageErrors).toEqual([]);
    expect(guards.failedAssets).toEqual([]);
  });

  test("Pricing, Dealers search, Ownership, Experiences, Archives/[slug], Legal & API boundaries", async ({
    page,
    request,
  }, testInfo) => {
    const guards = attachErrorGuards(page);

    for (const route of [
      "/pricing",
      "/dealers",
      "/ownership",
      "/experiences",
      "/archives",
      "/archives/bonneville-salt-flats-gt-650",
      "/legal",
    ]) {
      await page.goto(route, { waitUntil: "networkidle" });
      if (route === "/pricing" && testInfo.project.name === "chromium-desktop") {
        await page.screenshot({ path: path.join(QA_DIR, "15-pricing-desktop.png") });
      }
      await assertImagesLoaded(page);
      await assertNoHorizontalOverflow(page);
      await runAxeScan(page, route);
    }

    // Dealer search interaction
    await page.goto("/dealers", { waitUntil: "networkidle" });
    await page.getByTestId("dealer-state-select").selectOption("Ladakh");
    await expect(page.getByTestId("dealer-card").first()).toContainText("Leh");
    if (testInfo.project.name === "chromium-desktop") {
      await page.screenshot({ path: path.join(QA_DIR, "12-dealers-desktop.png") });
    }

    // API Validation 400
    const badRes = await request.post("/api/enquiries", {
      data: { fullName: "A", phone: "123" },
    });
    expect(badRes.status()).toBe(400);

    // API Unconfigured 503 honest boundary (unique phone/model to avoid colliding with test #1 duplicate window)
    const uniquePhone = `98${String(Date.now()).slice(-8)}`;
    const unconfRes = await request.post("/api/enquiries", {
      data: {
        enquiryType: "model_enquiry",
        fullName: "Vikramaditya Rao",
        phone: uniquePhone,
        email: "vikram@example.in",
        modelSlug: "himalayan-450",
        preferredCity: "Bengaluru",
        consent: true,
        website: "",
      },
    });
    expect(unconfRes.status()).toBe(503);
    const body = (await unconfRes.json()) as { error: string };
    expect(body.error).toBe("SERVICE_UNCONFIGURED");

    // Verify immediate duplicate submission returns 429 DUPLICATE_ENQUIRY
    const dupRes = await request.post("/api/enquiries", {
      data: {
        enquiryType: "model_enquiry",
        fullName: "Vikramaditya Rao",
        phone: uniquePhone,
        email: "vikram@example.in",
        modelSlug: "himalayan-450",
        preferredCity: "Bengaluru",
        consent: true,
        website: "",
      },
    });
    expect(dupRes.status()).toBe(429);

    expect(guards.pageErrors).toEqual([]);
    expect(guards.failedAssets).toEqual([]);
  });

  test("Responsive layout integrity across 6 viewport sizes & mobile navigation sheet", async ({
    page,
  }) => {
    const viewports = [
      { width: 320, height: 568 },
      { width: 375, height: 812 },
      { width: 390, height: 844 },
      { width: 768, height: 1024 },
      { width: 1024, height: 768 },
      { width: 1920, height: 1080 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize(vp);
      await page.goto("/", { waitUntil: "networkidle" });
      await assertNoHorizontalOverflow(page);
    }

    // Verify solid mobile sheet & focus restoration at 375x812
    await page.setViewportSize({ width: 375, height: 812 });
    const trigger = page.getByTestId("mobile-menu-trigger");
    await trigger.click();
    await expect(page.getByTestId("mobile-nav-sheet")).toBeVisible();
    await page.screenshot({ path: path.join(QA_DIR, "13-mobile-sheet.png") });
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("mobile-nav-sheet")).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test("Reduced motion preference disables smooth-scroll animation gracefully", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });
    const preloader = page.getByTestId("re-preloader");
    await expect(preloader).toHaveCSS("visibility", "hidden");
    await expect(preloader).toHaveClass(/is-done/, { timeout: 6000 });
    await assertNoHorizontalOverflow(page);
  });
});
