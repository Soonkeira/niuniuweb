// 四时祈愿树领域逻辑、千愿成林多树分片、三种身份投影、隐私降级、SSRF 防护、WebP 缩放与前后端接线自动化测试
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { EventEmitter } from 'node:events';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { createCosmosService } from '../cosmos.mjs';
import {
  WISH_TITLES,
  WISH_ICON_COUNT,
  WISH_TREE_CAPACITY,
  OFFICIAL_HOST_WISHES,
  getBeijingYear,
  isAllowedHuyaAvatarUrl,
  normalizeWishYear,
  normalizeTreeNo,
  treeNoFromSlot,
  localSlotFromSlot,
  normalizeWishCode,
  normalizeWishSubmission,
  projectOfficialWishes,
  projectPublicWish,
  resizeAvatarToWebp,
  createWishTreeService,
} from '../wish-tree.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function makeMemoryWishDb({ members = [], hiddenUids = [] } = {}) {
  const entries = [];
  let nextId = 1;
  const memberMap = new Map(members.map((m) => [Number(m.id), { ...m }]));
  const hiddenSet = new Set(hiddenUids.map(String));

  const api = {
    entries,
    memberMap,
    hiddenSet,
    async qAll(sql, ...params) {
      if (sql.includes('FROM member_users WHERE id IN')) {
        return params.map((id) => memberMap.get(Number(id))).filter(Boolean);
      }
      if (sql.includes('FROM hidden_uids')) {
        assert.match(sql, /\bSELECT\s+uid\s+FROM\s+hidden_uids\b/, 'hidden_uids column must be uid');
        return [...hiddenSet].map((uid) => ({ uid }));
      }
      if (sql.includes('SELECT DISTINCT year FROM wish_tree_entries')) {
        const years = [...new Set(entries.filter((e) => e.status === 'approved').map((e) => e.year))];
        return years.sort((a, b) => b - a).map((year) => ({ year }));
      }
      if (sql.includes('FROM wish_tree_entries') && sql.includes('slot_index >= ? AND slot_index < ?')) {
        const [year, slotLo, slotHi, limit] = params;
        return entries
          .filter((e) =>
            e.year === Number(year) &&
            e.status === 'approved' &&
            e.slot_index >= Number(slotLo) &&
            e.slot_index < Number(slotHi)
          )
          .sort((a, b) => (a.slot_index - b.slot_index) || (a.id - b.id))
          .slice(0, Number(limit) || WISH_TREE_CAPACITY)
          .map((e) => ({ ...e }));
      }
      throw new Error('Unexpected qAll SQL: ' + sql);
    },
    async qGet(sql, ...params) {
      if (sql.includes('FROM wish_tree_entries w') && sql.includes('JOIN member_users u')) {
        const e = entries.find((x) => x.id === Number(params[0]));
        if (!e || !e.member_id) return null;
        const m = memberMap.get(Number(e.member_id));
        if (!m) return null;
        return { ...e, huya_uid: m.huya_uid, huya_avatar: m.huya_avatar, disabled: m.disabled || 0 };
      }
      if (sql.includes('FROM hidden_uids WHERE uid =')) {
        return hiddenSet.has(String(params[0])) ? { hit: 1 } : null;
      }
      if (sql.includes('FROM wish_tree_entries') && sql.includes('WHERE year = ? AND actor_key = ?')) {
        const [year, actorKey] = params;
        const found = entries.find((e) => e.year === Number(year) && e.actor_key === actorKey);
        return found ? { ...found } : null;
      }
      if (sql.includes('FROM wish_tree_entries') && sql.includes('WHERE year = ? AND serial = ?')) {
        const [year, serial] = params;
        const found = entries.find((e) => e.year === Number(year) && e.serial === String(serial));
        return found ? { ...found } : null;
      }
      if (sql.includes('SELECT COUNT(*)::int AS cnt')) {
        const year = Number(params[0]);
        const approvedOnly = sql.includes("status = 'approved'");
        const list = entries.filter((e) => e.year === year && (!approvedOnly || e.status === 'approved'));
        const maxSlot = list.reduce((acc, e) => Math.max(acc, e.slot_index), -1);
        return { cnt: list.length, max_slot: maxSlot };
      }
      if (sql.includes('INSERT INTO wish_tree_entries')) {
        const [year, actor_key, serial, slot_index, title_idx, icon_idx, avatar_mode, nick, message, member_id, member_verified, ip_hash, created_at, updated_at] = params;
        const row = {
          id: nextId++,
          year, actor_key, star_slug: 'cosmos', serial, slot_index,
          title_idx, icon_idx, avatar_mode, nick, message,
          member_id, member_verified, status: 'approved', ip_hash, created_at, updated_at,
        };
        entries.push(row);
        return { ...row };
      }
      if (sql.includes('SELECT * FROM wish_tree_entries WHERE id = ?')) {
        const found = entries.find((e) => e.id === Number(params[0]));
        return found ? { ...found } : null;
      }
      throw new Error('Unexpected qGet SQL: ' + sql);
    },
    async qRun(sql, ...params) {
      if (sql.includes('pg_advisory_xact_lock')) return { changes: 0 };
      if (sql.includes('UPDATE wish_tree_entries')) {
        const [title_idx, icon_idx, avatar_mode, nick, message, member_id, member_verified, ip_hash, updated_at, id] = params;
        const row = entries.find((e) => e.id === Number(id));
        if (row) {
          Object.assign(row, { title_idx, icon_idx, avatar_mode, nick, message, member_id, member_verified, ip_hash, updated_at });
        }
        return { changes: row ? 1 : 0 };
      }
      throw new Error('Unexpected qRun SQL: ' + sql);
    },
    async withTx(fn) {
      return fn(api);
    },
  };
  return api;
}

