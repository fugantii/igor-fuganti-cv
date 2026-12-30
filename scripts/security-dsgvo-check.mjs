#!/usr/bin/env node

/**
 * Automated Security, Privacy, Anti-Scraping & DSGVO/TDDDG Verification Script
 * Usage:
 *   node scripts/security-dsgvo-check.mjs
 *   TARGET_URL=https://igor-fuganti.vercel.app node scripts/security-dsgvo-check.mjs
 */

const rawTarget = process.env.TARGET_URL || "https://igor-fuganti.vercel.app/";
const BASE_URL = rawTarget.endsWith("/") ? rawTarget.slice(0, -1) : rawTarget;

/** @type {Array<{ category: string; check: string; status: "PASS" | "FAIL" | "WARN"; detail: string }>} */
const results = [];

function record(category, check, status, detail) {
  results.push({ category, check, status, detail });
}

function extractUrls(html, baseUrl) {
  const urls = new Set();
  const attrRegex = /<(?:script|link)\b[^>]*?(?:src|href)=["']([^"']+)["'][^>]*>/gi;
  let match;
  while ((match = attrRegex.exec(html)) !== null) {
    const tag = match[0].toLowerCase();
    const rawUrl = match[1];
    if (
      tag.startsWith("<script") ||
      (tag.startsWith("<link") &&
        (tag.includes('rel="stylesheet"') ||
          tag.includes("rel='stylesheet'") ||
          tag.includes("as=\"script\"") ||
          tag.includes("as='script'")))
    ) {
      try {
        const resolved = new URL(rawUrl, baseUrl).toString();
        urls.add(resolved);
      } catch {
        // ignore invalid URLs
      }
    }
  }
  return [...urls];
}

function checkTargetBlankLinks(html) {
  const anchorRegex = /<a\b([^>]*)>/gi;
  const missingNoopener = [];
  let totalTargetBlank = 0;
  let match;

  while ((match = anchorRegex.exec(html)) !== null) {
    const attrs = match[1];
    const targetMatch = /\btarget\s*=\s*["']([^"']+)["']/i.exec(attrs);
    if (targetMatch && targetMatch[1].toLowerCase() === "_blank") {
      totalTargetBlank += 1;
      const relMatch = /\brel\s*=\s*["']([^"']+)["']/i.exec(attrs);
      const relTokens = relMatch
        ? relMatch[1].toLowerCase().split(/\s+/)
        : [];
      if (!relTokens.includes("noopener")) {
        const hrefMatch = /\bhref\s*=\s*["']([^"']+)["']/i.exec(attrs);
        missingNoopener.push(hrefMatch ? hrefMatch[1] : "<unknown>");
      }
    }
  }

  return { totalTargetBlank, missingNoopener };
}

