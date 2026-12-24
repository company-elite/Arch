import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const readSource = (path) => readFile(new URL(path, import.meta.url), "utf8");

const [home, layout, styles, hero, projects, navbar] = await Promise.all([
  readSource("../src/app/page.tsx"),
  readSource("../src/app/layout.tsx"),
  readSource("../src/app/globals.css"),
  readSource("../src/components/AssemblyHero.tsx"),
  readSource("../src/components/MayovaProjects.tsx"),
  readSource("../src/components/MayovaNavbar.tsx"),
]);

test("homepage follows the documented Studio Haven section structure", () => {
  for (const section of ["about", "services", "principles", "contact"]) {
    assert.match(home, new RegExp(`id=[\"']${section}[\"']`), `missing #${section} section`);
  }
  assert.match(hero, /id=[\"']home[\"']/);
  assert.match(projects, /id=[\"']projects[\"']/);
  for (const section of ["home", "about", "projects", "services", "principles", "contact"]) {
    assert.ok(navbar.includes(`/#${section}`), `navigation is missing /#${section}`);
  }
  assert.match(home, /mailto:hello@alrifaee\.com/);
});

test("AL RIFAEE keeps Arabic RTL metadata while using the documented palette", () => {
  assert.match(layout, /lang=[\"']ar[\"']/);
  assert.match(layout, /dir=[\"']rtl[\"']/);
  assert.match(layout, /AL RIFAEE/);
  assert.match(styles, /--gold\s*:\s*#D4AF37/i);
  assert.match(styles, /--black\s*:\s*#1a1a1a/i);
  assert.match(styles, /--white\s*:\s*#ffffff/i);
  assert.match(styles, /Georgia/);
});

test("portfolio keeps six AL RIFAEE projects and every original route remains", async () => {
  assert.match(projects, /id\s*:\s*[\"']06[\"']/);
  for (const route of ["about", "projects", "news"]) {
    const page = await readSource(`../src/app/${route}/page.tsx`);
    assert.ok(page.length > 0, `missing /${route} route`);
  }
});

test("animated drafting background is global, subtle, and respects reduced motion", () => {
  assert.match(layout, /EngineeringBackground/);
  assert.match(layout, /site-content/);
  assert.match(styles, /\.engineering-background/);
  assert.match(styles, /@keyframes\s+architectural-draw/);
  assert.match(styles, /prefers-reduced-motion:\s*reduce/);
});

test("top navigation is cream-colored and hides while scrolling down", () => {
  const navbarRules = styles.match(/\.mayova-navbar\{[^}]*\}/g) ?? [];
  const navbarRule = navbarRules.find((rule) => rule.includes("background:rgba(243,239,230,.94)"));
  assert.ok(navbarRule, "missing cream top navigation style rule");
  assert.match(navbarRule, /background:rgba\(243,239,230,\.94\)/);
  assert.match(styles, /backdrop-filter:blur/);
  assert.match(styles, /\.mayova-navbar\.navbar-hidden\{[^}]*transform:translateY\(-105%\)/);
  assert.ok(navbar.includes("navbar-hidden"), "missing navbar-hidden class binding");
  assert.match(navbar, /window\.addEventListener\("scroll"/);
  assert.doesNotMatch(navbarRule, /-webkit-backdrop-filter/);
});
