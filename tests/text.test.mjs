import assert from "node:assert/strict";
import { test } from "node:test";
import { splitWords } from "../src/lib/text.ts";

test("découpe une phrase en mots", () => {
  assert.deepEqual(splitWords("Trois métiers, un seul développeur."), ["Trois", "métiers,", "un", "seul", "développeur."]);
});

test("ignore les espaces en trop et les retours à la ligne", () => {
  assert.deepEqual(splitWords("  Du concret,\n  vérifiable. "), ["Du", "concret,", "vérifiable."]);
});

test("garde la ponctuation française collée au mot par une espace insécable", () => {
  assert.deepEqual(splitWords("Un cap\u00a0: la donnée"), ["Un", "cap\u00a0:", "la", "donnée"]);
});

test("renvoie une liste vide pour un texte vide", () => {
  assert.deepEqual(splitWords(""), []);
});
