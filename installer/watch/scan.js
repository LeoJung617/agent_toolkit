#!/usr/bin/env node
/*
 * 주간 점검: 새로 뜨는 에이전트 도구 후보와 지금 목록(catalog/items.json) 항목의 상태를 GitHub 에서 모아
 * 이슈 본문(마크다운)과 다음 주 비교용 스냅샷(JSON)을 만듭니다. 목록은 고치지 않습니다.
 * 이슈 맨 위에 「한눈에」(단계별 개수·탈락 사유), 지난 점검 뒤 결정과 변화(decisions.json, 목록 넣음·뺌, 점수 변화), 판단 기준을 둡니다.
 *
 *   node installer/watch/scan.js --prev snapshot.json --out snapshot.json --issue issue.md --health health.json
 *
 * health.json 은 목록 항목마다의 건강 점수(기준: catalog/meta.json health)로, 안내 페이지(guide.html)가 보여 줍니다 (설치 화면은 마지막 점검 날짜만).
 *
 * GITHUB_TOKEN(또는 GH_TOKEN)이 있으면 씁니다. GitHub Actions(.github/workflows/watch.yml)가 매주 돌립니다.
 * 설정은 installer/watch/sources.json, 설명은 installer/watch/README.md.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DAY = 86400000;
const HISTORY = 9; // 별 수 기록을 몇 주치 남길지
const KEEP_UNSEEN_DAYS = 56; // 이번 주 검색에 안 나온 저장소 기록을 얼마나 남길지
const SUBMIT_LABEL = '후보 제보';

const iso = (d) => new Date(d).toISOString().slice(0, 10);
const daysBetween = (a, b) => Math.floor((new Date(b) - new Date(a)) / DAY);
const lc = (s) => String(s || '').toLowerCase();

// https://github.com/o/r 또는 https://github.com/o/r/tree/main/dir → { full: 'o/r', dir }
function parseRepo(url) {
  const m = /^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+?)(?:\.git)?(?:\/tree\/[^/]+\/(.+?))?\/?$/.exec(String(url || ''));
  if (!m) return null;
  return { full: `${m[1]}/${m[2]}`, dir: m[3] || '' };
}

// README 에서 설치 명령으로 보이는 줄. 이 줄들이 바뀌면 설치 단계를 다시 확인해야 합니다.
const INSTALL = /(\/plugin (marketplace add|install)|npx (-y )?skills add|npx -y |claude mcp add|codex mcp add|gemini (mcp add|extensions install)|grok mcp add|agy (mcp add|plugin install)|uvx |pipx? install |npm (i|install) |git clone |curl [^|]*\| *(ba|z)?sh|irm [^|]*\| *iex|brew install )/i;
function installLines(readme) {
  const lines = String(readme || '').split(/\r?\n/).map((l) => l.trim().replace(/^[$>]\s*/, '')).filter((l) => l.length < 300 && INSTALL.test(l));
  return [...new Set(lines)].sort();
}
// 명령으로 시작하는 줄을 앞으로 (설명 문장 속 명령보다 보기 좋게)
const CMD_START = /^(\/plugin|npx|npm|pnpm|bunx|claude|codex|gemini|grok|agy|curl|irm|git|uvx|uv|pipx?|brew)\b/i;
const commandFirst = (lines) => [...lines.filter((l) => CMD_START.test(l)), ...lines.filter((l) => !CMD_START.test(l))];
const hashLines = (lines) => (lines.length ? crypto.createHash('sha1').update(lines.join('\n')).digest('hex').slice(0, 12) : null);

// README 안의 GitHub 저장소 링크 (awesome 목록 비교용)
function repoLinks(readme, self) {
  const out = new Set();
  const re = /github\.com\/([\w.-]+)\/([\w.-]+)/g;
  let m;
  while ((m = re.exec(String(readme || '')))) {
    const r = m[2].replace(/\.git$/, '').replace(/[.]+$/, '');
    if (['sponsors', 'orgs', 'topics', 'features', 'settings', 'apps', 'marketplace'].includes(lc(m[1]))) continue;
    const full = lc(`${m[1]}/${r}`);
    if (full !== lc(self)) out.add(full);
  }
  return [...out].sort();
}

// 별 기록에서 28일 기준 증가량. 기록이 짧으면 있는 기간으로 환산, 새 저장소는 만든 날부터.
function growth28(history, stars, created, now) {
  const past = (history || []).filter(([d]) => daysBetween(d, now) >= 7);
  const at28 = past.filter(([d]) => daysBetween(d, now) >= 27).pop();
  if (at28) return stars - at28[1];
  if (created && daysBetween(created, now) <= 28) return stars;
  if (past.length) {
    const [d, n] = past[0];
    return Math.round(((stars - n) * 28) / daysBetween(d, now));
  }
  return null;
}

const pushStars = (hist, date, n) => [...(hist || []).filter(([d]) => d !== date), [date, n]].slice(-HISTORY);