test('normalizeWishSubmission enforces three-tier identity, nickname locking, and avatar rules', () => {
  const nowMs = Date.UTC(2027, 0, 1, 2, 0, 0);
  const year = getBeijingYear(nowMs);
  assert.equal(year, 2027);

  // 1. Logged-in + Huya-bound member: locks huya_nick, allows huya avatar, never falls back to username
  const huyaMember = {
    id: 42,
    username: 'secret_login_42',
    display_name: '展示名',
    huya_uid: '888888',
    huya_nick: '牛牛老水友',
    huya_avatar: 'https://huyaimg.msstatic.com/avatar/1001/ab/123.jpg',
  };
  const r1 = normalizeWishSubmission(
    { year, title_idx: 2, icon_idx: 5, avatar_mode: 'huya', nick: '企图冒充别人', message: '新年快乐' },
    { member: huyaMember, nowMs }
  );
  assert.equal(r1.ok, true);
  assert.equal(r1.value.nick, '牛牛老水友');
  assert.equal(r1.value.avatar_mode, 'huya');
  assert.equal(r1.value.member_verified, 1);

  // Huya-bound member can also explicitly choose a preset charm
  const r1Preset = normalizeWishSubmission(
    { year, title_idx: 0, icon_idx: 12, avatar_mode: 'preset', message: '' },
    { member: huyaMember, nowMs }
  );
  assert.equal(r1Preset.ok, true);
  assert.equal(r1Preset.value.avatar_mode, 'preset');
  assert.equal(r1Preset.value.message, WISH_TITLES[0]);

  // 2. Logged-in unbound member: cannot spoof avatar_mode='huya', never leaks username
  const unboundMember = {
    id: 77,
    username: 'login_only_77',
    display_name: 'login_only_77',
    huya_uid: null,
    huya_nick: '',
    huya_avatar: '',
  };
  const r2 = normalizeWishSubmission(
    { year, title_idx: 1, icon_idx: 7, avatar_mode: 'huya', nick: '', message: '平平安安' },
    { member: unboundMember, nowMs }
  );
  assert.equal(r2.ok, true);
  assert.equal(r2.value.avatar_mode, 'preset');
  assert.equal(r2.value.member_verified, 0);
  assert.equal(r2.value.nick, '牛牛居民');

  // 3. Guest: cannot spoof huya avatar, blank nick becomes 匿名水友
  const r3 = normalizeWishSubmission(
    { year, title_idx: 4, icon_idx: 3, avatar_mode: 'huya', nick: '', message: '所愿皆成' },
    { member: null, nowMs }
  );
  assert.equal(r3.ok, true);
  assert.equal(r3.value.avatar_mode, 'preset');
  assert.equal(r3.value.member_id, null);
  assert.equal(r3.value.member_verified, 0);
  assert.equal(r3.value.nick, '匿名水友');

  // Rejects wrong year or out-of-range icon
  assert.equal(normalizeWishSubmission({ year: 2026, title_idx: 0, icon_idx: 0 }, { nowMs }).ok, false);
  assert.equal(normalizeWishSubmission({ year, title_idx: 0, icon_idx: WISH_ICON_COUNT }, { nowMs }).ok, false);
  assert.equal(normalizeWishYear('1999', nowMs), null);
});

