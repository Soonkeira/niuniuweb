/**
 * 牛牛宇宙 · 四时祈愿树 领域逻辑与缓存模块
 * 千愿成林架构：每棵树恒定 2,000 枚容量、年度心愿无硬上限、跨树编号 O(log N) 直达、
 * 三种身份安全投影、年度/单树快照缓存与 128x128 WebP 同源虎牙头像代理。
 */
import sharp from 'sharp';

export const WISH_TITLES = [
  '万事胜意',
  '平安喜乐',
  '心想事成',
  '山海相逢',
  '所愿皆成',
  '一切顺利',
  '岁岁常安',
  '好事发生',
];

export const WISH_ICON_COUNT = 36;
export const WISH_TREE_CAPACITY = 2000;
export const WISH_MIN_YEAR = 2026;
export const WISH_MAX_YEAR = 2035;

export const OFFICIAL_HOST_WISHES = [
  { id: -1, serial: '0001', slot_index: 0, title_idx: 0, icon_idx: 0, nick: 'Karsamzing苏弟', message: '新的一年，祝牛牛宇宙的兄弟姐妹们都能打得开心、吃得痛快！', home_star_slug: 'sudi' },
  { id: -2, serial: '0002', slot_index: 1, title_idx: 7, icon_idx: 1, nick: 'DANK1NG', message: '把把五杀，天天好运，有空多来树下坐坐。', home_star_slug: 'dank1ng' },
  { id: -3, serial: '0003', slot_index: 2, title_idx: 1, icon_idx: 2, nick: '了了【牛牛】', message: '知了们今年也要按时吃饭、早点睡觉，平平安安呀。', home_star_slug: 'liaoliao' },
  { id: -4, serial: '0004', slot_index: 3, title_idx: 4, icon_idx: 3, nick: '乔乔乔大王', message: '希望今年每一天都能和小老虎一起闪闪发光！', home_star_slug: 'qiaoqiao' },
  { id: -5, serial: '0005', slot_index: 4, title_idx: 5, icon_idx: 4, nick: '花生米【牛牛】', message: '米崽们新的一年顺顺利利，烦恼统统清空！', home_star_slug: 'huashengmi' },
  { id: -6, serial: '0006', slot_index: 5, title_idx: 2, icon_idx: 5, nick: '小唯【牛牛】', message: '愿所有豆奶都能把喜欢的小卡和好心情一起收进口袋。', home_star_slug: 'xiaowei' },
  { id: -7, serial: '0007', slot_index: 6, title_idx: 6, icon_idx: 6, nick: '邦邦【牛牛】', message: '慢下来也没关系，竹子管够，岁岁常安。', home_star_slug: 'bangbang' },
  { id: -8, serial: '0008', slot_index: 7, title_idx: 3, icon_idx: 7, nick: '鲤鱼炫【牛牛】', message: '好运像锦鲤一样游到大家身边，山海终会相逢。', home_star_slug: 'liyuxuan' },
  { id: -9, serial: '0009', slot_index: 8, title_idx: 7, icon_idx: 8, nick: '凯文KING【牛牛】', message: '红塑料凳已经摆好，扎啤满上，今年一起干杯！', home_star_slug: 'kevin' },
];

const ALLOWED_AVATAR_HOSTS = [
  /\.msstatic\.com$/i,
  /^downhdlogo\.yy\.com$/i,
  /^thirdwx\.qlogo\.cn$/i,
  /^thirdqq\.qlogo\.cn$/i,
];

export function getBeijingYear(nowMs = Date.now()) {
  return new Date(nowMs + 8 * 3600 * 1000).getUTCFullYear();
}

export function formatResidentNo(memberId) {
  const n = Number(memberId);
  if (!Number.isSafeInteger(n) || n <= 0) return '';
  return `NN-${String(n).padStart(6, '0')}`;
}

