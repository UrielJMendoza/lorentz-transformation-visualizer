// Geometry tests run in Node; they do not claim browser layout verification.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'web/diagram.js'), 'utf8'), sandbox);
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const states = JSON.parse(html.match(/<script id="lorentz-data" type="application\/json">([^<]+)<\/script>/)[1]);
for (const state of states) {
  const layout = sandbox.diagramLayout(state);
  const markup = sandbox.diagramMarkup(state);
  assert(!/NaN|Infinity/.test(markup), `Nonfinite SVG at beta ${state.beta}`);
  const events = [...markup.matchAll(/<circle class="event-point" cx="([^"]+)" cy="([^"]+)"/g)];
  assert.equal(events.length, 2);
  const points = [[3, 5], [state.x_prime, state.ct_prime]];
  events.forEach((event, i) => {
    const x = Number(event[1]), y = Number(event[2]);
    assert(x >= i*344+14 && x <= i*344+312, `Clipped event x at beta ${state.beta}`);
    assert(y >= 16 && y <= 310, `Clipped event time at beta ${state.beta}`);
    assert(Math.abs((x-(i*344+163))/layout.scale - points[i][0]) < 1e-9);
    assert(Math.abs((layout.zeroY-y)/layout.scale - points[i][1]) < 1e-9);
  });
  const rays = [...markup.matchAll(/<line class="light-ray" x1="([^"]+)" y1="([^"]+)" x2="([^"]+)" y2="([^"]+)"/g)];
  assert.equal(rays.length, 4);
  for (const ray of rays) {
    assert(Math.abs(Math.abs(Number(ray[3])-Number(ray[1])) - Math.abs(Number(ray[4])-Number(ray[2]))) < 1e-9, 'Light cone must stay at 45 degrees');
  }
}
console.log('PASS: all 199 states render two unclipped events, shared unit scales, and 45-degree light rays.');
