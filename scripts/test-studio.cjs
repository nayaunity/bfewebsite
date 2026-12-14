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
  const offers = Array.from({ length: 4 }, (_, i) => Object.assign(element(`offer-${i}`), { dataset: { offer: String(i) } }));
  const document = {
    querySelector: element,
    querySelectorAll: selector => selector === '[data-offer]' ? offers : [],
  };
  const window = { location: { search, href: '' } };
  vm.runInNewContext(`${source}\ninitializeStudio(document);`, { document, window, URLSearchParams });
  return { element, offers, window };
}

for (const path of ['brand', 'agency', 'founder', 'executive', 'vc', 'support']) {
  const { element, window } = setup(`?inquiry=${path}`);
  assert.equal(element('#brief-type').value, path);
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
  assert.match(draft.searchParams.get('body'), /Acme & Co/);
  assert.match(draft.searchParams.get('body'), /A founder’s voice.\nA clear point of view./);
  element('#brief-type').value = 'brand';
  element('#brief-type').handlers.change();
  assert.equal(element('#visitor-type').value, 'brand');
  element('#visitor-type').value = path;
  element('#visitor-type').handlers.change();
  assert.equal(element('#brief-type').value, path);
}
{
  const { element, offers, window } = setup('?inquiry=unknown');
  assert.equal(element('#brief-type').value, 'brand');
  element('#brief-context').value = '   ';
  element('#brief-form').handlers.submit({ preventDefault() {} });
  assert.equal(window.location.href, '');
  assert.ok(element('#brief-context').focused);
  ['brand', 'agency', 'founder', 'support'].forEach((path, i) => {
    offers[i].handlers.click();
    assert.match(element('#experience-dialog-content').innerHTML, new RegExp(`data-inquiry="${path}"`));
    element('#experience-dialog-content').handlers.click({ target: { closest: () => ({ dataset: { inquiry: path } }) } });
    assert.equal(element('#experience-dialog').open, false);
    assert.equal(element('#brief-type').value, path);
  });
}
console.log('Studio enquiries passed: six paths, both selectors, four offer links, encoded drafts, and empty-input protection. No emails sent.');