test('multi-tree helpers partition slots at 2,000 per tree and parse 10,000+ wish codes', () => {
  assert.equal(WISH_TREE_CAPACITY, 2000);
  assert.equal(normalizeTreeNo(''), 1);
  assert.equal(normalizeTreeNo('6'), 6);
  assert.equal(normalizeTreeNo('0'), null);
  assert.equal(normalizeTreeNo('99999'), null);

  assert.equal(treeNoFromSlot(0), 1);
  assert.equal(localSlotFromSlot(0), 0);
  assert.equal(treeNoFromSlot(1999), 1);
  assert.equal(localSlotFromSlot(1999), 1999);
  assert.equal(treeNoFromSlot(2000), 2);
  assert.equal(localSlotFromSlot(2000), 0);
  assert.equal(treeNoFromSlot(10005), 6);
  assert.equal(localSlotFromSlot(10005), 5);

  assert.deepEqual(normalizeWishCode('0001'), { year: null, serial: '0001' });
  assert.deepEqual(normalizeWishCode('10006'), { year: null, serial: '10006' });
  assert.deepEqual(normalizeWishCode('QY-2027-10006'), { year: 2027, serial: '10006' });
  assert.equal(normalizeWishCode('bad-code'), null);
  assert.equal(normalizeWishCode('0'), null);
});

test('isAllowedHuyaAvatarUrl strictly blocks SSRF hosts and accepts official Huya/QQ/WX avatar hosts', () => {
  assert.equal(isAllowedHuyaAvatarUrl('https://huyaimg.msstatic.com/avatar/1001/ab/123.jpg'), true);
  assert.equal(isAllowedHuyaAvatarUrl('https://downhdlogo.yy.com/hdlogo/640640/123.png'), true);
  assert.equal(isAllowedHuyaAvatarUrl('https://thirdwx.qlogo.cn/mmopen/abc'), true);
  assert.equal(isAllowedHuyaAvatarUrl('https://thirdqq.qlogo.cn/g?b=sdk'), true);

  assert.equal(isAllowedHuyaAvatarUrl('http://127.0.0.1:3210/api/internal/metrics'), false);
  assert.equal(isAllowedHuyaAvatarUrl('https://evil.example.com/msstatic.com/a.jpg'), false);
  assert.equal(isAllowedHuyaAvatarUrl('javascript:alert(1)'), false);
  assert.equal(isAllowedHuyaAvatarUrl('https://user:pass@huyaimg.msstatic.com/a.jpg'), false);
});

