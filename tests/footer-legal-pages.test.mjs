import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const readSource = async (path) => {
  try {
    return await readFile(new URL(path, import.meta.url), "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return "";
    throw error;
  }
};

const [footer, styles, privacy, terms] = await Promise.all([
  readSource("../src/components/MayovaFooter.tsx"),
  readSource("../src/app/globals.css"),
  readSource("../src/app/privacy/page.tsx"),
  readSource("../src/app/terms/page.tsx"),
]);

test("footer publishes the agreed owner, contact channels, and policy routes", () => {
  for (const [value, message] of [
    ["archahmadrefaee@gmail.com", "updated email address"],
    ["facebook.com/share/151UZLbPAEY/", "Facebook destination"],
    ["instagram.com/arch_ahmad1", "Instagram destination"],
    ["https://wa.me/963945154988", "direct WhatsApp chat destination"],
    ["أحمد بن مصطفى رفاعي", "company owner name"],
    ["جامعة دمشق", "architectural degree university"],
    ["/privacy", "privacy policy route"],
    ["/terms", "terms route"],
    ["/news", "existing news route"],
    ["تطوير بواسطة", "developer credit"],
    ["Company Elite", "developer name"],
  ]) {
    assert.ok(footer.includes(value), `footer is missing ${message}`);
  }

  assert.match(footer, /aria-label=/, "social links need accessible labels");
  assert.match(footer, /target="_blank"[\s\S]*rel="noopener noreferrer"/, "external links need safe new-tab behavior");
  assert.ok(footer.includes("© 2026"), "copyright should use the site's current year");
  assert.ok(!footer.includes("new Date("), "static pages must not read runtime time during prerendering");
});

test("footer styles keep the orange architectural layout usable on mobile", () => {
  assert.match(styles, /--footer-orange-top\s*:/, "footer should use a light orange top token");
  assert.match(styles, /--footer-orange-bottom\s*:/, "footer should use a dark orange bottom token");
  assert.match(styles, /background:linear-gradient\(180deg,var\(--footer-orange-top\).*var\(--footer-orange-bottom\)/, "footer should fade from light orange to dark orange");
  assert.match(styles, /\.mayova-footer[\s\S]*?background:[^;]*(?:footer-orange|#|rgb)/, "footer needs an orange surface");
  assert.match(styles, /\.mayova-footer[\s\S]*?:focus-visible/, "footer links need visible keyboard focus");
  assert.match(styles, /@media\s*\(max-width:\s*700px\)[\s\S]*?mayova-footer/, "footer needs a narrow-screen layout");
});

test("privacy route explains the actual saved language preference and contact channels", () => {
  assert.ok(privacy.includes("export const metadata"), "privacy route should export static metadata");
  assert.ok(privacy.includes("site-language"), "privacy policy should disclose the stored language preference");
  assert.match(privacy, /البريد الإلكتروني/);
  assert.match(privacy, /واتساب/);
  assert.match(privacy, /التخزين المحلي/);
});

test("terms route covers content rights and the agreed jurisdiction", () => {
  assert.ok(terms.includes("export const metadata"), "terms route should export static metadata");
  assert.match(terms, /سوريا|السورية/);
  assert.match(terms, /حقوق/);
  assert.match(terms, /روابط خارجية/);
});
