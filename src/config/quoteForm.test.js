import assert from "node:assert/strict";
import { test } from "node:test";
import { EMPTY_QUOTE, SERVICE_OPTIONS, validateQuote } from "./quoteForm.ts";

const validQuote = {
  ...EMPTY_QUOTE,
  name: "Ana García",
  phone: "+34 612 345 678",
  email: "ana@example.es",
  locality: "Málaga",
  address: "Calle Lombardía, 37",
  postalCode: "29190",
  service: SERVICE_OPTIONS[0],
  message: "Necesito revisar el grupo de presión.",
  privacyAccepted: true,
};

test("accepts a complete request with a Spanish phone number", () => {
  assert.deepEqual(validateQuote(validQuote), {});
});

test("rejects missing required fields", () => {
  const errors = validateQuote(EMPTY_QUOTE);
  assert.ok(errors.name);
  assert.ok(errors.phone);
  assert.ok(errors.email);
  assert.ok(errors.locality);
  assert.ok(errors.address);
  assert.ok(errors.postalCode);
  assert.ok(errors.service);
  assert.ok(errors.message);
  assert.ok(errors.privacyAccepted);
});

test("rejects invalid email and non-Spanish phone numbers", () => {
  const errors = validateQuote({
    ...validQuote,
    email: "no-es-un-email",
    phone: "123456789",
  });
  assert.ok(errors.email);
  assert.ok(errors.phone);
});

test("rejects an invalid Spanish postal code", () => {
  const errors = validateQuote({
    ...validQuote,
    postalCode: "123",
  });
  assert.ok(errors.postalCode);
});

test("enforces maximum lengths and known service options", () => {
  const errors = validateQuote({
    ...validQuote,
    name: "N".repeat(81),
    phone: "6".repeat(21),
    email: `${"a".repeat(250)}@test.es`,
    locality: "L".repeat(81),
    address: "A".repeat(181),
    postalCode: "123",
    service: "Servicio no disponible",
    message: "x".repeat(2001),
  });
  assert.ok(errors.name);
  assert.ok(errors.phone);
  assert.ok(errors.email);
  assert.ok(errors.locality);
  assert.ok(errors.address);
  assert.ok(errors.postalCode);
  assert.ok(errors.service);
  assert.ok(errors.message);
});