// 마지막 k+1 개 기록이 계속 줄었는지
function droppingWeeks(hist, k) {
  const h = (hist || []).slice(-(k + 1));
  if (h.length < k + 1) return false;
  return h.every((x, i) => i === 0 || x[1] < h[i - 1][1]);
}

/*
 * 건강 점수: catalog/meta.json health.checks 의 기준마다 통과(1점)·미통과(0점). 웹 화면이 기준 글과 함께 보여 줍니다.
 * r = GitHub 저장소 정보(없으면 null = 404), issues = 최근 이슈 목록(PR 포함일 수 있음).
 * issues 가 'off' 면 이슈 기능이 꺼진 저장소, null 이면 조회 실패: 둘 다 이슈 대응은 미통과로 셉니다.
 */
function scoreRepo(r, issues, checks, now) {
  const cfg = Object.fromEntries(checks.map((c) => [c.id, c]));
  const facts = {};
  const pass = {};
  if (!r) {
    for (const c of checks) pass[c.id] = false;
    facts.missing = true;
    return { score: 0, of: checks.length, pass, facts };
  }
  facts.archived = !!r.archived;
  facts.pushedDays = daysBetween(r.pushed_at, now);
  facts.stars = r.stargazers_count;
  facts.license = (r.license && r.license.spdx_id) || null;
  const since = now - ((cfg.issues && cfg.issues.days) || 90) * DAY;
  if (issues === 'off') facts.issuesOff = true;
  else if (!Array.isArray(issues)) facts.issuesUnknown = true;
  const fresh = (Array.isArray(issues) ? issues : []).filter((i) => i && !i.pull_request && i.created_at && new Date(i.created_at) >= since);
  facts.issuesNew = fresh.length;
  facts.issuesAnswered = fresh.filter((i) => i.state === 'closed' || i.comments > 0).length;
  const test = {
    alive: () => !r.archived,
    recent: () => facts.pushedDays <= cfg.recent.days,
    stars: () => facts.stars >= cfg.stars.min,
    issues: () => Array.isArray(issues) && (facts.issuesNew === 0 || facts.issuesAnswered / facts.issuesNew >= cfg.issues.ratio),
    license: () => !!facts.license,
  };
  for (const c of checks) pass[c.id] = test[c.id] ? !!test[c.id]() : false;
  return { score: Object.values(pass).filter(Boolean).length, of: checks.length, pass, facts };
}

/*
 * api(path, { raw }) → { status, body } (raw 면 body 는 문자열, 아니면 JSON). 테스트에서는 가짜를 넣습니다.
 * 돌려주는 값: { snapshot, report } — report 는 renderIssue 가 마크다운으로 바꿉니다.
 */
/*
 * 묶음(작업 영역, rules.yaml profiles) 점검. 후보마다 어느 묶음에 맞는지(c.groups)도 채웁니다.
 * - 묶음마다 항목 수, 너무 적거나 많은 묶음
 * - 정리 후보가 된 항목이 걸려 있는 묶음과 추천 규칙
 * - 어느 묶음에도 안 맞는 후보가 같은 주제(토픽)로 newGroupMin 개 이상 모이면 새 묶음 후보
 */
function checkGroups({ sources, items, rules, candidates, health }) {
  const cfg = sources.groups;
  const profiles = rules.profiles || [];
  const name = (id) => (profiles.find((p) => p.id === id) || {}).name || id;
  const kw = ((rules.recommend || {}).keywords || []).filter((k) => k.profile);
  const sizes = profiles.map((p) => {
    const n = items.filter((it) => (it.profiles || []).includes(p.id)).length;
    return { id: p.id, name: p.name, n, must: (p.items || []).length, more: (p.more || []).length, note: n < cfg.minItems ? '얇음' : n > cfg.maxItems ? '너무 많음' : '' };
  });

  // 정리 후보 항목이 쓰이는 곳
  const byName = new Map(items.map((it) => [it.name, it]));
  const sig = (rules.recommend || {}).signals || [];
  const kwAll = (rules.recommend || {}).keywords || [];
  const affected = [];
  for (const h of health) {
    for (const nm of h.names.split(', ')) {
      const it = byName.get(nm);
      if (!it) continue;
      const where = [
        ...(it.profiles || []).map((p) => `묶음 ${name(p)}`),
        ...[...profiles, ...(rules.modes || [])].flatMap((p) => [
          ...((p.items || []).includes(it.id) ? [`${p.name} 꼭 필요한 것`] : []),
          ...((p.more || []).includes(it.id) ? [`${p.name} 있으면 좋은 것`] : []),
        ]),
        ...sig.filter((s) => [...(s.items || []), ...(s.more || [])].includes(it.id)).map((s) => `파일 신호 「${s.why}」`),
        ...kwAll.filter((k) => (k.items || []).includes(it.id)).map((k) => `목표 키워드 ${k.profile ? name(k.profile) : k.mode || ''}`),
      ];
      if (where.length) affected.push({ name: nm, where: [...new Set(where)] });
    }
  }

  // 후보 → 묶음 (rules.yaml 의 목표 키워드를 설명·토픽·이름에 대 봄)
  const generic = new Set(cfg.genericTopics);
  const loose = [];
  for (const c of candidates) {
    const text = `${c.full} ${c.desc} ${c.topics.join(' ')}`;
    c.groups = [...new Set(kw.filter((k) => new RegExp(k.pattern, 'i').test(text)).map((k) => k.profile))];
    if (!c.groups.length) loose.push(c);
  }
  const topicMap = new Map();
  for (const c of loose) for (const t of c.topics) if (!generic.has(t)) topicMap.set(t, [...(topicMap.get(t) || []), c.full]);
  const newGroups = [...topicMap].filter(([, l]) => l.length >= cfg.newGroupMin).sort((a, b) => b[1].length - a[1].length)
    .slice(0, 8).map(([topic, repos]) => ({ topic, repos }));
  // 빈자리: 공통 요구인데 목록에 맞는 도구가 없는 것 (rules.yaml requirements 의 items: [])
  const gaps = (rules.requirements || []).filter((q) => !q.items.length).map((q) => ({ area: name(q.area), need: q.need }));
  return { sizes, affected, gaps, loose: loose.map((c) => c.full), newGroups, names: Object.fromEntries(profiles.map((p) => [p.id, p.name])) };
}

