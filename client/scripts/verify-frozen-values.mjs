// Fails if any frozen credential/link value changes, wherever it now lives.
// Usage: npm run verify:frozen
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { FORM_ENDPOINTS, GA_ID, SITE } from "../src/config/site.js";

const EXPECTED = {
  "FORM_ENDPOINTS.contact": "f75fde405961f1464cb1cbb476eeacee631774be7b33ae4c4dbd40678978ee39",
  "FORM_ENDPOINTS.career": "280fcdafea8b0f744525dcb363daebffc9a76d11d07b41814ac64836835356c7",
  "GA_ID": "7e47f1deac7718050b084f97c4efdab8276b3e2ee46cfdf99c70edcb2918b5e0",
  "SITE.phoneDisplay": "6ee8aabeb553f6c7f5fc77a682e4e57d383f5b11726a302f9d9a70291ba6f16e",
  "SITE.phoneHref": "a5b081a78250869c48061df6fa26397b51461bd527cc62ebba4fb09747e09739",
  "SITE.email": "89f68cd7f277db6afae3f82948d1f48f8e7c03a93a5c9adaf0e1e1e58db4152c",
  "SITE.emailHref": "098266d50740b5e043266389ac20438339678d6915db46af1db6a4d21d6e4c5e",
  "SITE.whatsappUrl": "c0133277425c78385d0d6cc50229f055f566244b66d8a7baff933112554a7008",
  "SITE.social.linkedin": "0cb77e521597000ee1668f5e40dcdbd474b0a6e3141f398ed233ce959460af7d",
  "SITE.social.instagram": "2f94e336b27d1997e6d7088dbe48b07b1e588ae86fa6e51a30d7dbf58f6a323e"
};

/** @type {Record<string, string>} */
const actual = {
  "FORM_ENDPOINTS.contact": FORM_ENDPOINTS.contact,
  "FORM_ENDPOINTS.career": FORM_ENDPOINTS.career,
  GA_ID,
  "SITE.phoneDisplay": SITE.phoneDisplay,
  "SITE.phoneHref": SITE.phoneHref,
  "SITE.email": SITE.email,
  "SITE.emailHref": SITE.emailHref,
  "SITE.whatsappUrl": SITE.whatsappUrl,
  "SITE.social.linkedin": SITE.social.linkedin,
  "SITE.social.instagram": SITE.social.instagram,
};

let failed = 0;
for (const [k, want] of Object.entries(EXPECTED)) {
  const got = createHash("sha256").update(String(actual[k])).digest("hex");
  if (got !== want) { failed++; console.error("CHANGED frozen value:", k); }
}

// index.html cannot import the config, so it must still contain the same GA id.
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
if (!html.includes(GA_ID)) { failed++; console.error("index.html no longer contains the GA id"); }

// No endpoint literal may live outside src/config/site.js.
/** @param {string} d @returns {string[]} */
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const srcDir = new URL("../src", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
for (const f of walk(srcDir).filter((f) => /\.([jt]sx?|css)$/.test(f) && !f.endsWith("site.js"))) {
  const t = readFileSync(f, "utf8").split("\n");
  t.forEach((line, i) => {
    if (/script\.google\.com\/macros/.test(line) && !/^\s*\/\//.test(line)) { failed++; console.error("Endpoint literal outside config:", f + ":" + (i + 1)); }
  });
}

if (failed) { console.error("verify:frozen FAILED (" + failed + ")"); process.exit(1); }
console.log("verify:frozen OK (" + Object.keys(EXPECTED).length + " values unchanged)");
