import assert from "node:assert/strict";
import { test } from "node:test";
import { MIN_FILL_MS, SEND_COOLDOWN_MS, checkSpam } from "../src/lib/spam.ts";

const NOW = 1_800_000_000_000;
const human = { honeypot: "", startedAt: NOW - 20_000, lastSentAt: 0, now: NOW };

test("laisse passer un visiteur normal", () => {
  assert.equal(checkSpam(human), "ok");
});

test("bloque un robot qui remplit le champ piège", () => {
  assert.equal(checkSpam({ ...human, honeypot: "http://spam.example" }), "bot");
});

test("bloque un envoi trop rapide, accepte pile à la limite", () => {
  assert.equal(checkSpam({ ...human, startedAt: NOW - MIN_FILL_MS + 1 }), "bot");
  assert.equal(checkSpam({ ...human, startedAt: NOW - MIN_FILL_MS }), "ok");
});

test("fait patienter entre deux messages", () => {
  assert.equal(checkSpam({ ...human, lastSentAt: NOW - 1000 }), "cooldown");
  assert.equal(checkSpam({ ...human, lastSentAt: NOW - SEND_COOLDOWN_MS }), "ok");
});

test("une date d'envoi dans le futur ne bloque pas", () => {
  assert.equal(checkSpam({ ...human, lastSentAt: NOW + 999_999 }), "ok");
});