async function scan({ sources, items, rules = {}, healthChecks = [], decisions = [], prev, now = new Date(), api, repoSlug }) {
  const today = iso(now);
  const g = sources.gate;
  const errors = [];
  const old = prev && prev.repos ? prev : { repos: {}, items: {}, official: null, awesome: {} };
  const repos = {};
  const call = async (p, opts) => {
    try { return await api(p, opts); } catch (e) { errors.push(`${p}: ${e.message}`); return { status: 0, body: null }; }
  };

  // 지금 목록의 저장소
  const catalog = new Map(); // full(lc) → [{ item, dir }]
  const nonGithub = [];
  for (const it of items) {
    const r = parseRepo(it.repo);
    if (!r) { nonGithub.push(it.name); continue; }
    const k = lc(r.full);
    if (!catalog.has(k)) catalog.set(k, []);
    catalog.get(k).push({ item: it, dir: r.dir, full: r.full });
  }
  const excluded = (name) => sources.excludeName.some((p) => new RegExp(p, 'i').test(name));

  // 1. 후보 모으기: 검색
  const fill = (q) => q.replace('{pushed}', iso(now - g.maxDaysSincePush * DAY)).replace('{created}', iso(now - g.createdWithinDays * DAY));
  const seen = new Map();
  let searchOk = 0;
  // 탈락 사유별 개수 (이슈 「한눈에」). 저장소 하나는 처음 걸린 사유 하나로 셈
  const drop = { inList: new Set(), archivedFork: new Set(), excluded: new Set(), rejected: new Set(), weak: 0, stale: 0, noLicense: 0, noInstall: 0, notChecked: 0 };
  const rejected = new Map(decisions.filter((d) => d.kind === 'candidate' && d.verdict === '탈락').map((d) => [lc(d.target), d]));
  const why = {}; // 저장소 → 이번 주 떨어진 사유 (지난주 후보가 빠진 이유를 보이려고)
  for (const q of sources.queries) {
    const res = await call(`/search/repositories?q=${encodeURIComponent(fill(q))}&sort=stars&order=desc&per_page=100`);
    if (res.status !== 200 || !res.body) { errors.push(`검색 실패(${res.status}): ${fill(q)}`); continue; }
    searchOk++;
    for (const x of res.body.items || []) {
      const k = lc(x.full_name);
      if (seen.has(k)) continue;
      if (catalog.has(k)) { drop.inList.add(k); continue; }
      if (x.archived || x.fork) { drop.archivedFork.add(k); why[k] = x.archived ? '개발 종료' : '포크'; continue; }
      if (excluded(x.name)) { drop.excluded.add(k); continue; }
      if (rejected.has(k)) { drop.rejected.add(k); continue; }
      seen.set(k, x);
    }
  }

  // 2. 관문 1: 별·증가·최근 커밋·라이선스
  const pass1 = [];
  for (const [k, x] of seen) {
    const was = old.repos[k] || {};
    const hist = pushStars(was.stars, today, x.stargazers_count);
    const grow = growth28(was.stars, x.stargazers_count, x.created_at, now);
    const c = { full: x.full_name, url: x.html_url, stars: x.stargazers_count, grow, age: daysBetween(x.created_at, now), history: (was.stars || []).length, desc: (x.description || '').slice(0, 140),
      pushedDays: daysBetween(x.pushed_at, now), license: x.license && x.license.spdx_id, created: iso(x.created_at), topics: x.topics || [] };
    repos[k] = { stars: hist, weeks: 0, readme: was.readme || null };
    const hot = c.stars >= g.minStars || (grow != null && grow >= g.minGrowth28d);
    // 라이선스는 있기만 하면 됨 (NOASSERTION = 파일은 있으나 GitHub 이 종류를 못 알아봄)
    if (!hot) { drop.weak++; why[k] = `별 ${c.stars}·증가 부족`; } else if (c.pushedDays > g.maxDaysSincePush) { drop.stale++; why[k] = `커밋 ${c.pushedDays}일 전`; } else if (!c.license) { drop.noLicense++; why[k] = '라이선스 없음'; } else pass1.push(c);
  }
  // 지난주 후보(weeks > 0)를 먼저 확인합니다. 증가량 순서만 보면 순위가 바뀔 때 2주 연속 기록이 끊깁니다.
  const wasCand = (c) => ((old.repos[lc(c.full)] || {}).weeks || 0) > 0;
  pass1.sort((a, b) => wasCand(b) - wasCand(a) || (b.grow || 0) - (a.grow || 0) || b.stars - a.stars);

  // 3. 관문 1-b: README 에 설치 명령이 있는지 (상위 maxReadmeChecks 개만)
  const candidates = [];
  drop.notChecked = Math.max(0, pass1.length - g.maxReadmeChecks);
  for (const c of pass1.slice(g.maxReadmeChecks)) why[lc(c.full)] = 'README 확인 순위 밖';
  for (const c of pass1.slice(0, g.maxReadmeChecks)) {
    const res = await call(`/repos/${c.full}/readme`, { raw: true });
    const lines = res.status === 200 ? installLines(res.body) : [];
    const k = lc(c.full);
    repos[k].readme = hashLines(lines);
    if (!lines.length) { drop.noInstall++; why[k] = 'README 에 설치 명령 없음'; continue; }
    const weeks = ((old.repos[k] && old.repos[k].weeks) || 0) + 1;
    repos[k].weeks = weeks;
    candidates.push({ ...c, weeks, install: commandFirst(lines).slice(0, 3) });
  }

  // 검색에 안 나온 저장소 기록은 잠시 남김 (한 주 빠졌다고 기록을 잃지 않게)
  for (const [k, v] of Object.entries(old.repos)) {
    if (repos[k] || catalog.has(k)) continue;
    const last = (v.stars || []).slice(-1)[0];
    if (last && daysBetween(last[0], now) <= KEEP_UNSEEN_DAYS) repos[k] = { ...v, weeks: 0 };
  }

  // 4. 공식 마켓플레이스
  let official = null;
  const offRes = await call(`/repos/${sources.official}/contents/.claude-plugin/marketplace.json`, { raw: true });
  if (offRes.status === 200) {
    try { official = (JSON.parse(offRes.body).plugins || []).map((p) => p.name).sort(); } catch (e) { errors.push(`공식 마켓 목록을 읽지 못함: ${e.message}`); }
  } else errors.push(`공식 마켓 목록을 받지 못함(${offRes.status})`);
  const officialDiff = official && old.official
    ? { added: official.filter((n) => !old.official.includes(n)), removed: old.official.filter((n) => !official.includes(n)) }
    : null;

  // 5. 지금 목록 항목 건강 점검
  const health = [];
  const readmeChanged = [];
  const itemSnap = {};
  const scores = {};
  const issueDays = ((healthChecks.find((c) => c.id === 'issues') || {}).days) || 90;
  for (const [k, list] of catalog) {
    const res = await call(`/repos/${list[0].full}`);
    if (healthChecks.length && (res.status === 200 || res.status === 404)) {
      let issues = null;
      if (res.status === 200 && res.body.has_issues === false) issues = 'off';
      else if (res.status === 200) {
        const ir = await call(`/repos/${list[0].full}/issues?state=all&since=${iso(now - issueDays * DAY)}T00:00:00Z&sort=created&direction=desc&per_page=100`);
        if (ir.status === 200 && Array.isArray(ir.body)) issues = ir.body;
        else if (ir.status === 410) issues = 'off';
        else errors.push(`${list[0].full} 이슈 조회 실패(${ir.status})`);
      }
      const sc = scoreRepo(res.status === 200 ? res.body : null, issues, healthChecks, now);
      for (const { item, full } of list) scores[item.id] = { repo: full, ...sc };
    }
    const names = list.map((x) => x.item.name).join(', ');
    const reasons = [];
    if (res.status === 404) reasons.push('저장소가 없음(404)');
    else if (res.status !== 200 || !res.body) { errors.push(`${list[0].full} 조회 실패(${res.status})`); continue; }
    else {
      const r = res.body;
      if (lc(r.full_name) !== k) reasons.push(`저장소가 옮겨짐 → ${r.full_name}`);
      if (r.archived) reasons.push('개발 종료(archived)');
      const idle = daysBetween(r.pushed_at, now);
      const staleOk = list.every((x) => decisions.some((d) => d.kind === 'item' && d.target === x.item.id && (d.skip || []).includes('stale')));
      if (idle > sources.health.staleDays && !staleOk) reasons.push(`${idle}일째 커밋 없음`);
      const hist = pushStars((old.repos[k] || {}).stars, today, r.stargazers_count);
      repos[k] = { stars: hist, weeks: 0, readme: null };
      if (droppingWeeks(hist, sources.health.starDropWeeks)) reasons.push(`별이 ${sources.health.starDropWeeks}주 연속 줄어듦`);
    }
    if (reasons.length) health.push({ names, full: list[0].full, reasons });
    if (res.status !== 200) continue;
    for (const { item, dir, full } of list) {
      const key = dir ? `${lc(full)}/${dir}` : lc(full);
      if (itemSnap[key] !== undefined) continue;
      const rr = await call(`/repos/${full}/readme${dir ? `/${dir}` : ''}`, { raw: true });
      if (rr.status !== 200) { itemSnap[key] = (old.items || {})[key] || null; continue; }
      const lines = installLines(rr.body);
      itemSnap[key] = hashLines(lines);
      const before = (old.items || {})[key];
      if (before && itemSnap[key] !== before) readmeChanged.push({ names: item.name, full, dir, lines: commandFirst(lines).slice(0, 6) });
    }
  }
  // 공식 마켓과 지금 목록의 플러그인 비교
  if (official) {
    for (const it of items) {
      for (const s of it.steps || []) {
        if (s.op !== 'plugin') continue;
        if (s.src === sources.official && !official.includes(s.name)) health.push({ names: it.name, full: sources.official, reasons: [`공식 마켓에 ${s.name} 이(가) 없음`] });
        else if (s.src !== sources.official && official.includes(s.name)) health.push({ names: it.name, full: s.src, reasons: [`공식 마켓에도 ${s.name} 이(가) 있음: 설치 경로를 공식으로 바꿀지 검토`] });
      }
    }
  }

  // 6. awesome 목록에 새로 들어온 링크
  const awesome = {};
  const awesomeNew = [];
  for (const list of sources.awesome) {
    const res = await call(`/repos/${list}/readme`, { raw: true });
    if (res.status !== 200) { errors.push(`${list} README 를 받지 못함(${res.status})`); awesome[list] = (old.awesome || {})[list]; continue; }
    const links = repoLinks(res.body, list);
    awesome[list] = links;
    const before = (old.awesome || {})[list];
    if (!before) continue;
    for (const l of links) if (!before.includes(l) && !catalog.has(l)) awesomeNew.push({ list, full: l, stars: repos[l] ? repos[l].stars.slice(-1)[0][1] : null });
  }

  // 7. 열린 후보 제보 이슈
  let submissions = [];
  if (repoSlug) {
    const res = await call(`/repos/${repoSlug}/issues?state=open&labels=${encodeURIComponent(SUBMIT_LABEL)}&per_page=50`);
    if (res.status === 200 && Array.isArray(res.body)) submissions = res.body.filter((i) => !i.pull_request).map((i) => ({ title: i.title, url: i.html_url }));
  }

  const groups = checkGroups({ sources, items, rules, candidates, health });

  const review = candidates.filter((c) => c.weeks >= g.weeksForReview);
  const fresh = candidates.filter((c) => c.weeks < g.weeksForReview);
  const catalogNow = items.map((it) => ({ id: it.id, name: it.name }));
  const scoreNow = Object.fromEntries(Object.entries(scores).map(([id, s]) => [id, s.score]));
  const snapshot = { version: 1, date: today, repos, items: itemSnap, official: official || old.official || null, awesome, catalog: catalogNow, scores: scoreNow };
  // 지난 점검 뒤 바뀐 것: 목록 넣음·뺌, 결정 기록, 지난주 후보 중 떨어진 것, 건강 점수 변화
  const since = old.date || null;
  const oldCat = old.catalog || null;
  const changes = {
    since,
    added: oldCat ? catalogNow.filter((x) => !oldCat.some((o) => o.id === x.id)).map((x) => x.name) : [],
    removed: oldCat ? oldCat.filter((o) => !catalogNow.some((x) => x.id === o.id)).map((o) => o.name) : [],
    decisions: decisions.filter((d) => !since || d.date >= since), // 지난 이슈를 보고 정한 것 (같은 날 포함)
    droppedOut: Object.entries(old.repos || {}).filter(([k, v]) => v.weeks > 0 && !candidates.some((c) => lc(c.full) === k))
      .map(([k]) => ({ full: k, why: catalog.has(k) ? '목록에 들어감' : rejected.has(k) ? `탈락 결정: ${rejected.get(k).why}` : why[k] || '이번 검색에 안 나옴' })),
    scoreMoves: old.scores ? Object.entries(scoreNow).filter(([id, s]) => old.scores[id] != null && old.scores[id] !== s)
      .map(([id, s]) => ({ name: (items.find((it) => it.id === id) || {}).name || id, from: old.scores[id], to: s })) : [],
  };
  const sc = Object.values(scoreNow);
  // 웹 화면이 읽는 건강 점수 (watch-data 브랜치 health.json → GitHub Pages)
  const healthOut = { version: 1, date: today, checks: healthChecks.map((c) => c.id), items: scores };
  const report = { date: today, broken: searchOk === 0, first: !prev || !prev.repos, review, fresh, officialDiff, health, readmeChanged, awesomeNew, submissions, groups,
    nonGithub, errors, counts: { searched: seen.size, pass1: pass1.length, catalog: items.length, candidates: candidates.length }, gate: g,
    drop: { inList: drop.inList.size, archivedFork: drop.archivedFork.size, excluded: drop.excluded.size, rejected: drop.rejected.size, weak: drop.weak, stale: drop.stale, noLicense: drop.noLicense, noInstall: drop.noInstall, notChecked: drop.notChecked },
    changes, healthChecks, healthCfg: sources.health, scoreStats: sc.length ? { n: sc.length, full: sc.filter((s) => s === healthChecks.length).length, low: sc.filter((s) => s <= healthChecks.length - 2).length } : null };
  return { snapshot, report, health: healthOut };
}

