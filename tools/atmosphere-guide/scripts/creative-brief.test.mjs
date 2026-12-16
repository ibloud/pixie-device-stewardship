import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const html = readFileSync(new URL('../dist/client/index.html', import.meta.url), 'utf8');
const pilot = html.match(/<section [^>]*aria-labelledby="creative-briefs"[^>]*>(.*?)<\/section>/s)?.[1];

test('navigation reaches the prerendered pilot alongside publishing and Field Notes', () => {
  assert.match(html, /href="#publish-with-purpose".*href="#creative-briefs".*href="\/field-notes\/"/s);
  assert.equal(html.match(/id="creative-briefs"/g)?.length, 1);
  assert.match(pilot, /<h2 id="creative-briefs" tabindex="-1">Creative briefs — internal pilot/i);
  assert.match(html, /id="identity"/);
});

test('draft stays visible outside the simulation and cannot accept applications', () => {
  const intro = pilot.split('<details>')[0];
  assert.match(intro, /Synthetic example · Practice only · Draft/);
  assert.match(intro, /Not open for paid applications/);
  assert.match(intro, /No funding, fee or rights terms are agreed/);
  assert.doesNotMatch(pilot, /<(form|input|textarea|button|select)\b|mailto:/i);
  assert.match(pilot, /Draft\..*Open\..*counteroffer.*Agreed scope.*Delivery\..*Review\..*Accepted or closed/s);
  assert.match(pilot, /Confirm funding and sign a separate agreement before paid production/);
  assert.match(pilot, /Payment is manual and external/);
});

test('only the existing issue, optional Training paths, checkpoint and identity guidance are linked', () => {
  const training = 'https://loptrlab.com/training/';
  assert.deepEqual(Array.from(pilot.matchAll(/href="([^"]+)"/g), m => m[1]), [
    'https://github.com/ibloud/pixie-device-stewardship/issues/92',
    training + 'ai-literacy/rubrics.html',
    training + 'templates/training-plan.html#portfolio-evidence',
    training + 'pixie-contributors.html#work-to-evidence',
    training + 'independent-work.html#clients',
    '#identity'
  ]);
  assert.match(pilot, /self-reported.*submitted.*maintainer-reviewed/s);
  assert.match(pilot, /explicit portfolio display permission/);
});

test('portal exposes app discovery and working local destinations before hydration', () => {
  assert.match(html, /<label>Search apps<input type="search"/);
  assert.match(html, /<label>Category<select/);
  assert.match(html, /8 of 8 shown/);
  const ids = new Set(Array.from(html.matchAll(/ id="([^"]+)"/g), m => m[1]));
  for (const [,id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(id), id);
  for (const [,route] of html.matchAll(/href="(\/field-notes\/[^"]*)"/g)) {
    assert.ok(readFileSync(new URL('../dist/client' + route + 'index.html', import.meta.url)).length);
  }
});
