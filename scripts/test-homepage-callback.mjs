// Entirely local integration test. No connection to Gmail or any real recipient.
import { createServer } from "node:net";
import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const sockets = new Set();
const messages = [];
let rejectMail = false;
const smtp = createServer((socket) => {
  sockets.add(socket);
  socket.on("close", () => sockets.delete(socket));
  socket.write("220 local-board-up.test ESMTP\r\n");
  let buffer = "",
    data = false,
    lines = [];
  socket.on("data", (chunk) => {
    buffer += chunk.toString();
    while (buffer.includes("\r\n")) {
      const index = buffer.indexOf("\r\n");
      const line = buffer.slice(0, index);
      buffer = buffer.slice(index + 2);
      if (data) {
        if (line === ".") {
          messages.push(lines.join("\r\n"));
          data = false;
          lines = [];
          socket.write("250 2.0.0 Accepted locally\r\n");
        } else lines.push(line);
      } else if (/^EHLO|^HELO/i.test(line))
        socket.write("250-local-board-up.test\r\n250 AUTH PLAIN\r\n");
      else if (/^AUTH/i.test(line)) socket.write("235 2.7.0 Authenticated\r\n");
      else if (/^MAIL FROM/i.test(line)) socket.write("250 OK\r\n");
      else if (/^RCPT TO/i.test(line))
        socket.write(
          rejectMail ? "550 5.1.1 Rejected for test\r\n" : "250 OK\r\n",
        );
      else if (/^DATA/i.test(line)) {
        data = true;
        socket.write("354 End with a dot\r\n");
      } else if (/^QUIT/i.test(line)) {
        socket.end("221 Bye\r\n");
      } else socket.write("250 OK\r\n");
    }
  });
});
await new Promise((resolve) => smtp.listen(0, "127.0.0.1", resolve));
const smtpPort = smtp.address().port;
const portProbe = createServer();
await new Promise((resolve) => portProbe.listen(0, "127.0.0.1", resolve));
const appPort = portProbe.address().port;
await new Promise((resolve) => portProbe.close(resolve));
const base = `http://127.0.0.1:${appPort}`;
const app = spawn(process.execPath, [".output/server/index.mjs"], {
  windowsHide: true,
  stdio: "ignore",
  env: {
    ...process.env,
    PORT: String(appPort),
    HOST: "127.0.0.1",
    NUXT_SMTP_HOST: "127.0.0.1",
    NUXT_SMTP_PORT: String(smtpPort),
    NUXT_SMTP_SECURE: "false",
    NUXT_SMTP_USER: "local-test",
    NUXT_SMTP_PASSWORD: "local-only-not-a-real-password",
    NUXT_BOARD_UP_FROM: "sender@example.test",
    NUXT_BOARD_UP_TO: "owner@example.test",
  },
});
let browser;
try {
  let ready = false;
  for (let attempt = 0; attempt < 80; attempt++) {
    try {
      if ((await fetch(base)).ok) {
        ready = true;
        break;
      }
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  assert.ok(ready, "Production build started");
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    channel: process.env.CHROMIUM_PATH ? undefined : "chromium",
    args: ["--disable-gpu"],
  });
  const page = await browser.newPage({
    viewport: { width: 1365, height: 900 },
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort());
  await page.addInitScript(() => {
    window.__testMeasurement = [];
    window.oaiq = (...args) => window.__testMeasurement.push(args);
  });
  for (const width of [320, 390, 700, 768, 900, 901, 980, 1024, 1365]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base);
    await page.locator("#lead-form").waitFor();
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "Overflow at " + width,
    );
    assert.ok(
      await page.evaluate(async () => {
        await Promise.all(
          [...document.images].map((img) => img.decode().catch(() => {})),
        );
        return [...document.images].every((img) => img.naturalWidth > 0);
      }),
      "All images loaded",
    );
    assert.equal(await page.locator(".mobile-bar").isVisible(), width <= 900);
    if ([390, 1365].includes(width))
      await page.screenshot({
        path: "/tmp/gp-redesign-" + width + ".png",
        fullPage: true,
      });
  }
  await page.goto(base + "/homepage.html");
  assert.ok(
    await page
      .locator("h1")
      .textContent()
      .then((t) => t.includes("Get help now.")),
  );
  for (const path of [
    "/water-damage.html",
    "/fire-damage.html",
    "/mold-removal.html",
    "/full-restoration.html",
    "/board-up",
    "/contact.html",
    "/about.html",
    "/customer-testimonials.html",
    "/request-service.html",
  ]) {
    assert.ok(
      await page.locator('a[href="' + path + '"]').count(),
      "Home links to " + path,
    );
    assert.ok((await fetch(base + path)).ok, "Working route: " + path);
  }
  await page.locator("#name").fill("Local QA Test");
  await page.locator("#zip").fill("92821");
  await page
    .locator("#service")
    .selectOption({ label: "Water damage / flooding" });
  await page.locator("button[type=submit]").click();
  await page.locator("#form-status").waitFor();
  assert.match(
    await page.locator("#form-status").textContent(),
    /phone number or email/,
  );
  assert.equal(messages.length, 0);
  await page.locator("#phone").fill("(714) 555-0100");
  rejectMail = true;
  await page.locator("button[type=submit]").click();
  await page.waitForFunction(() =>
    document
      .querySelector("#form-status")
      ?.textContent.includes("could not be sent"),
  );
  assert.equal(await page.locator("#name").inputValue(), "Local QA Test");
  assert.equal(await page.evaluate(() => window.__testMeasurement.length), 0);
  rejectMail = false;
  await page.locator("button[type=submit]").click();
  await page.waitForFunction(() =>
    document.querySelector("#form-status")?.textContent.includes("was sent"),
  );
  assert.equal(messages.length, 1);
  for (const value of [
    "Local QA Test",
    "92821",
    "714",
    "Water damage / flooding",
    "Homepage callback form",
  ])
    assert.ok(messages[0].includes(value), value);
  assert.deepEqual(
    await page.evaluate(() => window.__testMeasurement.map((x) => x[1])),
    ["lead_created"],
  );
  assert.equal(await page.locator("#name").inputValue(), "");
  const post = (body) =>
    fetch(base + "/api/site-request", {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: base },
      body: JSON.stringify(body),
    });
  const sample = {
    kind: "callback",
    name: "Email only Test",
    zip: "92821",
    email: "customer@example.test",
    phone: "",
    service: "Mold remediation",
    details: "",
  };
  assert.equal((await post({ ...sample, email: "" })).status, 400);
  assert.equal((await post(sample)).status, 200);
  assert.equal(messages.length, 2);
  assert.ok(messages[1].includes("customer@example.test"));
  assert.deepEqual(errors, []);
  console.log(
    "PASS: 9 responsive widths, 9 working routes, required contact validation, local SMTP failure/success, phone-only and email-only, lead event only after success.",
  );
} finally {
  await browser?.close();
  app.kill();
  for (const socket of sockets) socket.destroy();
  await new Promise((resolve) => smtp.close(resolve));
}
