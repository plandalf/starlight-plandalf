import test from "node:test";
import assert from "node:assert/strict";
import { settings, element } from "./markup.js";
import { start } from "./client.js";
const page = "/course/";
const make = (kind, input) =>
  element(kind, input, settings({ mode: "test" }), page);
test("defaults and bad configuration", () => {
  assert.equal(settings().src, "https://admin.plandalf.dev/js/plandalf-sdk.js");
  for (const input of [
    { host: "plandalf.dev" },
    { host: "shop.plandalf.dev.evil" },
    { host: '"><.plandalf.dev' },
    { mode: "dev" },
    { everyPage: 1 },
  ])
    assert.throws(() => settings(input, page), /course/);
});
test("links and overrides", () => {
  const [, attrs, label, align] = make("BuyButton", {
    link: "https://shop.example/c/abc-9/?ref=z",
    timer: "deal",
    align: "centre",
    label: "Join",
  });
  assert.equal(attrs["data-plandalf-present"], "abc-9");
  assert.equal(attrs["data-plandalf-apply-promo"], "deal");
  assert.equal(attrs["data-plandalf-mode"], "test");
  assert.equal(label, "Join");
  assert.equal(align, "center");
  assert.equal(
    make("Checkout", { link: "a", mode: "live" })[1]["data-plandalf-mode"],
    "live",
  );
});
test("invalid inputs name the route", () => {
  for (const input of [
    { link: "bad link" },
    { link: "https://a/" },
    { mode: "bad" },
    { timer: "<script>" },
    { frame: "unknown" },
    { size: "big" },
  ])
    assert.throws(() => make("BuyButton", { link: "a", ...input }), /course/);
  assert.throws(
    () => make("DeadlineTimer", { slug: "https://evil/a" }),
    /course/,
  );
});
test("one script across route swaps, observed body retained", () => {
  const events = {},
    scripts = [];
  const original = {
    attributes: [],
    replaceChildren(...nodes) {
      this.nodes = nodes;
    },
  };
  global.document = {
    body: original,
    head: {
      append(s) {
        s.isConnected = true;
        scripts.push(s);
      },
    },
    querySelector: (s) =>
      !s.startsWith("script") && document.body.nodes?.length,
    createElement: () => ({}),
    addEventListener: (key, fn) => (events[key] = fn),
  };
  start(settings());
  assert.equal(scripts.length, 0);
  for (const childNodes of [["button"], [], ["button"]]) {
    const event = {
      swap() {
        document.body = {
          attributes: [],
          nodes: childNodes,
          childNodes,
          replaceChildren(...nodes) {
            this.nodes = nodes;
          },
          replaceWith(body) {
            document.body = body;
          },
        };
      },
    };
    events["astro:before-swap"](event);
    event.swap();
    events["astro:page-load"]();
  }
  assert.equal(scripts.length, 1);
  assert.equal(scripts[0].async, true);
  assert.deepEqual(document.body.nodes, ["button"]);
  delete global.document;
});