test('wishTree service handles upsert, idempotent edit, privacy degradation, hidden_uids, and avatar proxy', async () => {
  const nowMs = Date.UTC(2027, 0, 1, 3, 0, 0);
  const starBySlug = new Map([['liaoliao', { slug: 'liaoliao', name: '了了【牛牛】', accent_color: '#9F2B3F' }]]);
  const db = makeMemoryWishDb({
    members: [
      {
        id: 10,
        username: 'u10',
        display_name: '了了铁粉',
        huya_uid: '555666',
        huya_nick: '知了十号',
        huya_avatar: 'https://huyaimg.msstatic.com/avatar/10.jpg',
        home_star_slug: 'liaoliao',
        disabled: 0,
      },
      {
        id: 20,
        username: 'u20',
        display_name: '普通居民',
        huya_uid: null,
        huya_nick: '',
        huya_avatar: '',
        home_star_slug: '',
        disabled: 0,
      },
    ],
  });

  const samplePng = await sharp({
    create: { width: 320, height: 320, channels: 4, background: { r: 220, g: 160, b: 80, alpha: 1 } },
  }).png().toBuffer();

  let fetchCalls = 0;
  const fakeFetch = async () => {
    fetchCalls += 1;
    return {
      ok: true,
      headers: new Map([['content-type', 'image/png']]),
      async arrayBuffer() { return samplePng.buffer.slice(samplePng.byteOffset, samplePng.byteOffset + samplePng.byteLength); },
    };
  };

  const service = createWishTreeService({ db, starBySlug, fetchImpl: fakeFetch });

  // Initial snapshot has 0 official host wishes and 0 real wishes on tree 1
  const s0 = await service.getTreeSnapshot(2027, 1, nowMs);
  assert.equal(s0.tree_no, 1);
  assert.equal(s0.tree_count, 1);
  assert.equal(s0.tree_capacity, 2000);
  assert.equal(s0.official_count, 0);
  assert.equal(s0.year_real_count, 0);
  assert.equal(s0.real_count, 0);
  assert.equal(s0.wishes.length, 0);

  // Huya-bound member submits wish -> created, serial 0001, slot 0, tree 1, tier 'huya'
  const sub1 = normalizeWishSubmission(
    { year: 2027, title_idx: 0, icon_idx: 2, avatar_mode: 'huya', message: '今年一定顺顺利利' },
    { member: db.memberMap.get(10), nowMs }
  );
  const res1 = await service.upsertWish({ actorKey: 'm:10', input: sub1.value, ipHash: 'h1', nowMs });
  assert.equal(res1.created, true);
  assert.equal(res1.wish.serial, '0001');
  assert.equal(res1.wish.slot_index, 0);
  assert.equal(res1.wish.tree_no, 1);
  assert.equal(res1.wish.local_slot, 0);
  assert.equal(res1.wish.tier, 'huya');
  assert.equal(res1.wish.resident_no, 'NN-000010');
  assert.equal(res1.wish.avatar_mode, 'huya');
  assert.match(res1.wish.avatar_url, /^\/api\/wish-tree\/avatar\/1\?v=/);
  assert.equal(res1.wish.home_star.slug, 'liaoliao');

  // Same member edits wish -> preserves serial & slot_index
  const sub1Edit = normalizeWishSubmission(
    { year: 2027, title_idx: 6, icon_idx: 4, avatar_mode: 'huya', message: '更新后的心愿' },
    { member: db.memberMap.get(10), nowMs: nowMs + 1000 }
  );
  const res1Edit = await service.upsertWish({ actorKey: 'm:10', input: sub1Edit.value, ipHash: 'h1', nowMs: nowMs + 1000 });
  assert.equal(res1Edit.created, false);
  assert.equal(res1Edit.wish.serial, '0001');
  assert.equal(res1Edit.wish.slot_index, 0);
  assert.equal(res1Edit.wish.message, '更新后的心愿');

  // Avatar proxy resizes to 128x128 WebP and caches second read
  const av1 = await service.fetchWishAvatar(res1.wish.id);
  assert.equal(av1.status, 200);
  assert.equal(av1.ct, 'image/webp');
  const meta = await sharp(av1.buf).metadata();
  assert.equal(meta.format, 'webp');
  assert.equal(meta.width, 128);
  assert.equal(meta.height, 128);
  const av2 = await service.fetchWishAvatar(res1.wish.id);
  assert.equal(av2.status, 200);
  assert.equal(fetchCalls, 1);

  // Privacy: hiding huya_uid strips avatar, verified badge, home_star, masks nick, and blocks avatar proxy
  db.hiddenSet.add('555666');
  service.invalidate();
  const sHidden = await service.getTreeSnapshot(2027, 1, nowMs + 2000);
  const hiddenEntry = sHidden.wishes.find((w) => w.id === res1.wish.id);
  assert.equal(hiddenEntry.tier, 'member');
  assert.equal(hiddenEntry.avatar_mode, 'preset');
  assert.equal(hiddenEntry.avatar_url, '');
  assert.equal(hiddenEntry.nick, '匿名水友');
  assert.equal(hiddenEntry.home_star, null);
  const avHidden = await service.fetchWishAvatar(res1.wish.id);
  assert.equal(avHidden.status, 404);

  // Guest wish & admin rejection prevents self-edit resurrection
  const subGuest = normalizeWishSubmission(
    { year: 2027, title_idx: 1, icon_idx: 8, nick: '路人甲', message: '路过许个愿' },
    { member: null, nowMs }
  );
  const resGuest = await service.upsertWish({ actorKey: 'v:0123456789abcdef0123456789abcdef', input: subGuest.value, ipHash: 'h2', nowMs });
  assert.equal(resGuest.created, true);
  assert.equal(resGuest.wish.tier, 'guest');
  assert.equal(resGuest.wish.resident_no, '');
  // Simulate admin takedown
  db.entries.find((e) => e.id === resGuest.wish.id).status = 'rejected';
  service.invalidate();
  const sAfter = await service.getTreeSnapshot(2027, 1, nowMs + 3000);
  assert.equal(sAfter.wishes.some((w) => w.id === resGuest.wish.id), false);
  const retryRejected = await service.upsertWish({ actorKey: 'v:0123456789abcdef0123456789abcdef', input: subGuest.value, ipHash: 'h2', nowMs });
  assert.equal(retryRejected.rejected, true);
});