export function safeWishText(raw, maxLen) {
  return String(raw == null ? '' : raw)
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export function isAllowedHuyaAvatarUrl(rawUrl) {
  const str = String(rawUrl || '').trim();
  if (!str || str.length > 512) return false;
  let parsed;
  try {
    parsed = new URL(str);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
  if (parsed.username || parsed.password) return false;
  const host = parsed.hostname.toLowerCase();
  return ALLOWED_AVATAR_HOSTS.some((re) => re.test(host));
}

export function normalizeWishYear(rawYear, nowMs = Date.now()) {
  const cur = getBeijingYear(nowMs);
  if (rawYear == null || rawYear === '') return cur;
  const y = Number.parseInt(String(rawYear), 10);
  if (!Number.isFinite(y) || y < WISH_MIN_YEAR || y > Math.max(cur + 1, WISH_MAX_YEAR)) {
    return null;
  }
  return y;
}

export function normalizeTreeNo(rawTree) {
  if (rawTree == null || rawTree === '') return 1;
  const t = Number.parseInt(String(rawTree), 10);
  if (!Number.isFinite(t) || t < 1 || t > 1000) return null;
  return t;
}

export function treeNoFromSlot(slotIndex) {
  const s = Math.max(0, Number(slotIndex) || 0);
  return Math.floor(s / WISH_TREE_CAPACITY) + 1;
}

export function localSlotFromSlot(slotIndex) {
  const s = Math.max(0, Number(slotIndex) || 0);
  return s % WISH_TREE_CAPACITY;
}

export function normalizeWishCode(rawCode) {
  const clean = String(rawCode || '').trim().toUpperCase().replace(/^QY-?/, '');
  const mFull = clean.match(/^(\d{4})-(\d{1,8})$/);
  if (mFull) {
    const num = Number.parseInt(mFull[2], 10);
    if (!Number.isFinite(num) || num <= 0) return null;
    return { year: Number(mFull[1]), serial: formatWishSerial(Number(mFull[1]), num) };
  }
  if (!/^\d{1,8}$/.test(clean)) return null;
  const num = Number.parseInt(clean, 10);
  if (!Number.isFinite(num) || num <= 0) return null;
  return { year: null, serial: formatWishSerial(0, num) };
}

export function normalizeWishSubmission(body, { member = null, nowMs = Date.now() } = {}) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, error: '请求体必须是 JSON 对象' };
  }
  const curYear = getBeijingYear(nowMs);
  const year = body.year == null ? curYear : Number.parseInt(String(body.year), 10);
  if (year !== curYear) {
    return { ok: false, error: `仅支持在 ${curYear} 年挂下或修改心愿` };
  }

  const titleIdx = Number.parseInt(String(body.title_idx ?? body.k ?? 0), 10);
  if (!Number.isInteger(titleIdx) || titleIdx < 0 || titleIdx >= WISH_TITLES.length) {
    return { ok: false, error: '无效的祝愿标题' };
  }

  const iconIdx = Number.parseInt(String(body.icon_idx ?? body.icon ?? 0), 10);
  if (!Number.isInteger(iconIdx) || iconIdx < 0 || iconIdx >= WISH_ICON_COUNT) {
    return { ok: false, error: '无效的纸片图案' };
  }

  const isBound = Boolean(member && member.id && member.huya_uid);
  const hasHuyaAvatar = Boolean(isBound && isAllowedHuyaAvatarUrl(member.huya_avatar));
  const rawMode = String(body.avatar_mode || (hasHuyaAvatar ? 'huya' : 'preset')).trim().toLowerCase();
  if (rawMode !== 'preset' && rawMode !== 'huya') {
    return { ok: false, error: '无效的头像模式' };
  }
  const avatarMode = rawMode === 'huya' && hasHuyaAvatar ? 'huya' : 'preset';

  let nick;
  if (isBound) {
    const boundNick = safeWishText(member.huya_nick || '', 12);
    const fallbackDisplay = member.display_name && member.display_name !== member.username
      ? safeWishText(member.display_name, 12)
      : '';
    nick = boundNick || fallbackDisplay || '虎牙认证水友';
  } else if (member && member.id) {
    const custom = safeWishText(body.nick, 12);
    const fallbackDisplay = member.display_name && member.display_name !== member.username
      ? safeWishText(member.display_name, 12)
      : '';
    nick = custom || fallbackDisplay || '牛牛居民';
  } else {
    nick = safeWishText(body.nick, 12) || '匿名水友';
  }

  const rawMsg = safeWishText(body.message ?? body.msg, 60);
  const message = rawMsg || WISH_TITLES[titleIdx];

  return {
    ok: true,
    value: {
      year,
      title_idx: titleIdx,
      icon_idx: iconIdx,
      avatar_mode: avatarMode,
      nick,
      message,
      member_id: member && member.id ? Number(member.id) : null,
      member_verified: isBound ? 1 : 0,
    },
  };
}

