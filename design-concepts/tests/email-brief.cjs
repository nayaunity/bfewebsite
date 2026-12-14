// Exercise the real form handlers without opening an email app or sending mail.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function element(value = '') {
  return { value, textContent:'', dataset:{}, events:{}, focused:false,
    addEventListener(type, handler) { this.events[type] = handler; },
    focus() { this.focused = true; }
  };
}

const ids = ['experience-dialog','experience-dialog-content','visitor-type','visitor-pronoun',
  'visitor-ambition','invitation-response-title','invitation-response-copy','brief-type',
  'brief-context-label','brief-status','brief-form','brief-company','brief-context','brief-timing'];
const nodes = Object.fromEntries(ids.map(id => ['#' + id, element()]));
nodes['.invitation-work-link'] = element();
nodes['.menu-toggle'] = element();
nodes['#site-nav'] = { querySelectorAll:()=>[] };
const closeButton = element();
nodes['#experience-dialog'].querySelector = () => closeButton;
const sandbox = {
  concept:'world',
  live:'', URLSearchParams,
  document:{querySelector:selector=>nodes[selector] || null,querySelectorAll:()=>[],addEventListener:()=>{}},
  window:{location:{href:''}},
  email:subject=>'mailto:naya@bfepartnerships.com?subject=' + encodeURIComponent(subject)
};
const context = vm.createContext(sandbox);
if (process.argv.includes('--production')) {
  const runtime = fs.readFileSync(path.join(__dirname,'../../src/components/studio/generated/runtime.js'),'utf8');
  vm.runInContext(runtime.replace('export function initializeStudio', 'function initializeStudio'),context);
  vm.runInContext('initializeStudio(document)',context);
} else {
  for (const file of ['b2b-copy.js','studio-experiences.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname,'../dist',file),'utf8'),context);
  }
  vm.runInContext('initStudioExperiences()',context);
}

const audiences = [
  ['brand','Brand Partnership Inquiry','We’re a brand'],
  ['agency','Agency Content Workshop Inquiry','We’re an agency'],
  ['founder','Founder Content Coaching Inquiry','I’m a founder'],
  ['executive','Executive Content Coaching Inquiry','I’m an executive'],
  ['vc','Portfolio Founder Workshop Inquiry','We’re a VC firm']
];
const company = 'Example & Co + Partners';
const message = 'I want to share R&D ideas.\nKeep my voice: “clear, human, specific.”';
const timing = 'Q1 + Q2 / 2027';
for (const [audience, subject, opening] of audiences) {
  nodes['#visitor-type'].value = audience;
  nodes['#visitor-type'].events.change();
  assert.equal(nodes['#brief-type'].value, audience, 'Invitation choice must update the brief selector');
  nodes['#visitor-type'].value = 'brand';
  nodes['#brief-type'].value = audience;
  nodes['#brief-type'].events.change();
  assert.equal(nodes['#visitor-type'].value, audience, 'Brief selector must update the invitation');
  nodes['#brief-company'].value = company;
  nodes['#brief-context'].value = message;
  nodes['#brief-timing'].value = timing;
  let prevented = false;
  nodes['#brief-form'].events.submit({preventDefault(){ prevented = true; }});
  const draft = new URL(sandbox.window.location.href);
  assert.ok(prevented, 'Form must not submit to a server');
  assert.equal(draft.protocol,'mailto:');
  assert.equal(draft.pathname,'naya@bfepartnerships.com');
  assert.equal(draft.searchParams.get('subject'),subject);
  const body = draft.searchParams.get('body');
  for (const exactText of [opening,company,message,timing]) assert.ok(body.includes(exactText));
}

sandbox.window.location.href = '';
nodes['#brief-context'].value = '  \n  ';
nodes['#brief-form'].events.submit({preventDefault(){}});
assert.equal(sandbox.window.location.href,'', 'Whitespace-only briefs must be blocked');
assert.ok(nodes['#brief-context'].focused);
console.log('PASS: all 5 enquiry routes, recipient, subject, multiline encoding, and empty-brief guard. No email app opened and no message sent.');