test('wishTree scales seamlessly past 10,000 wishes via 2,000-slot trees and O(log N) lookup', async () => {
  const nowMs = Date.UTC(2027, 0, 1, 5, 0, 0);
  const db = makeMemoryWishDb();

  // Seed a wish on Tree #1 and a wish at slot 10,005 (Tree #6, local_slot 5)
  db.entries.push(
    {
      id: 1, year: 2027, actor_key: 'v:tree1', star_slug: 'cosmos', serial: '0010', slot_index: 9,
      title_idx: 0, icon_idx: 1, avatar_mode: 'preset', nick: '一号树水友', message: '一号树心愿',
      member_id: null, member_verified: 0, status: 'approved', ip_hash: 'a', created_at: nowMs, updated_at: nowMs,
    },
    {
      id: 2, year: 2027, actor_key: 'v:tree6', star_slug: 'cosmos', serial: '10006', slot_index: 10005,
      title_idx: 3, icon_idx: 9, avatar_mode: 'preset', nick: '六号树水友', message: '突破一万枚心愿！',
      member_id: null, member_verified: 0, status: 'approved', ip_hash: 'b', created_at: nowMs + 1, updated_at: nowMs + 1,
    }
  );

  const service = createWishTreeService({ db });

  // Adding a new wish beyond 10,000 does NOT fail with a 5,000 cap; allocates slot 10,006 on Tree #6
  const subNew = normalizeWishSubmission(
    { year: 2027, title_idx: 7, icon_idx: 14, nick: '一万零七', message: '千愿成林' },
    { member: null, nowMs: nowMs + 10 }
  );
  const created = await service.upsertWish({ actorKey: 'v:over10k', input: subNew.value, ipHash: 'c', nowMs: nowMs + 10 });
  assert.equal(created.created, true);
  assert.equal(created.wish.slot_index, 10006);
  assert.equal(created.wish.serial, '10007');
  assert.equal(created.wish.tree_no, 6);
  assert.equal(created.wish.local_slot, 6);

  // Tree #1 snapshot returns ONLY Tree #1 user wishes (no official seeds), while reporting tree_count=6 and year_real_count=3
  const t1 = await service.getTreeSnapshot(2027, 1, nowMs + 20);
  assert.equal(t1.tree_no, 1);
  assert.equal(t1.tree_count, 6);
  assert.equal(t1.year_real_count, 3);
  assert.equal(t1.real_count, 1);
  assert.equal(t1.wishes.length, 1);

  // Tree #6 snapshot returns ONLY Tree #6 wishes
  const t6 = await service.getTreeSnapshot(2027, 6, nowMs + 20);
  assert.equal(t6.tree_no, 6);
  assert.equal(t6.tree_count, 6);
  assert.equal(t6.year_real_count, 3);
  assert.equal(t6.real_count, 2);
  assert.equal(t6.wishes.length, 2);
  assert.equal(t6.wishes[0].local_slot, 5);
  assert.equal(t6.wishes[1].local_slot, 6);

  // Cross-tree lookup finds Tree #6 and Tree #1 user wishes, and returns null for removed official seeds
  const found6 = await service.lookupWishByCode(2027, 'QY-2027-10006');
  assert.ok(found6);
  assert.equal(found6.tree_no, 6);
  assert.equal(found6.local_slot, 5);
  assert.equal(found6.nick, '六号树水友');

  const foundShort = await service.lookupWishByCode(2027, '10007');
  assert.ok(foundShort);
  assert.equal(foundShort.tree_no, 6);

  const found1 = await service.lookupWishByCode(2027, '0010');
  assert.ok(found1);
  assert.equal(found1.is_official, false);
  assert.equal(found1.tree_no, 1);

  assert.equal(await service.lookupWishByCode(2027, '0001'), null);
  assert.equal(await service.lookupWishByCode(2027, '999999'), null);
});