export function formatWishSerial(_year, seq) {
  const n = Math.max(1, Number(seq) || 1);
  return String(n).padStart(4, '0');
}

export function projectOfficialWishes(year, starBySlug = null) {
  return OFFICIAL_HOST_WISHES.map((seed) => {
    const star = starBySlug && starBySlug.get ? starBySlug.get(seed.home_star_slug) : null;
    return {
      id: seed.id,
      year,
      serial: seed.serial,
      code: `QY-${year}-${seed.serial}`,
      slot_index: seed.slot_index,
      tree_no: 1,
      local_slot: seed.slot_index,
      title_idx: seed.title_idx,
      title: WISH_TITLES[seed.title_idx],
      icon_idx: seed.icon_idx,
      avatar_mode: 'preset',
      avatar_url: '',
      nick: seed.nick,
      message: seed.message,
      tier: 'official',
      member_verified: 1,
      resident_no: '',
      home_star: star ? { slug: star.slug, name: star.name, accent_color: star.accent_color || '' } : null,
      is_official: true,
      created_at: 0,
      updated_at: 0,
    };
  });
}

export function projectPublicWish(row, { memberMap = new Map(), hiddenUids = new Set(), starBySlug = null } = {}) {
  const id = Number(row.id);
  const year = Number(row.year);
  const slotIndex = Math.max(0, Number(row.slot_index) || 0);
  const titleIdx = Math.max(0, Math.min(WISH_TITLES.length - 1, Number(row.title_idx) || 0));
  const iconIdx = Math.max(0, Math.min(WISH_ICON_COUNT - 1, Number(row.icon_idx) || 0));
  const memberId = row.member_id ? Number(row.member_id) : null;
  const liveMember = memberId ? memberMap.get(memberId) || null : null;

  const isActiveMember = Boolean(liveMember && Number(liveMember.disabled || 0) !== 1);
  const liveHuyaUid = isActiveMember && liveMember.huya_uid ? String(liveMember.huya_uid) : '';
  const isHidden = Boolean(liveHuyaUid && hiddenUids.has(liveHuyaUid));
  const isVerifiedNow = Boolean(
    Number(row.member_verified) === 1 && isActiveMember && liveHuyaUid && !isHidden
  );

  let tier = 'guest';
  if (isVerifiedNow) tier = 'huya';
  else if (isActiveMember && memberId) tier = 'member';

  const canUseHuyaAvatar = Boolean(
    tier === 'huya' &&
    String(row.avatar_mode || 'preset') === 'huya' &&
    isAllowedHuyaAvatarUrl(liveMember && liveMember.huya_avatar)
  );
  const avatarMode = canUseHuyaAvatar ? 'huya' : 'preset';
  const avatarVersion = Number(row.updated_at || row.created_at || 0);
  const avatarUrl = canUseHuyaAvatar ? `/api/wish-tree/avatar/${id}?v=${avatarVersion}` : '';

  let nick = safeWishText(row.nick, 12) || '匿名水友';
  if (isHidden) {
    nick = '匿名水友';
  } else if (tier === 'huya') {
    const liveNick = safeWishText(liveMember.huya_nick || '', 12);
    if (liveNick) nick = liveNick;
  }

  const homeStarSlug = tier === 'huya' && liveMember.home_star_slug ? String(liveMember.home_star_slug) : '';
  const star = homeStarSlug && starBySlug && starBySlug.get ? starBySlug.get(homeStarSlug) : null;
  const serial = String(row.serial || formatWishSerial(year, id));

  return {
    id,
    year,
    serial,
    code: `QY-${year}-${serial}`,
    slot_index: slotIndex,
    tree_no: treeNoFromSlot(slotIndex),
    local_slot: localSlotFromSlot(slotIndex),
    title_idx: titleIdx,
    title: WISH_TITLES[titleIdx],
    icon_idx: iconIdx,
    avatar_mode: avatarMode,
    avatar_url: avatarUrl,
    nick,
    message: safeWishText(row.message, 60) || WISH_TITLES[titleIdx],
    tier,
    member_verified: tier === 'huya' ? 1 : 0,
    resident_no: tier === 'huya' || tier === 'member' ? formatResidentNo(memberId) : '',
    home_star: star ? { slug: star.slug, name: star.name, accent_color: star.accent_color || '' } : null,
    is_official: false,
    created_at: Number(row.created_at) || 0,
    updated_at: Number(row.updated_at) || 0,
  };
}

