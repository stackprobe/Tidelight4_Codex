import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// Exercise the actual loader and Canvas renderer with controlled decode results.
function setup() {
  let now = 0, nextTimer = 0;
  const timers = new Map(), requests = [], text = [], draws = [];
  const graphics = () => ({
    globalAlpha: 1, save() {}, restore() {}, fillRect() {}, clearRect() {},
    drawImage(image) { draws.push(image); }, fillText(value) { text.push(value); }
  });
  const canvas = () => ({ width: 720, height: 1280, getContext: graphics });
  class Image {
    width = 480; height = 1024;
    removeAttribute() { this.src = ''; }
    decode() {
      return new Promise((resolve, reject) => requests.push({ image: this, resolve, reject, at: now }));
    }
  }
  const context = vm.createContext({
    URL, Image, document: { currentScript: { src: 'https://example.test/game/js/scenario.js' }, createElement: canvas },
    matchMedia: () => ({ matches: true }), performance: { now: () => now },
    setTimeout(fn, delay) { timers.set(++nextTimer, { fn, at: now + delay }); return nextTimer; },
    clearTimeout(id) { timers.delete(id); }
  });
  for (const name of ['scenario', 'scene']) vm.runInContext(
    readFileSync(new URL(`../DocRoot/js/${name}.js`, import.meta.url), 'utf8'), context);
  const loader = context.StoryWalkScenario;
  const scene = vm.runInContext('StoryWalkScene.createScene', context)(canvas());
  function tick(ms) {
    const end = now + ms;
    for (;;) {
      const next = [...timers].sort((a, b) => a[1].at - b[1].at)[0];
      if (!next || next[1].at > end) break;
      now = next[1].at; timers.delete(next[0]); next[1].fn();
    }
    now = end;
  }
  return { loader, scene, timers, requests, text, draws, tick };
}
const flush = async () => { for (let i = 0; i < 5; i++) await Promise.resolve(); };
const error = 'ダウンロードに失敗しました。';

const failed = setup();
const promise = failed.loader.loadImage('images/background.jpg');
assert.equal(failed.loader.loadImage('images/background.jpg'), promise, 'Share one request per path');
const image = await promise;
await failed.scene.background(image, 'cover', 0);
assert.equal(failed.draws.includes(image), false, 'Never draw an undecoded image');
failed.tick(60000);
assert.equal(failed.requests.length, 1, 'No timeout/retry while a request is pending');
for (const [index, delay] of [1000, 2000, 4000].entries()) {
  failed.requests[index].reject(new Error('network'));
  await flush();
  assert.equal(failed.text.includes(error), false, 'No error until retries are exhausted');
  failed.tick(delay - 1); assert.equal(failed.requests.length, index + 1);
  failed.tick(1); assert.equal(failed.requests.length, index + 2);
}
failed.requests[3].reject(new Error('decode'));
await flush();
assert.equal(image.storyFailed, true);
assert.ok(failed.text.includes(error), 'Failure redraws the displayed image');
failed.tick(60000); failed.loader.loadImage('images/background.jpg');
assert.equal(failed.requests.length, 4, 'Final failures remain cached until release');

const success = setup();
const portrait = await success.loader.loadImage('images/person.png');
await success.scene.show('person', portrait, 'center', 1, 0);
success.requests[0].reject(new Error('network')); await flush();
success.tick(1000); success.requests[1].resolve(); await flush();
assert.equal(portrait.storyReady, true);
assert.ok(success.draws.includes(portrait), 'Success redraws an already visible portrait');
success.tick(60000); assert.equal(success.requests.length, 2);
assert.equal(success.text.includes(error), false);

const hidden = setup();
await hidden.loader.loadImage('images/unused.png');
for (const [i, delay] of [1000, 2000, 4000].entries()) {
  hidden.requests[i].reject(); await flush(); hidden.tick(delay);
}
hidden.requests[3].reject(); await flush();
assert.equal(hidden.text.includes(error), false, 'Unused failures stay invisible');

const cancelled = setup();
const old = await cancelled.loader.loadImage('images/old.png');
cancelled.requests[0].reject(); await flush();
cancelled.loader.setImageScope([]);
assert.equal(cancelled.timers.size, 0);
cancelled.tick(60000); assert.equal(cancelled.requests.length, 1);
const replacement = await cancelled.loader.loadImage('images/old.png');
assert.notEqual(old, replacement);
cancelled.loader.setImageScope(['images/old.png']);
assert.equal(await cancelled.loader.loadImage('images/old.png'), replacement, 'Retain shared paths');
cancelled.loader.setImageScope([]);
const newest = await cancelled.loader.loadImage('images/old.png');
cancelled.requests[1].resolve(); await flush();
assert.equal(replacement.storyReady, false, 'Ignore success after release');
assert.equal(newest.storyReady, false);
cancelled.requests[2].reject(); await flush();
cancelled.tick(1000); assert.equal(cancelled.requests.length, 4);
cancelled.loader.setImageScope([]);
cancelled.requests[3].reject(); await flush();
assert.equal(cancelled.timers.size, 0, 'Ignore failure after release');
console.log('画像 OK: 通信待ち、1秒/2秒/4秒、最大4回、成功時描画、最終失敗表示、共有・解放・古い結果の無視。');

// Part transitions may briefly retain a released background for a crossfade.
// It must be treated as a placeholder rather than passed to drawImage without src.
const released = setup();
const background = await released.loader.loadImage('images/background.jpg');
released.requests[0].resolve(); await flush();
await released.scene.background(background, 'cover', 0);
released.loader.setImageScope([]);
assert.equal(background.storyReady, false);
const previousDraws = released.draws.length;
released.scene.reset(true);
assert.equal(released.draws.length, previousDraws, 'Never draw an image whose src was removed');