const num = (n) => n.toLocaleString('en-US');
// 지난 기록 없이 만든 날로 센 증가는 "생긴 지 N일" 로 따로 적음
const starTxt = (c) => `★${num(c.stars)}${!c.history && c.age <= 28 ? ` (생긴 지 ${c.age}일)` : c.grow != null ? ` (4주 +${num(c.grow)})` : ''}`;
function candLine(c, names = {}) {
  const grp = (c.groups || []).map((id) => names[id] || id).join('·');
  const tags = c.topics.filter((t) => /claude|codex|gemini|grok|antigravity|mcp|skill|agent/.test(t)).slice(0, 4).join(', ');
  return `- [ ] [${c.full}](${c.url}) ${starTxt(c)} · 커밋 ${c.pushedDays}일 전 · ${c.license}${tags ? ` · ${tags}` : ''} · 묶음: ${grp || '맞는 것 없음'}\n  ${c.desc || '(설명 없음)'}\n  설치 예: \`${c.install[0].replace(/`/g, "'").slice(0, 160)}\``;
}

function renderIssue(r) {
  const max = r.gate.maxListed;
  const out = [];
  const g = r.gate, d = r.drop || {}, ch = r.changes || {};
  out.push(`${r.date} 정기 점검입니다. 새 도구(넣기), 지금 항목(빼기·바꾸기), 설치 안내(고치기), 추천 묶음(조정)을 봤습니다. 목록 ${r.counts.catalog}개는 이 점검으로 바뀌지 않고, 사람이 고른 것만 반영합니다.`);
  if (r.first) out.push('\n> 첫 점검이라 비교할 지난 기록이 없습니다. 별 증가량, 공식 마켓·awesome 목록 변화, 설치 안내 변화는 다음 주부터 나옵니다.');

  out.push('\n## 한눈에');
  const st = r.scoreStats;
  out.push(`| 점검 | 결과 |\n| --- | --- |
| 새 도구 | 검색 ${r.counts.searched} → 관문 통과 ${r.counts.pass1} → 설치 명령 확인 ${r.counts.candidates} → **검토 후보 ${r.review.length}** (${g.weeksForReview}주 연속) · 새로 걸림 ${r.fresh.length} |
| 탈락 | 별·증가 부족 ${d.weak} · 커밋 오래됨 ${d.stale} · 라이선스 없음 ${d.noLicense} · 설치 명령 없음 ${d.noInstall}${d.notChecked ? ` · README 확인 순위 밖 ${d.notChecked}` : ''}${d.rejected ? ` · 지난 결정으로 탈락 ${d.rejected}` : ''} (이미 목록 ${d.inList} · 개발 종료·포크 ${d.archivedFork} · 이름 제외 ${d.excluded}) |
| 지금 항목 | ${st ? `건강 점수 만점 ${st.full}/${st.n} · 2점 이상 깎임 ${st.low} · ` : ''}**정리 후보 ${r.health.length}** |
| 설치 안내 | 바뀐 항목 ${r.readmeChanged.length} |
| 추천 묶음 | 범위 밖 ${r.groups.sizes.filter((s) => s.note).length} · 새 묶음 후보 ${r.groups.newGroups.length} |`);

  out.push(`\n## 지난 점검${ch.since ? `(${ch.since})` : ''} 뒤 결정과 변화`);
  const cl = [];
  if (ch.added && ch.added.length) cl.push(`- 목록에 넣음: ${ch.added.join(', ')}`);
  if (ch.removed && ch.removed.length) cl.push(`- 목록에서 뺌: ${ch.removed.join(', ')}`);
  for (const x of ch.decisions || []) cl.push(`- ${x.date} **${x.name || x.target}** ${x.verdict}: ${x.why}`);
  if (ch.droppedOut && ch.droppedOut.length) cl.push(`- 지난주 후보 중 이번 주 빠짐: ${ch.droppedOut.slice(0, 15).map((x) => `${x.full} (${x.why})`).join(', ')}`);
  if (ch.scoreMoves && ch.scoreMoves.length) cl.push(`- 건강 점수 바뀜: ${ch.scoreMoves.map((x) => `${x.name} ${x.from}→${x.to}`).join(', ')}`);
  out.push(cl.length ? cl.join('\n') : '없음');
  out.push('\n<sub>결정은 `installer/watch/decisions.json` 에 남습니다 (넣음·뺌·바꿈·유지·탈락과 이유). 탈락한 후보는 다음 주부터 후보에 다시 올리지 않습니다.</sub>');

  const hc = r.healthChecks || [], hf = r.healthCfg || {};
  out.push(`\n<details><summary><b>판단 기준</b></summary>

**새 도구 관문** (모두 통과해야 후보): 별 ${g.minStars}개 이상 또는 4주 증가 ${g.minGrowth28d}개 이상 · ${g.maxDaysSincePush}일 안에 커밋 · 라이선스 있음 · README 에 설치 명령. ${g.weeksForReview}주 연속 통과하면 검토 후보. 이미 목록에 있는 것, 개발 종료·포크는 뺍니다.

**정리 후보**: 저장소 없음·옮겨짐·개발 종료 · ${hf.staleDays}일 넘게 커밋 없음 (유지 결정한 항목은 뺌) · 별이 ${hf.starDropWeeks}주 연속 줄어듦 · 공식 마켓에서 빠짐 또는 새로 생김.
${hc.length ? `\n**건강 점수** (${hc.length}점, 하나에 1점): ${hc.map((c) => `${c.label}(${c.rule})`).join(' · ')}.\n` : ''}
**검증** (에이전트, 07:30): README 설치 명령 확인, 가능하면 실제 설치, 되는 에이전트·주의 배지·기존 항목과 겹침. 겹치면 추가가 아니라 교체를 제안합니다. 숫자는 \`installer/watch/sources.json\`.
</details>`);
  out.push('\n**반영하는 법**: 넣거나 뺄 것에 체크하거나 댓글로 적어 두세요. 07:30 에 에이전트가 후보를 검증해 이 이슈에 댓글로 보고하고, 고른 것만 PR 로 반영합니다 (AGENTS.md 「Acting on the weekly check」).');

  out.push(`\n## 검토 후보 (${r.gate.weeksForReview}주 연속)`);
  out.push(r.review.length ? r.review.slice(0, max).map((c) => candLine(c, r.groups.names)).join('\n') : '없음');
  out.push('\n## 새로 걸린 후보 (이번 주 처음)');
  out.push(r.fresh.length ? r.fresh.slice(0, max).map((c) => candLine(c, r.groups.names)).join('\n') : '없음');
  if (r.fresh.length > max) out.push(`\n그 밖에 ${r.fresh.length - max}개`);

  out.push('\n## 지금 목록 정리 후보');
  out.push(r.health.length ? r.health.map((h) => `- [ ] **${h.names}** ([${h.full}](https://github.com/${h.full})): ${h.reasons.join(', ')}`).join('\n') : '없음');
  out.push('\n## 설치 안내가 바뀐 항목');
  out.push(r.readmeChanged.length
    ? r.readmeChanged.map((x) => `- [ ] **${x.names}** ([README](https://github.com/${x.full}${x.dir ? `/tree/HEAD/${x.dir}` : ''})): 지금 설치 줄\n${x.lines.map((l) => `  - \`${l.replace(/`/g, "'").slice(0, 160)}\``).join('\n') || '  - (설치 줄 없음)'}`).join('\n')
    : '없음');

  const gr = r.groups;
  out.push('\n## 추천 묶음 점검');
  out.push(`| 묶음 | 항목 수 | 꼭 필요한 것 | 있으면 좋은 것 | 표시 |\n| --- | --- | --- | --- | --- |\n${gr.sizes.map((s) => `| ${s.name} (\`${s.id}\`) | ${s.n} | ${s.must} | ${s.more} | ${s.note} |`).join('\n')}`);
  if (gr.affected.length) out.push(`\n정리 후보가 걸린 곳:\n${gr.affected.map((a) => `- ${a.name}: ${a.where.join(', ')}`).join('\n')}`);
  if (gr.gaps.length) out.push(`\n빈자리 (공통으로 요구되지만 목록에 맞는 도구가 없음. 맞는 후보가 있으면 먼저 봅니다):\n${gr.gaps.map((g) => `- ${g.area}: ${g.need}`).join('\n')}`);
  out.push(gr.newGroups.length
    ? `\n새 묶음 후보 (어느 묶음에도 안 맞는 후보가 같은 주제로 모임):\n${gr.newGroups.map((x) => `- [ ] \`${x.topic}\` ${x.repos.length}개: ${x.repos.slice(0, 5).join(', ')}`).join('\n')}`
    : '\n새 묶음 후보: 없음');
  if (gr.loose.length) out.push(`\n<sub>어느 묶음에도 안 맞는 후보 ${gr.loose.length}개: ${gr.loose.slice(0, 15).join(', ')}</sub>`);

  out.push('\n## 공식 마켓플레이스 변화');
  if (!r.officialDiff) out.push('비교할 지난 기록 없음');
  else if (!r.officialDiff.added.length && !r.officialDiff.removed.length) out.push('없음');
  else {
    if (r.officialDiff.added.length) out.push(`- 추가: ${r.officialDiff.added.map((n) => `\`${n}\``).join(', ')}`);
    if (r.officialDiff.removed.length) out.push(`- 빠짐: ${r.officialDiff.removed.map((n) => `\`${n}\``).join(', ')}`);
  }
  out.push('\n## awesome 목록에 새로 들어온 저장소');
  out.push(r.awesomeNew.length ? r.awesomeNew.slice(0, max).map((a) => `- [${a.full}](https://github.com/${a.full})${a.stars != null ? ` ★${a.stars}` : ''} (${a.list})`).join('\n') : '없음');
  out.push('\n## 열린 후보 제보');
  out.push(r.submissions.length ? r.submissions.map((s) => `- [${s.title}](${s.url})`).join('\n') : '없음');
  if (r.errors.length) out.push(`\n## 점검 중 실패\n${r.errors.slice(0, 20).map((e) => `- ${e}`).join('\n')}`);
  if (r.nonGithub.length) out.push(`\n<sub>GitHub 저장소가 아니라 건너뛴 항목: ${r.nonGithub.join(', ')}</sub>`);
  return out.join('\n').slice(0, 60000) + '\n';
}