export async function resizeAvatarToWebp(buf, fallbackCt = 'image/jpeg') {
  try {
    const out = await sharp(buf, { failOnError: false })
      .resize(128, 128, { fit: 'cover', withoutEnlargement: true })
      .webp({ quality: 82, effort: 4 })
      .toBuffer();
    if (out && out.length > 0) return { buf: out, ct: 'image/webp' };
  } catch {}
  return { buf, ct: fallbackCt };
}

export function createWishTreeService({
  db,
  starBySlug = null,
  fetchImpl = globalThis.fetch,
  resizeImpl = resizeAvatarToWebp,
  ttlMs = 15000,
} = {}) {
  const treeCache = new Map();   // `${year}:${treeNo}` -> { data, expiresAt, epoch }
  const inFlight = new Map();    // `${year}:${treeNo}` -> { epoch, promise }
  const avatarCache = new Map(); // id -> { buf, ct, expiresAt }
  const MAX_TREE_CACHE = 64;
  const MAX_AVATAR_CACHE = 256;
  const AVATAR_TTL_MS = 10 * 60 * 1000;
  const MAX_AVATAR_CONCURRENCY = 6;
  let activeAvatarFetches = 0;
  let cacheEpoch = 1;

  function invalidate() {
    cacheEpoch += 1;
    treeCache.clear();
    inFlight.clear();
    avatarCache.clear();
  }

  async function loadMemberContext(rows) {
    const ids = [...new Set(rows.map((r) => Number(r.member_id)).filter((n) => n > 0))];
    const [memberRows, hiddenRows] = await Promise.all([
      ids.length
        ? db.qAll(
            `SELECT id, username, display_name, huya_uid, huya_nick, huya_avatar, home_star_slug, disabled
             FROM member_users WHERE id IN (${ids.map(() => '?').join(',')})`,
            ...ids
          )
        : Promise.resolve([]),
      db.qAll('SELECT uid FROM hidden_uids'),
    ]);
    const memberMap = new Map((memberRows || []).map((m) => [Number(m.id), m]));
    const hiddenUids = new Set((hiddenRows || []).map((r) => String(r.uid || '')).filter(Boolean));
    return { memberMap, hiddenUids };
  }

  async function getTreeSnapshot(year, requestedTree = 1, nowMs = Date.now()) {
    const reqTree = Math.max(1, Number(requestedTree) || 1);
    const cacheKey = `${year}:${reqTree}`;
    const hit = treeCache.get(cacheKey);
    if (hit && hit.expiresAt > nowMs && hit.epoch === cacheEpoch) {
      return hit.data;
    }
    const existing = inFlight.get(cacheKey);
    if (existing && existing.epoch === cacheEpoch) {
      return existing.promise;
    }
    const myEpoch = cacheEpoch;
    const promise = (async () => {
      const [metaRow, yearRows] = await Promise.all([
        db.qGet(
          `SELECT COUNT(*)::int AS cnt, COALESCE(MAX(slot_index), 8)::int AS max_slot
           FROM wish_tree_entries
           WHERE year = ? AND status = 'approved'`,
          year
        ),
        db.qAll(
          `SELECT DISTINCT year FROM wish_tree_entries WHERE status = 'approved' ORDER BY year DESC LIMIT 12`
        ),
      ]);
      const yearRealCount = Number(metaRow && metaRow.cnt) || 0;
      const maxSlot = Math.max(OFFICIAL_HOST_WISHES.length - 1, Number(metaRow && metaRow.max_slot) || 8);
      const treeCount = Math.max(1, treeNoFromSlot(maxSlot));
      const treeNo = Math.min(reqTree, treeCount);
      const slotLo = (treeNo - 1) * WISH_TREE_CAPACITY;
      const slotHi = treeNo * WISH_TREE_CAPACITY;

      const rows = await db.qAll(
        `SELECT id, year, serial, slot_index, title_idx, icon_idx, avatar_mode, nick, message,
                member_id, member_verified, created_at, updated_at
         FROM wish_tree_entries
         WHERE year = ? AND status = 'approved' AND slot_index >= ? AND slot_index < ?
         ORDER BY slot_index ASC, id ASC
         LIMIT ?`,
        year,
        slotLo,
        slotHi,
        WISH_TREE_CAPACITY
      );
      const safeRows = Array.isArray(rows) ? rows : [];
      const { memberMap, hiddenUids } = await loadMemberContext(safeRows);
      const userWishes = safeRows.map((r) => projectPublicWish(r, { memberMap, hiddenUids, starBySlug }));
      const officialWishes = treeNo === 1 ? projectOfficialWishes(year, starBySlug) : [];
      const curYear = getBeijingYear(nowMs);
      const yearsSet = new Set([curYear, ...(yearRows || []).map((r) => Number(r.year)).filter((y) => y >= WISH_MIN_YEAR)]);
      const years = [...yearsSet].sort((a, b) => b - a);
      const payload = {
        ok: true,
        year,
        current_year: curYear,
        years,
        tree_no: treeNo,
        tree_count: treeCount,
        tree_capacity: WISH_TREE_CAPACITY,
        official_count: OFFICIAL_HOST_WISHES.length,
        year_real_count: yearRealCount,
        year_total_count: OFFICIAL_HOST_WISHES.length + yearRealCount,
        real_count: userWishes.length,
        total_count: officialWishes.length + userWishes.length,
        wishes: [...officialWishes, ...userWishes],
      };
      if (myEpoch === cacheEpoch) {
        if (treeCache.size >= MAX_TREE_CACHE) {
          treeCache.delete(treeCache.keys().next().value);
        }
        treeCache.set(cacheKey, { data: payload, expiresAt: Date.now() + ttlMs, epoch: myEpoch });
      }
      return payload;
    })();
    inFlight.set(cacheKey, { epoch: myEpoch, promise });
    const cleanupInFlight = () => {
      const cur = inFlight.get(cacheKey);
      if (cur && cur.promise === promise) inFlight.delete(cacheKey);
    };
    promise.then(cleanupInFlight, cleanupInFlight);
    return promise;
  }

  // Backward-compatible alias for tree 1
  async function getYearSnapshot(year, nowMs = Date.now()) {
    return getTreeSnapshot(year, 1, nowMs);
  }

  async function lookupWishByCode(year, rawCode) {
    const parsed = normalizeWishCode(rawCode);
    if (!parsed) return null;
    const targetYear = parsed.year || year;
    const official = projectOfficialWishes(targetYear, starBySlug).find((w) => w.serial === parsed.serial);
    if (official) return official;
    const row = await db.qGet(
      `SELECT id, year, serial, slot_index, title_idx, icon_idx, avatar_mode, nick, message,
              member_id, member_verified, status, created_at, updated_at
       FROM wish_tree_entries
       WHERE year = ? AND serial = ?`,
      targetYear,
      parsed.serial
    );
    if (!row || row.status !== 'approved') return null;
    const { memberMap, hiddenUids } = await loadMemberContext([row]);
    return projectPublicWish(row, { memberMap, hiddenUids, starBySlug });
  }

  async function getActorWish(year, actorKey) {
    if (!actorKey) return null;
    const row = await db.qGet(
      `SELECT id, year, serial, slot_index, title_idx, icon_idx, avatar_mode, nick, message,
              member_id, member_verified, status, created_at, updated_at
       FROM wish_tree_entries
       WHERE year = ? AND actor_key = ?`,
      year,
      actorKey
    );
    if (!row || row.status !== 'approved') return null;
    const { memberMap, hiddenUids } = await loadMemberContext([row]);
    return projectPublicWish(row, { memberMap, hiddenUids, starBySlug });
  }

  async function upsertWish({ actorKey, input, ipHash, nowMs = Date.now() }) {
    const { year, title_idx, icon_idx, avatar_mode, nick, message, member_id, member_verified } = input;
    const saved = await db.withTx(async (tx) => {
      const existing = await tx.qGet(
        `SELECT * FROM wish_tree_entries WHERE year = ? AND actor_key = ? FOR UPDATE`,
        year,
        actorKey
      );
      if (existing) {
        if (existing.status === 'rejected') {
          return { rejected: true };
        }
        await tx.qRun(
          `UPDATE wish_tree_entries
           SET title_idx = ?, icon_idx = ?, avatar_mode = ?, nick = ?, message = ?,
               member_id = ?, member_verified = ?, ip_hash = ?, updated_at = ?
           WHERE id = ?`,
          title_idx, icon_idx, avatar_mode, nick, message,
          member_id, member_verified, ipHash, nowMs, existing.id
        );
        const updated = await tx.qGet('SELECT * FROM wish_tree_entries WHERE id = ?', existing.id);
        return { created: false, row: updated };
      }

      // Unlimited multi-tree allocation: serialize slot & serial cleanly per year.
      await tx.qRun("SELECT pg_advisory_xact_lock(hashtext('nncm:wish-tree:year'), ?)", year);
      const stats = await tx.qGet(
        `SELECT COUNT(*)::int AS cnt, COALESCE(MAX(slot_index), 8)::int AS max_slot
         FROM wish_tree_entries WHERE year = ?`,
        year
      );
      const nextSlot = Math.max(OFFICIAL_HOST_WISHES.length, (Number(stats && stats.max_slot) || 8) + 1);
      const serial = formatWishSerial(year, nextSlot + 1);
      const inserted = await tx.qGet(
        `INSERT INTO wish_tree_entries (
           year, actor_key, star_slug, serial, slot_index, title_idx, icon_idx, avatar_mode,
           nick, message, member_id, member_verified, status, ip_hash, created_at, updated_at
         ) VALUES (?, ?, 'cosmos', ?, ?, ?, ?, ?, ?, ?, ?, ?, 'approved', ?, ?, ?)
         RETURNING *`,
        year, actorKey, serial, nextSlot, title_idx, icon_idx, avatar_mode,
        nick, message, member_id, member_verified, ipHash, nowMs, nowMs
      );
      return { created: true, row: inserted };
    });

    if (saved.rejected) return saved;
    invalidate();
    const { memberMap, hiddenUids } = await loadMemberContext([saved.row]);
    return {
      created: saved.created,
      wish: projectPublicWish(saved.row, { memberMap, hiddenUids, starBySlug }),
    };
  }

  async function fetchWishAvatar(wishId) {
    const id = Number(wishId);
    if (!Number.isSafeInteger(id) || id <= 0) return { status: 404 };
    const cached = avatarCache.get(id);
    if (cached && cached.expiresAt > Date.now()) {
      // Touch LRU order
      avatarCache.delete(id);
      avatarCache.set(id, cached);
      return { status: 200, buf: cached.buf, ct: cached.ct };
    }
    const row = await db.qGet(
      `SELECT w.id, w.status, w.avatar_mode, w.member_id, w.member_verified,
              u.huya_uid, u.huya_avatar, u.disabled
       FROM wish_tree_entries w
       JOIN member_users u ON u.id = w.member_id
       WHERE w.id = ?`,
      id
    );
    if (!row || row.status !== 'approved' || row.avatar_mode !== 'huya' || Number(row.member_verified) !== 1) {
      return { status: 404 };
    }
    if (Number(row.disabled || 0) === 1 || !row.huya_uid || !isAllowedHuyaAvatarUrl(row.huya_avatar)) {
      return { status: 404 };
    }
    const hidden = await db.qGet('SELECT 1 AS hit FROM hidden_uids WHERE uid = ?', String(row.huya_uid));
    if (hidden) return { status: 404 };

    if (activeAvatarFetches >= MAX_AVATAR_CONCURRENCY) {
      return { status: 503 };
    }
    activeAvatarFetches += 1;
    try {
      const resp = await fetchImpl(String(row.huya_avatar), {
        method: 'GET',
        redirect: 'error',
        signal: AbortSignal.timeout(4000),
        headers: { 'User-Agent': 'niuniu-cosmos/1.0' },
      });
      if (!resp || !resp.ok) return { status: 502 };
      const ct = String(resp.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
      if (!/^image\/(jpeg|jpg|png|webp|gif)$/.test(ct)) return { status: 415 };
      const rawBuf = Buffer.from(await resp.arrayBuffer());
      if (!rawBuf.length || rawBuf.length > 512 * 1024) return { status: 413 };
      const thumb = await resizeImpl(rawBuf, ct);
      if (avatarCache.size >= MAX_AVATAR_CACHE) {
        avatarCache.delete(avatarCache.keys().next().value);
      }
      avatarCache.set(id, { buf: thumb.buf, ct: thumb.ct, expiresAt: Date.now() + AVATAR_TTL_MS });
      return { status: 200, buf: thumb.buf, ct: thumb.ct };
    } catch {
      return { status: 502 };
    } finally {
      activeAvatarFetches -= 1;
    }
  }

  return {
    invalidate,
    getTreeSnapshot,
    getYearSnapshot,
    lookupWishByCode,
    getActorWish,
    upsertWish,
    fetchWishAvatar,
  };
}
