import test from "node:test";
import assert from "node:assert/strict";
import { menuLinks, editorialLink, internalPageHref, isRetiredOfferLink, hasSharedNavigation } from "./navigation.ts";

const preview = "http://localhost:4319/about";
test("same-site links keep paths, queries and anchors on the current deployment", () => {
  assert.equal(internalPageHref("https://www.theblackfemaleengineer.com/?inquiry=founder#contact", preview), "/?inquiry=founder#contact");
  assert.equal(internalPageHref("https://theblackfemaleengineer.com/resources", preview), "/resources");
  assert.equal(internalPageHref("/blog?page=2", preview), "/blog?page=2");
  assert.equal(internalPageHref("#story", preview), "/about#story");
});
test("external services, email drafts, assets and downloads stay outside the router", () => {
  for (const href of ["https://canva.com/", "mailto:naya@bfepartnerships.com", "/downloads/content-engineering-blueprint.pdf", "/api/stripe/portal", "/studio/assets/naya-stairs.jpg", "http://["]) {
    assert.equal(internalPageHref(href, preview), null, href);
  }
});
test("editorial links keep BFE pages in the same tab and retire old purchase destinations", () => {
  assert.deepEqual(editorialLink("https://www.theblackfemaleengineer.com/about"), { href: "/about" });
  for (const href of ["/claudecode#enroll", "/pricing", "https://www.skool.com/bigstage", "https://buy.stripe.com/5kQeVcfop7f91y36Ni1VK00"]) {
    assert.equal(isRetiredOfferLink(href), true);
    assert.deepEqual(editorialLink(href), { href: "/work-with-naya" });
  }
  assert.equal(isRetiredOfferLink("/building-a-tech-audience/thank-you"), false);
  for (const href of ["https://www.skool.com/disgustingly-paid/about", "https://www.skool.com/disgustingly-paid"]) {
    assert.equal(isRetiredOfferLink(href), false, href);
    assert.deepEqual(editorialLink(href), { href, target: "_blank", rel: "noopener noreferrer" });
  }
  assert.deepEqual(editorialLink("https://www.canva.com/"), { href: "https://www.canva.com/", target: "_blank", rel: "noopener noreferrer" });
});

test("dedicated B2B pages retain the shared site navigation", () => {
  for (const path of ["/brand-partnerships", "/workshops", "/executive-advisory"]) assert.equal(hasSharedNavigation(path), true);
});

test("one menu destination represents the 1:1 engagement", () => {
  assert.deepEqual(menuLinks.filter(link => ["/executive-advisory", "/content-coaching"].includes(link.href)), [
    { href: "/executive-advisory", label: "Executive Content Advisory" },
  ]);
});
