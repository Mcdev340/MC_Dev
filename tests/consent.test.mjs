import assert from "node:assert/strict";
import { test } from "node:test";
import {
  CONSENT_MAX_AGE_MS,
  cookieDomains,
  parseConsent,
  serializeConsent,
  trackingCookieNames,
} from "../src/lib/consent.ts";

const NOW = 1_800_000_000_000;

test("relit le choix enregistré", () => {
  assert.equal(parseConsent(serializeConsent("granted", NOW), NOW), "granted");
  assert.equal(parseConsent(serializeConsent("denied", NOW), NOW), "denied");
});

test("redemande si le choix est absent, illisible ou inconnu", () => {
  for (const raw of [null, "", "oui", "null", "{}", '{"choice":"yes","at":1}', '{"choice":"granted"}']) {
    assert.equal(parseConsent(raw, NOW), null);
  }
});

test("redemande quand le choix est trop ancien", () => {
  const raw = serializeConsent("granted", NOW);
  assert.equal(parseConsent(raw, NOW + CONSENT_MAX_AGE_MS), "granted");
  assert.equal(parseConsent(raw, NOW + CONSENT_MAX_AGE_MS + 1), null);
});

test("ne vise que les cookies de suivi", () => {
  assert.deepEqual(trackingCookieNames("lang=fr; _ga=1; _ga_ABC=2; _fbp=3; _gcl_au=4; theme=x"), [
    "_ga",
    "_ga_ABC",
    "_fbp",
    "_gcl_au",
  ]);
  assert.deepEqual(trackingCookieNames(""), []);
});

test("liste les domaines possibles d'un cookie", () => {
  assert.deepEqual(cookieDomains("www.site.sn"), ["www.site.sn", "site.sn"]);
  assert.deepEqual(cookieDomains("localhost"), []);
});