test('resizeAvatarToWebp shrinks large images and avatar proxy enforces bounded concurrency', async () => {
  const bigPng = await sharp({
    create: { width: 640, height: 480, channels: 3, background: { r: 80, g: 120, b: 160 } },
  }).png().toBuffer();
  const resized = await resizeAvatarToWebp(bigPng, 'image/png');
  assert.equal(resized.ct, 'image/webp');
  const meta = await sharp(resized.buf).metadata();
  assert.equal(meta.width, 128);
  assert.equal(meta.height, 128);

  // Concurrency cap test: 6 in-flight upstream fetches succeed, 7th returns 503 immediately
  const members = Array.from({ length: 7 }, (_, i) => ({
    id: i + 1, username: `u${i + 1}`, display_name: `u${i + 1}`,
    huya_uid: String(9000 + i), huya_nick: `水友${i + 1}`,
    huya_avatar: `https://huyaimg.msstatic.com/avatar/${i + 1}.jpg`, disabled: 0,
  }));
  const db = makeMemoryWishDb({ members });
  for (let i = 0; i < 7; i++) {
    db.entries.push({
      id: i + 1, year: 2027, actor_key: `m:${i + 1}`, star_slug: 'cosmos',
      serial: String(i + 10).padStart(4, '0'), slot_index: i + 9,
      title_idx: 0, icon_idx: 0, avatar_mode: 'huya', nick: `水友${i + 1}`, message: 'hi',
      member_id: i + 1, member_verified: 1, status: 'approved', ip_hash: 'x', created_at: 1, updated_at: 1,
    });
  }
  const resolvers = [];
  const slowFetch = () => new Promise((resolve) => {
    resolvers.push(() => resolve({
      ok: true,
      headers: new Map([['content-type', 'image/png']]),
      async arrayBuffer() { return bigPng.buffer.slice(bigPng.byteOffset, bigPng.byteOffset + bigPng.byteLength); },
    }));
  });
  const service = createWishTreeService({ db, fetchImpl: slowFetch });
  const pFirst6 = [1, 2, 3, 4, 5, 6].map((id) => service.fetchWishAvatar(id));
  await new Promise((r) => setTimeout(r, 10));
  const res7 = await service.fetchWishAvatar(7);
  assert.equal(res7.status, 503);
  for (const fn of resolvers) fn();
  const settled6 = await Promise.all(pFirst6);
  assert.ok(settled6.every((r) => r.status === 200 && r.ct === 'image/webp'));
});

