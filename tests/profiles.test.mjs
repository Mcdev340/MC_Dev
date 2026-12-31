import assert from "node:assert/strict";
import { test } from "node:test";
import { realProfileUrl } from "../src/lib/profiles.ts";

test("refuse une adresse LinkedIn sans identifiant", () => {
  assert.equal(realProfileUrl("https://www.linkedin.com/in/"), null);
  assert.equal(realProfileUrl("https://www.linkedin.com/in"), null);
});

test("accepte un vrai profil LinkedIn", () => {
  const url = "https://www.linkedin.com/in/exemple";
  assert.equal(realProfileUrl(url), url);
});

test("refuse l'accueil d'un réseau", () => {
  assert.equal(realProfileUrl("https://github.com/"), null);
});

test("accepte un profil Facebook identifié par un paramètre", () => {
  const url = "https://www.facebook.com/profile.php?id=1";
  assert.equal(realProfileUrl(url), url);
});

test("refuse un texte qui n'est pas une adresse", () => {
  assert.equal(realProfileUrl(""), null);
  assert.equal(realProfileUrl("linkedin"), null);
});