// 실제 GitHub API
function githubApi(token) {
  return async (p, { raw } = {}) => {
    const res = await fetch(`https://api.github.com${p}`, {
      headers: {
        Accept: raw ? 'application/vnd.github.raw' : 'application/vnd.github+json',
        'User-Agent': 'agent-toolkit-watch',
        'X-GitHub-Api-Version': '2022-11-28',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
    const text = await res.text();
    let body = text;
    if (!raw) { try { body = JSON.parse(text); } catch { body = null; } }
    return { status: res.status, body };
  };
}

async function main(argv) {
  const arg = (n) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : null; };
  const out = arg('--out');
  const issue = arg('--issue');
  const healthPath = arg('--health');
  if (!out || !issue) { console.error('사용법: node installer/watch/scan.js [--prev 스냅샷.json] --out 스냅샷.json --issue 본문.md [--health 건강점수.json]'); process.exit(2); }
  const prevPath = arg('--prev');
  const prev = prevPath && fs.existsSync(prevPath) ? JSON.parse(fs.readFileSync(prevPath, 'utf8')) : null;
  const sources = JSON.parse(fs.readFileSync(path.join(__dirname, 'sources.json'), 'utf8'));
  const items = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'catalog', 'items.json'), 'utf8'));
  const rules = require('../yaml-lite.js').parse(fs.readFileSync(path.join(__dirname, '..', 'catalog', 'rules.yaml'), 'utf8'));
  const meta = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'catalog', 'meta.json'), 'utf8'));
  const decisions = JSON.parse(fs.readFileSync(path.join(__dirname, 'decisions.json'), 'utf8')).decisions;
  const { snapshot, report, health } = await scan({ sources, items, rules, healthChecks: (meta.health || {}).checks || [], decisions, prev, api: githubApi(process.env.GITHUB_TOKEN || process.env.GH_TOKEN),
    repoSlug: process.env.GITHUB_REPOSITORY || 'LeoJung617/agent_toolkit' });
  fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(snapshot) + '\n');
  fs.writeFileSync(issue, renderIssue(report));
  if (healthPath) fs.writeFileSync(healthPath, JSON.stringify(health) + '\n');
  if (report.broken) { console.error('검색이 하나도 되지 않았습니다 (토큰·네트워크 확인). 이슈를 올리지 않습니다.'); process.exit(1); }
  console.log(`검토 후보 ${report.review.length}, 새 후보 ${report.fresh.length}, 정리 후보 ${report.health.length}, 설치 안내 바뀜 ${report.readmeChanged.length}, 실패 ${report.errors.length}`);
}

if (require.main === module) main(process.argv.slice(2)).catch((e) => { console.error(e); process.exit(1); });
module.exports = { scan, scoreRepo, renderIssue, checkGroups, parseRepo, installLines, repoLinks, growth28, droppingWeeks };
