import assert from "node:assert/strict";
import { test } from "node:test";
import { getSeoMetadata, siteOrigin } from "./seo.ts";

test("homepage and section aliases use the business homepage canonical", () => {
  const home = getSeoMetadata("/");
  const services = getSeoMetadata("/servicios/");

  assert.equal(siteOrigin, "https://costapresionmalaga.com");
  assert.equal(home.canonical, "https://costapresionmalaga.com/");
  assert.equal(services.canonical, home.canonical);
  assert.equal(home.robots, "index,follow");
  assert.match(home.title, /fontaner[ií]a.*Málaga/i);
});

test("legal routes have unique canonicals and stay out of search results", () => {
  const routes = ["/aviso-legal", "/privacidad", "/cookies"];
  const metadata = routes.map(getSeoMetadata);

  assert.deepEqual(
    metadata.map(({ canonical }) => canonical),
    routes.map((route) => `https://costapresionmalaga.com${route}/`),
  );
  assert.ok(metadata.every(({ robots }) => robots === "noindex,follow"));
  assert.equal(new Set(metadata.map(({ title }) => title)).size, routes.length);
});
