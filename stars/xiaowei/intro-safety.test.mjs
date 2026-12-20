import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const read = (name) => readFile(resolve(here, name), 'utf8');

test('小唯支站继续加载原主页脚本', async () => {
  const html = await read('index.html');
  assert.match(html, /\/assets\/star-modules\.js/);
  assert.match(html, /\/stars\/xiaowei\/app\.js/);
  assert.match(html, /id="xwView"/);
});

test('未验收新素材前，不得启用旧开场或引用参考视频', async () => {
  const html = await read('index.html');
  assert.doesNotMatch(html, /opening\.css|opening\.js|xwOpening|xiaowei-camera-sign\.mp4|7046f8cd40a66d1c659aae52cbb13b23/);
});

test('时间线明确要求新素材与逐帧笔尖校准', async () => {
  const timeline = JSON.parse(await read('timeline.json'));
  assert.equal(timeline.status.integration, 'disabled-until-media-approved');
  assert.equal(timeline.status.referenceVideo, 'motion-reference-only-never-final-footage');
  assert.equal(timeline.acceptance.signatureText, '小唯');
  assert.equal(timeline.acceptance.pinkTrailFollowsPenTip, true);
  assert.equal(timeline.acceptance.catMustBeGoldenLongHair, true);
});
