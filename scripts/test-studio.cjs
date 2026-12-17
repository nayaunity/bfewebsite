// Exercise generated enquiry handlers without opening an email app or sending mail.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync('src/components/studio/generated/runtime.js', 'utf8').replace('export function', 'function');

function setup(search = '') {
  const elements = new Map();
  const element = key => {
    if (!elements.has(key)) elements.set(key, {
      value: '', dataset: {}, textContent: '', innerHTML: '', handlers: {},
      addEventListener(name, fn) { this.handlers[name] = fn; },
      querySelector() { return element('close'); },
      showModal() { this.open = true; }, close() { this.open = false; },
      focus() { this.focused = true; },
    });
    return elements.get(key);
  };
  const offers = Array.from({ length: 3 }, (_, i) => Object.assign(element(`offer-${i}`), { dataset: { offer: String(i) } }));
  const document = {
    querySelector: element,
    querySelectorAll: selector => selector === '[data-offer]' ? offers : [],
    addEventListener(name, fn) { element('root').handlers[name] = fn; },
  };
  const window = { location: { search, href: '' } };
  vm.runInNewContext(`${source}\ninitializeStudio(document);`, { document, window, URLSearchParams });
  return { element, offers, window };
}

for (const path of ['brand', 'agency', 'founder', 'executive', 'vc']) {
  const { element, window } = setup(`?inquiry=${path}`);
  assert.equal(element('#brief-type').value, path === 'founder' ? 'executive' : path);
  assert.equal(element('#visitor-type').value, path);
  element('#brief-company').value = '  Acme & Co  ';
  element('#brief-context').value = '  A founder’s voice.\nA clear point of view.  ';
  element('#brief-timing').value = 'Next quarter';
  let prevented = false;
  element('#brief-form').handlers.submit({ preventDefault() { prevented = true; } });
  assert.ok(prevented);
  const draft = new URL(window.location.href);
  assert.equal(draft.protocol, 'mailto:');
  assert.equal(draft.pathname, 'naya@bfepartnerships.com');
  assert.match(draft.searchParams.get('subject'), /Inquiry$/);
  if (path === 'founder' || path === 'executive') {
    assert.equal(draft.searchParams.get('subject'), 'Executive Content Advisory Inquiry');
    assert.match(draft.searchParams.get('body'), path === 'founder' ? /I’m a founder/ : /I’m an executive/);
  }
  assert.match(draft.searchParams.get('body'), /Acme & Co/);
  assert.match(draft.searchParams.get('body'), /A founder’s voice.\nA clear point of view./);
  element('#brief-type').value = 'brand';
  element('#brief-type').handlers.change();
  assert.equal(element('#visitor-type').value, 'brand');
  element('#visitor-type').value = path;
  element('#visitor-type').handlers.change();
  assert.equal(element('#brief-type').value, path === 'founder' ? 'executive' : path);
}
{
  const { element, offers, window } = setup('?inquiry=unknown');
  assert.equal(element('#brief-type').value, 'brand');
  element('#brief-context').value = '   ';
  element('#brief-form').handlers.submit({ preventDefault() {} });
  assert.equal(window.location.href, '');
  assert.ok(element('#brief-context').focused);
  ['brand', 'agency', 'founder'].forEach((path, i) => {
    offers[i].handlers.click();
    assert.match(element('#experience-dialog-content').innerHTML, new RegExp(`data-inquiry="${path}"`));
    element('root').handlers.click({ target: { closest: () => ({ dataset: { inquiry: path } }) } });
    assert.equal(element('#experience-dialog').open, false);
    assert.equal(element('#brief-type').value, path === 'founder' ? 'executive' : path);
    assert.ok(element('#brief-type').focused);
  });
}
{
  const { html } = JSON.parse(fs.readFileSync('src/components/studio/generated/markup.json', 'utf8'));
  const photoLayers = [...html.matchAll(/<img[^>]*class="collage-photo[^"]*"[^>]*>/g)].map(match => match[0]);
  assert.equal(photoLayers.length, 3);
  photoLayers.forEach(layer => assert.match(layer, /style="visibility:hidden"/, 'The server HTML must never expose an incomplete portrait.'));
  assert.doesNotMatch(html, /data-offer=/, 'Homepage offers must lead directly to the composer, without a repeated sales modal.');
  assert.doesNotMatch(html, /content-coaching|content coaching/i);
  assert.match(html, /Executive Content Advisory/i);
  const briefTopics = html.match(/<select id="brief-type"[^>]*>(.*?)<\/select>/)[1];
  assert.equal((briefTopics.match(/Executive Content Advisory/g) || []).length, 1);
  const inquiries = [...html.matchAll(/<a[^>]*href="#brief-form"[^>]*data-inquiry="([^"]+)"[^>]*>/g)].map(match => match[1]);
  assert.deepEqual(inquiries, ['agency']);
  assert.doesNotMatch(html, /coaching graduate|returning client|value="support"|data-inquiry="support"/);
  assert.match(html, /href="\/executive-advisory#ownership-title">See what you take with you/);
  assert.match(html, /href="\/executive-advisory">Explore the 1:1 engagement/);
  const { element } = setup();
  for (const inquiry of inquiries) {
    element('root').handlers.click({ target: { closest: () => ({ dataset: { inquiry } }) } });
    assert.equal(element('#brief-type').value, inquiry);
    assert.ok(!element('#experience-dialog').open, 'Inquiring must not open a dialog.');
  }
  assert.deepEqual([...html.matchAll(/data-project="([^"]+)"/g)].map(match => match[1]), ['editor', 'editor'], 'Only playable video previews should add a modal step.');
  assert.match(html, /class="os-thinking-frame" href="\/resources\/content-engineering-blueprint"/);
  assert.match(html, /class="text-link invitation-work-link" href="\/brand-partnerships"/);
  element('#visitor-type').value = 'vc';
  element('#visitor-type').handlers.change();
  assert.equal(element('.invitation-work-link').href, '/workshops');
  for (const [inquiry, destination] of Object.entries({brand:'/brand-partnerships',agency:'/workshops',vc:'/workshops',founder:'/executive-advisory',executive:'/executive-advisory'})) {
    const context = setup(`?inquiry=${inquiry}`);
    assert.equal(context.element('.invitation-work-link').href, destination);
  }
}
{
  const { element } = setup('?inquiry=support');
  assert.equal(element('#brief-type').value, 'brand', 'Retired support URLs must fall back to a valid prospect inquiry.');
}
console.log('Studio flows passed: five prospect enquiry paths, direct workshop CTA and dedicated offer destinations, direct project links, video previews, encoded drafts, and empty-input protection. No emails sent.');