async function main() {
  console.log(`\nRunning Security & DSGVO Audit against: ${BASE_URL}\n`);

  // 1. Fetch Home (/)
  let homeRes;
  let html = "";
  try {
    homeRes = await fetch(`${BASE_URL}/`, {
      redirect: "follow",
      headers: { "user-agent": "igor-fuganti-cv-audit/1.0" },
    });
    html = await homeRes.text();
  } catch (err) {
    record("Availability", "GET /", "FAIL", `Request failed: ${err.message}`);
    printReportAndExit();
    return;
  }

  record(
    "Availability",
    "HTTP 200 on /",
    homeRes.status === 200 ? "PASS" : "FAIL",
    `HTTP ${homeRes.status}`
  );

  // Check Set-Cookie absence
  const setCookies =
    typeof homeRes.headers.getSetCookie === "function"
      ? homeRes.headers.getSetCookie()
      : homeRes.headers.get("set-cookie")
        ? [homeRes.headers.get("set-cookie")]
        : [];

  record(
    "DSGVO / Cookies",
    "No Set-Cookie header on /",
    setCookies.length === 0 ? "PASS" : "FAIL",
    setCookies.length === 0
      ? "No cookies set"
      : `Found Set-Cookie: ${setCookies.join("; ")}`
  );

  // 2. Security Headers
  const h = homeRes.headers;

  const hsts = h.get("strict-transport-security") || "";
  const hstsOk =
    /max-age=63072000/i.test(hsts) &&
    /includeSubDomains/i.test(hsts) &&
    /preload/i.test(hsts);
  record(
    "Security Headers",
    "Strict-Transport-Security",
    hstsOk ? "PASS" : "FAIL",
    hsts || "(missing)"
  );

  const xfo = (h.get("x-frame-options") || "").toUpperCase();
  record(
    "Security Headers",
    "X-Frame-Options",
    xfo === "DENY" ? "PASS" : "FAIL",
    xfo || "(missing)"
  );

  const xcto = (h.get("x-content-type-options") || "").toLowerCase();
  record(
    "Security Headers",
    "X-Content-Type-Options",
    xcto === "nosniff" ? "PASS" : "FAIL",
    xcto || "(missing)"
  );

  const refPolicy = (h.get("referrer-policy") || "").toLowerCase();
  record(
    "Security Headers",
    "Referrer-Policy",
    refPolicy === "strict-origin-when-cross-origin" ? "PASS" : "FAIL",
    refPolicy || "(missing)"
  );

  const permPolicy = (h.get("permissions-policy") || "").toLowerCase();
  const requiredPerms = [
    "camera=()",
    "microphone=()",
    "geolocation=()",
    "payment=()",
    "usb=()",
  ];
  const missingPerms = requiredPerms.filter((p) => !permPolicy.includes(p));
  record(
    "Security Headers",
    "Permissions-Policy",
    missingPerms.length === 0 ? "PASS" : "FAIL",
    missingPerms.length === 0
      ? permPolicy
      : `Missing: ${missingPerms.join(", ")} (got: ${permPolicy || "none"})`
  );

  const coop = (h.get("cross-origin-opener-policy") || "").toLowerCase();
  record(
    "Security Headers",
    "Cross-Origin-Opener-Policy",
    coop === "same-origin" ? "PASS" : "FAIL",
    coop || "(missing)"
  );

  const csp = h.get("content-security-policy") || "";
  const requiredCspDirectives = [
    "default-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ];
  const missingCsp = requiredCspDirectives.filter(
    (d) => !csp.toLowerCase().includes(d.toLowerCase())
  );
  const hasUnsafeEval = /'unsafe-eval'/i.test(csp);
  record(
    "Security Headers",
    "Content-Security-Policy",
    csp && missingCsp.length === 0 && !hasUnsafeEval ? "PASS" : "FAIL",
    !csp
      ? "(missing)"
      : missingCsp.length > 0
        ? `Missing directives: ${missingCsp.join(", ")}`
        : hasUnsafeEval
          ? "Contains 'unsafe-eval' in production"
          : csp
  );

  // 3. Privacy / Anti-Scraping
  const phonePatterns = ["98613-5888", "986135888", "tel:"];
  const foundPhone = phonePatterns.filter((p) =>
    html.toLowerCase().includes(p.toLowerCase())
  );
  record(
    "Privacy",
    "No phone number or tel: link in HTML",
    foundPhone.length === 0 ? "PASS" : "FAIL",
    foundPhone.length === 0
      ? "Clean — no phone or tel: found"
      : `Found: ${foundPhone.join(", ")}`
  );

  const hasMailtoInHtml = /mailto:/i.test(html);
  const hasRawEmailInHtml = /fugantii@gmail\.com/i.test(html);
  record(
    "Privacy",
    "Email protected from trivial HTML scraping",
    !hasMailtoInHtml && !hasRawEmailInHtml ? "PASS" : "WARN",
    !hasMailtoInHtml && !hasRawEmailInHtml
      ? "No mailto: or plain email in static HTML"
      : `Found in static HTML: ${[
          hasMailtoInHtml ? "mailto:" : "",
          hasRawEmailInHtml ? "raw email" : "",
        ]
          .filter(Boolean)
          .join(", ")}`
  );

  // 4. DSGVO Zero Third-Party & 6. Bundle Secret Scan
  const assetUrls = extractUrls(html, BASE_URL);
  const baseOrigin = new URL(BASE_URL).origin;
  const externalAssets = assetUrls.filter(
    (u) => new URL(u).origin !== baseOrigin
  );

  record(
    "DSGVO",
    "All CSS/JS assets are first-party",
    externalAssets.length === 0 ? "PASS" : "FAIL",
    externalAssets.length === 0
      ? `${assetUrls.length} first-party assets checked`
      : `External assets found: ${externalAssets.join(", ")}`
  );

  const forbiddenThirdParty = [
    { label: "fonts.googleapis.com", regex: /fonts\.googleapis\.com/i },
    { label: "fonts.gstatic.com", regex: /fonts\.gstatic\.com/i },
    { label: "googletagmanager", regex: /googletagmanager/i },
    { label: "google-analytics", regex: /google-analytics/i },
    { label: "doubleclick.net", regex: /doubleclick\.(?:net|com|g\.doubleclick)/i },
    { label: "facebook.net", regex: /facebook\.net/i },
    { label: "hotjar", regex: /hotjar/i },
  ];

  const secretPatterns = [
    { name: "AIza", regex: /AIza[0-9A-Za-z_-]{10,}|AIza/ },
    { name: "postgres://", regex: /postgres:\/\//i },
    { name: "postgresql://", regex: /postgresql:\/\//i },
    {
      name: "sk-",
      regex: /(?:^|["'\s=:])sk-(?:proj-|live-|test-|ant-|[A-Za-z0-9]{12,})/,
    },
    { name: "GMAIL_APP_PASSWORD", regex: /GMAIL_APP_PASSWORD/ },
  ];

  const thirdPartyHits = [];
  const secretHits = [];

  // Scan HTML first
  for (const tracker of forbiddenThirdParty) {
    if (tracker.regex.test(html)) {
      thirdPartyHits.push(`HTML -> ${tracker.label}`);
    }
  }
  for (const pat of secretPatterns) {
    if (pat.regex.test(html)) {
      secretHits.push(`HTML -> ${pat.name}`);
    }
  }

  // Fetch and scan all first-party CSS/JS bundles
  const jsCssUrls = assetUrls.filter((u) => new URL(u).origin === baseOrigin);
  await Promise.all(
    jsCssUrls.map(async (assetUrl) => {
      try {
        const res = await fetch(assetUrl);
        if (!res.ok) return;
        const body = await res.text();
        const shortPath = new URL(assetUrl).pathname;

        for (const tracker of forbiddenThirdParty) {
          if (tracker.regex.test(body)) {
            thirdPartyHits.push(`${shortPath} -> ${tracker.label}`);
          }
        }
        if (shortPath.endsWith(".js")) {
          for (const pat of secretPatterns) {
            if (pat.regex.test(body)) {
              secretHits.push(`${shortPath} -> ${pat.name}`);
            }
          }
        }
      } catch {
        // ignore transient fetch errors on individual asset
      }
    })
  );

  record(
    "DSGVO",
    "Zero third-party trackers/fonts in HTML/CSS/JS",
    thirdPartyHits.length === 0 ? "PASS" : "FAIL",
    thirdPartyHits.length === 0
      ? `Scanned HTML + ${jsCssUrls.length} CSS/JS files — clean`
      : `Found: ${thirdPartyHits.join("; ")}`
  );

  record(
    "Security",
    "No leaked secrets in JS chunks/HTML",
    secretHits.length === 0 ? "PASS" : "FAIL",
    secretHits.length === 0
      ? "Zero secret patterns found"
      : `Potential secrets: ${secretHits.join("; ")}`
  );

  // 5. Assets & PDF Indexing Protection
  try {
    const imgRes = await fetch(`${BASE_URL}/images/profile.jpg`);
    const imgType = (imgRes.headers.get("content-type") || "").toLowerCase();
    const imgOk = imgRes.status === 200 && imgType.startsWith("image/");
    record(
      "Assets",
      "/images/profile.jpg (200 & image/*)",
      imgOk ? "PASS" : "FAIL",
      `HTTP ${imgRes.status}, content-type: ${imgType || "(none)"}`
    );
  } catch (err) {
    record("Assets", "/images/profile.jpg", "FAIL", err.message);
  }

  try {
    const pdfRes = await fetch(`${BASE_URL}/cv/lebenslauf_igor_fuganti.pdf`);
    const pdfType = (pdfRes.headers.get("content-type") || "").toLowerCase();
    const xRobots = (pdfRes.headers.get("x-robots-tag") || "").toLowerCase();
    const pdfOk =
      pdfRes.status === 200 && pdfType.includes("application/pdf");
    const robotsOk = xRobots.includes("noindex");
    record(
      "Assets",
      "/cv/lebenslauf_igor_fuganti.pdf (200 & application/pdf)",
      pdfOk ? "PASS" : "FAIL",
      `HTTP ${pdfRes.status}, content-type: ${pdfType || "(none)"}`
    );
    record(
      "Privacy / SEO",
      "PDF X-Robots-Tag contains noindex",
      robotsOk ? "PASS" : "FAIL",
      xRobots || "(missing)"
    );
  } catch (err) {
    record("Assets", "/cv/lebenslauf_igor_fuganti.pdf", "FAIL", err.message);
  }

  // 7. Links & Copyright
  const has2027 = /©\s*2027\s+Igor\s+Fuganti/i.test(html);
  record(
    "Content",
    "Copyright 2027 in footer",
    has2027 ? "PASS" : "FAIL",
    has2027 ? "© 2027 Igor Fuganti present" : "Missing © 2027 Igor Fuganti"
  );

  const linkCheck = checkTargetBlankLinks(html);
  record(
    "Security",
    'All target="_blank" links include rel="noopener"',
    linkCheck.missingNoopener.length === 0 ? "PASS" : "FAIL",
    linkCheck.missingNoopener.length === 0
      ? `Checked ${linkCheck.totalTargetBlank} external link(s) — all valid`
      : `Missing noopener on: ${linkCheck.missingNoopener.join(", ")}`
  );

  printReportAndExit();
}

function printReportAndExit() {
  const pad = (str, len) => String(str).padEnd(len, " ");
  console.log(
    `${pad("STATUS", 8)} | ${pad("CATEGORY", 18)} | ${pad("CHECK", 48)} | DETAIL`
  );
  console.log("-".repeat(120));

  for (const r of results) {
    console.log(
      `${pad(r.status, 8)} | ${pad(r.category, 18)} | ${pad(r.check, 48)} | ${r.detail}`
    );
  }

  const fails = results.filter((r) => r.status === "FAIL").length;
  const warns = results.filter((r) => r.status === "WARN").length;
  const passes = results.filter((r) => r.status === "PASS").length;

  console.log("\nSummary:");
  console.log(`  PASS: ${passes} | WARN: ${warns} | FAIL: ${fails}\n`);

  process.exit(fails > 0 ? 1 : 0);
}

main();