test('wish-tree static page, assets, server route, preview, Dockerfile, and admin UI are wired cleanly', () => {
  const html = fs.readFileSync(path.join(ROOT, 'public/wish-tree.html'), 'utf8');
  assert.match(html, /id="siteNoticeBar"[^>]*data-auto-notice="1"/);
  assert.match(html, /id="memberNavSlot"/);
  assert.match(html, /id="treeNo"/);
  assert.match(html, /nn-home-theme/);
  assert.match(html, /href="\/data"/);
  assert.match(html, /href="\/live-wall"/);
  assert.match(html, /href="\/wallet"/);
  assert.match(html, /href="\/exam"/);
  assert.match(html, /\/assets\/wish-tree\.js\?v=__V_WISH_TREE_JS__/);
  assert.match(html, /\/assets\/wish-tree-sky\.webp\?v=__V_WISH_SKY__/);
  assert.match(html, /\/assets\/wish-tree-avatars\.webp\?v=__V_WISH_AVATARS__/);
  assert.doesNotMatch(html, /模拟人数|换一组头像/);

  const skySize = fs.statSync(path.join(ROOT, 'public/assets/wish-tree-sky.webp')).size;
  const avaSize = fs.statSync(path.join(ROOT, 'public/assets/wish-tree-avatars.webp')).size;
  assert.ok(skySize > 0 && skySize <= 250 * 1024, `wish-tree-sky.webp should be <= 250KB, got ${skySize}`);
  assert.ok(avaSize > 0 && avaSize <= 500 * 1024, `wish-tree-avatars.webp should be <= 500KB, got ${avaSize}`);

  const serverSrc = fs.readFileSync(path.join(ROOT, 'server.mjs'), 'utf8');
  assert.match(serverSrc, /pathname === '\/wish-tree'/);
  const previewSrc = fs.readFileSync(path.join(ROOT, 'dev-preview.mjs'), 'utf8');
  assert.match(previewSrc, /p === '\/wish-tree'/);
  assert.match(previewSrc, /\/api\/wish-tree\/lookup/);
  const dockerfile = fs.readFileSync(path.join(ROOT, 'deploy/Dockerfile'), 'utf8');
  assert.match(dockerfile, /wish-tree\.mjs/);
  const adminJs = fs.readFileSync(path.join(ROOT, 'public/assets/admin.js'), 'utf8');
  assert.match(adminJs, /\['wish', '祈愿树'/);
  const official = projectOfficialWishes(2027);
  assert.equal(official.length, 0);
  assert.equal(projectPublicWish({
    id: 99, year: 2027, serial: '0099', slot_index: 98, title_idx: 0, icon_idx: 1,
    avatar_mode: 'preset', nick: '测试', message: '心愿', member_id: null, member_verified: 0,
  }).tier, 'guest');
});

test('cosmos.handleRequest dispatches /api/wish-tree and /api/wish-tree/lookup end-to-end', async (t) => {
  const db = makeMemoryWishDb();
  const baseQAll = db.qAll.bind(db);
  const baseQGet = db.qGet.bind(db);
  const baseQRun = db.qRun.bind(db);
  const wrappedDb = {
    ...db,
    async qAll(sql, ...params) {
      if (sql.includes('FROM wish_tree_entries') || sql.includes('FROM member_users') || sql.includes('FROM hidden_uids')) {
        return baseQAll(sql, ...params);
      }
      return [];
    },
    async qGet(sql, ...params) {
      if (sql.includes('FROM wish_tree_entries') || sql.includes('INSERT INTO wish_tree_entries') || sql.includes('FROM hidden_uids')) {
        return baseQGet(sql, ...params);
      }
      return null;
    },
    async qRun(sql, ...params) {
      if (sql.includes('wish_tree_entries') || sql.includes('pg_advisory_xact_lock')) {
        return baseQRun(sql, ...params);
      }
      return { changes: 0 };
    },
  };
  const tmpData = fs.mkdtempSync(path.join(os.tmpdir(), 'nncm-wt-cosmos-'));
  const service = await createCosmosService({
    db: wrappedDb,
    dataDir: tmpData,
    log: () => {},
    checkRateLimit: () => true,
    getClientIp: () => '127.0.0.1',
  });
  t.after(() => {
    service.close();
    fs.rmSync(tmpData, { recursive: true, force: true });
  });

  async function callRoute(method, rawUrl, bodyObj = null) {
    const req = new EventEmitter();
    req.method = method;
    req.url = rawUrl;
    req.headers = {
      host: 'nncm.top',
      ...(method === 'POST' ? { origin: 'https://nncm.top', 'content-type': 'application/json' } : {}),
    };
    req.socket = { remoteAddress: '127.0.0.1' };
    req.destroy = () => {};
    let status = 0;
    let payload = null;
    const headers = {};
    const res = {
      setHeader(k, v) { headers[k.toLowerCase()] = v; },
      getHeader(k) { return headers[k.toLowerCase()]; },
    };
    const sendJson = (_res, code, data, extra) => {
      status = code;
      payload = data;
      if (extra) for (const [k, v] of Object.entries(extra)) headers[k.toLowerCase()] = v;
    };
    const url = new URL(rawUrl, 'https://nncm.top');
    const p = service.handleRequest(req, res, url, url.pathname, sendJson);
    if (bodyObj != null) {
      setImmediate(() => {
        req.emit('data', Buffer.from(JSON.stringify(bodyObj)));
        req.emit('end');
      });
    }
    const handled = await p;
    return { handled, status, payload, headers };
  }

  const rList = await callRoute('GET', '/api/wish-tree?year=2027&tree=1');
  assert.equal(rList.handled, true);
  assert.equal(rList.status, 200);
  assert.equal(rList.payload.ok, true);
  assert.equal(rList.payload.official_count, 0);
  assert.equal(rList.payload.wishes.length, 0);
  assert.equal(rList.headers['cache-control'], 'public, max-age=15');

  const rLookupEmpty = await callRoute('GET', '/api/wish-tree/lookup?year=2027&code=0001');
  assert.equal(rLookupEmpty.handled, true);
  assert.equal(rLookupEmpty.status, 404);

  const curYear = getBeijingYear();
  const rPost = await callRoute('POST', '/api/wish-tree/wish', {
    year: curYear, title_idx: 0, icon_idx: 2, avatar_mode: 'preset', nick: '端到端水友', message: '新的一年万事胜意',
  });
  assert.equal(rPost.handled, true);
  assert.equal(rPost.status, 201);
  assert.equal(rPost.payload.ok, true);
  assert.equal(rPost.payload.wish.serial, '0001');
  assert.equal(rPost.payload.wish.tier, 'guest');

  const rLookup = await callRoute('GET', `/api/wish-tree/lookup?year=${curYear}&code=0001`);
  assert.equal(rLookup.handled, true);
  assert.equal(rLookup.status, 200);
  assert.equal(rLookup.payload.wish.code, `QY-${curYear}-0001`);
  assert.equal(rLookup.payload.wish.tree_no, 1);
});
