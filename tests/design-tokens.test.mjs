import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const tokens = JSON.parse(read("docs/design-system/design-tokens.json"));
const css = read("src/app/globals.css");
/** Les couleurs fixes vivent dans Tailwind ; le violet, réservé à la 3D, dans la scène. */
const fixedColorSources = (read("tailwind.config.ts") + read("src/components/three/HeroScene.tsx")).toUpperCase();

/** Variables d'un bloc CSS : { nom: valeur }. */
const variables = (selector) => {
  const start = css.indexOf(selector);
  assert.notEqual(start, -1, `bloc « ${selector} » introuvable dans globals.css`);
  const block = css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start));
  return Object.fromEntries([...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((match) => [match[1], match[2].trim()]));
};

const toHex = (rgb) => `#${rgb.split(" ").map((n) => Number(n).toString(16).padStart(2, "0")).join("")}`.toUpperCase();

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
};

const themes = { light: variables(":root {"), dark: variables(".dark,\n") };

for (const [theme, colors] of Object.entries(tokens.color).filter(([name]) => name !== "fixed")) {
  test(`couleurs ${theme} : le CSS et les tokens disent la même chose`, () => {
    for (const [name, hex] of Object.entries(colors)) assert.equal(toHex(themes[theme][name]), hex, name);
  });

  test(`couleurs ${theme} : le texte reste lisible (4,5:1)`, () => {
    for (const text of ["c-fg", "c-accent", "c-success-ink", "slate-500", "slate-600", "slate-900"]) {
      for (const background of ["c-bg", "c-surface"]) {
        const ratio = contrast(colors[text], colors[background]);
        assert.ok(ratio >= 4.5, `${text} sur ${background} : ${ratio.toFixed(2)}`);
      }
    }
  });
}

test("couleurs fixes : présentes dans le code, et bouton lisible", () => {
  for (const hex of Object.values(tokens.color.fixed)) assert.ok(fixedColorSources.includes(`"${hex}"`), hex);
  assert.ok(contrast(tokens.color.fixed.cta, tokens.color.fixed["cta-ink"]) >= 4.5);
});

test("mouvement et police : mêmes valeurs que le CSS", () => {
  for (const [name, value] of Object.entries(tokens.motion)) assert.equal(themes.light[name], value, name);
  assert.equal(themes.light["wdth-display"], tokens.font["wdth-display"]);
});

test("l'aperçu HTML embarque les mêmes tokens", () => {
  const html = read("docs/design-system/design-preview.html");
  const embedded = html.match(/<script type="application\/json" id="tokens">([\s\S]*?)<\/script>/);
  assert.deepEqual(JSON.parse(embedded[1]), tokens);
});
