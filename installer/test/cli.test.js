// 실행: node --test installer/test/*.test.js
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const CAT = require('../catalog.js');
const { generate } = require('../generator.js');
const { recommend } = require('../cli.js');
const CLI = path.join(__dirname, '..', 'cli.js');

function fixture(files) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'fx-'));
  for (const [f, body] of Object.entries(files)) { fs.mkdirSync(path.dirname(path.join(d, f)), { recursive: true }); fs.writeFileSync(path.join(d, f), body); }
  return d;
}
const ids = (r) => r.items.map((x) => x.id);

test('웹 TS + Supabase 프로젝트', () => {
  const d = fixture({
    'package.json': JSON.stringify({ dependencies: { next: '15', react: '19', '@supabase/supabase-js': '2' }, devDependencies: { typescript: '5' } }),
    'tsconfig.json': '{}', 'app/page.tsx': '', 'app/layout.tsx': '', 'app/x.tsx': '', 'README.md': '# 쇼핑몰',
  });
  const r = recommend(d);
  for (const id of ['superpowers', 'playwright-mcp', 'unslop', 'security-audit', 'supabase-mcp']) assert.ok(ids(r).includes(id), id);
  for (const id of ['mattpocock-skills', 'ponytail']) { assert.ok(!ids(r).includes(id), id); assert.ok(r.more.some((x) => x.id === id && x.why.length), `${id} 는 있으면 좋은 것으로`); }
  assert.ok(r.profiles.includes('dev'));
  assert.ok(!ids(r).includes('ecc'), '훅 많은 올인원은 근거 없이 넣지 않음');
  assert.ok(r.items.every((x) => x.why.length > 0), '모든 추천에 근거');
});

test('블렌더 폴더 + 목표 문장', () => {
  const d = fixture({ 'scene.blend': 'x', 'notes.txt': '' });
  const r = recommend(d, '인스타 릴스용 3D 영상 만들기');
  assert.ok(ids(r).includes('blender-mcp'));
  assert.ok(ids(r).includes('instagram'));
  assert.ok(r.profiles.includes('creative') && r.profiles.includes('marketing'));
  assert.ok(!ids(r).includes('higgsfield'), '유료 항목은 근거 없이 넣지 않음');
});

test('문서에만 나온 말은 추천하지 않음', () => {
  const r = recommend(fixture({ 'README.md': '# 백테스트\n`--cost 5` 거래 비용. 설계 문서는 docs. https://blog.example.com/trend 참고. reverse 옵션.' }));
  assert.deepStrictEqual(ids(r).sort(), CAT.ITEMS.filter((i) => i.tier === 'core').map((i) => i.id).sort());
  assert.deepStrictEqual(r.profiles, []);
  assert.deepStrictEqual(r.modes, []);
  assert.deepStrictEqual(r.needsReason, []);
  assert.deepStrictEqual(r.more, [], '맞는 후보가 없으면 억지로 채우지 않음');
});

test('목표의 작업 영역이 맞아도 그 영역 항목을 통째로 넣지 않음', () => {
  const r = recommend(fixture({}), '블로그 검색 최적화');
  assert.ok(ids(r).includes('claude-seo'));
  for (const id of ['instagram', 'agency-agents', 'last30days']) assert.ok(!ids(r).includes(id), id);
});

test('영어 낱말은 다른 낱말의 일부면 맞지 않음', () => {
  assert.deepStrictEqual(recommend(fixture({}), 'a happy notebook').profiles, []);
  assert.deepStrictEqual(recommend(fixture({}), 'an app for notes').profiles, ['dev']);
});

test('파일이 많아도 훅을 설치하는 항목은 있으면 좋은 것으로만', () => {
  const files = {}; for (let i = 0; i < 300; i++) files[`src/f${i}.py`] = '';
  const r = recommend(fixture(files));
  assert.ok(!ids(r).includes('claude-mem') && r.more.some((x) => x.id === 'claude-mem'));
  assert.ok(!ids(r).includes('security-audit'), '웹에 공개되는 코드가 없으면 보안 감사도 넣지 않음');
});

test('있으면 좋은 것: moreMax 개까지, 추천과 겹치지 않고 설명·배지가 있음', () => {
  const files = { 'package.json': JSON.stringify({ dependencies: { react: '19' }, devDependencies: { typescript: '5' } }) };
  for (let i = 0; i < 300; i++) files[`docs/d${i}.md`] = '';
  const r = recommend(fixture(files));
  assert.strictEqual(r.more.length, CAT.RULES.moreMax);
  assert.ok(r.more.every((x) => !ids(r).includes(x.id) && x.line && Array.isArray(x.flags) && x.why.length));
});

test('빈 폴더라도 목표의 작업 영역에서 있으면 좋은 것을 채움 (주의 배지·리버스 제외)', () => {
  const r = recommend(fixture({}), '영상 만들기');
  assert.ok(ids(r).includes('hyperframes') && r.more.some((x) => x.id === 'remotion'));
  assert.ok(!recommend(fixture({}), '브라우저 게임 만들기').more.some((x) => x.id === 'game-studios'));
  assert.deepStrictEqual(recommend(fixture({}), '리버스').more, []);
  const py = recommend(fixture({ 'a.py': '', 'requirements.txt': 'pandas', 'web/a.html': '', 'web/b.html': '', 'web/c.css': '' }), '웹 화면 고치기');
  assert.ok(!py.more.some((x) => x.id === 'mattpocock-skills'), 'TypeScript 가 아닌 프로젝트에는 TypeScript 용을 채우지 않음');
});

test('파이썬 웹 서버는 보안 감사를 추천', () => {
  assert.ok(ids(recommend(fixture({ 'requirements.txt': 'pandas\nfastapi>=0.1\n' }))).includes('security-audit'));
});

test('화면과 서버는 요구가 다름: 화면 없는 서버에는 화면 항목을 권하지 않고, 요구와 근거를 함께 냄', () => {
  const api = recommend(fixture({ 'requirements.txt': 'fastapi', 'main.py': '' }), 'API 서버 개발');
  assert.ok(ids(api).includes('security-audit'));
  for (const id of ['unslop', 'playwright-mcp', 'ui-ux-pro-max']) assert.ok(![...api.items, ...api.more].some((x) => x.id === id), id);
  const web = recommend(fixture({}), '회사 홈페이지 만들기');
  assert.ok(ids(web).includes('unslop') && ids(web).includes('playwright-mcp') && !ids(web).includes('security-audit'));
  const u = web.items.find((x) => x.id === 'unslop');
  assert.ok(u.need && u.without && /^https:/.test(u.source));
});

test('영역 이름만으로는 일부에게만 필요한 것을 꼭 필요한 것으로 넣지 않음', () => {
  const r = recommend(fixture({}), '마케팅 시작하기');
  for (const id of ['claude-seo', 'instagram']) { assert.ok(!ids(r).includes(id), id); assert.ok(r.more.some((x) => x.id === id), id); }
  assert.ok(!ids(recommend(fixture({}), '시장 조사')).includes('agent-reach'));
});

test('빈 폴더는 공통 필수만', () => {
  const r = recommend(fixture({}));
  assert.deepStrictEqual(ids(r).sort(), CAT.ITEMS.filter((i) => i.tier === 'core').map((i) => i.id).sort());
});

test('install 은 --yes 없이 실행하지 않음', () => {
  const out = execFileSync('node', [CLI, 'install', '--ids', 'superpowers', '--os', 'linux']).toString();
  assert.match(out, /--yes/);
});

test('모르는 id 는 거부', () => {
  assert.throws(() => execFileSync('node', [CLI, 'script', '--ids', 'nope'], { stdio: 'pipe' }));
});

test('에이전트 모드: 묻는 단계와 로그인 단계를 빼고 안내로', () => {
  for (const o of ['linux', 'windows']) {
    const g = generate({ os: o, code: true, scope: 'user', ids: ['higgsfield', 'agent-reach'], agent: true }, CAT);
    assert.doesNotMatch(g.script, /run 'higgsfield auth login'|\{ higgsfield auth login \}|run 'agent-reach setup'|\{ agent-reach setup \}|Read-Host|ask "/);
    assert.ok(g.notes.some((n) => n.includes('higgsfield auth login')));
  }
  const h = generate({ os: 'linux', code: true, scope: 'user', ids: ['higgsfield'] }, CAT);
  assert.match(h.script, /higgsfield auth login/, '사람 모드에선 그대로 실행');
});

test('script 명령 출력이 bash 문법에 맞음', () => {
  const s = execFileSync('node', [CLI, 'script', '--ids', 'superpowers,playwright-mcp,instagram', '--os', 'mac', '--scope', 'project', '--agent']).toString();
  const f = path.join(os.tmpdir(), `cli-${Date.now()}.sh`);
  fs.writeFileSync(f, s);
  execFileSync('bash', ['-n', f]);
});

test('기준: 비용 절약은 모드로, 리버스는 이유가 필요한 영역으로', () => {
  const r = recommend(fixture({}), '토큰 비용 절약하면서 바이너리 리버스 분석');
  assert.deepStrictEqual(r.modes, ['saver']);
  assert.ok(!r.profiles.includes('saver'));
  assert.ok(r.items.some((x) => x.id === 'caveman'));
  assert.ok(r.profiles.includes('reverse'));
  assert.deepStrictEqual(r.needsReason, ['reverse']);
  assert.ok(!('area' in r), '무닌 영역(area)은 결과에 없음');
  assert.match(r.standard, /^agent_toolkit\.rules v1$/);
});

// 에이전트가 읽는 출력: install --json
test('install --json (--yes 없음): 계획만 JSON 으로', () => {
  const out = JSON.parse(execFileSync(process.execPath, [CLI, 'install', '--ids', 'superpowers,playwright-mcp', '--for', 'claude', '--os', 'linux', '--json']).toString());
  assert.strictEqual(out.dryRun, true);
  assert.deepStrictEqual(out.items.map((x) => x.id), ['superpowers', 'playwright-mcp']);
  assert.ok(out.next.length > 0);
  assert.strictEqual(out.catalogVersion, CAT.VERSION);
});

test('install --yes --json: 완료·실패·건너뜀을 JSON 으로, 로그는 stderr', () => {
  const real = (n) => execFileSync('bash', ['-c', `command -v ${n}`]).toString().trim();
  const bin = fs.mkdtempSync(path.join(os.tmpdir(), 'bin-'));
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'home-'));
  for (const n of ['bash', 'mkdir', 'grep', 'head', 'tail', 'sort', 'cat', 'printf', 'tr', 'dirname', 'basename', 'mktemp']) fs.symlinkSync(real(n), path.join(bin, n));
  fs.symlinkSync(process.execPath, path.join(bin, 'node'));
  // claude 가짜: karpathy 설치만 실패, mcp 는 처음 등록
  fs.writeFileSync(path.join(bin, 'claude'), '#!/bin/bash\ncase "$*" in --version) echo "2.1.346 (Claude Code)";; *karpathy*) exit 1;; "mcp get"*) exit 1;; *) exit 0;; esac\n', { mode: 0o755 });
  fs.writeFileSync(path.join(bin, 'npx'), '#!/bin/bash\nexit 0\n', { mode: 0o755 });
  const r = require('node:child_process').spawnSync(process.execPath, [CLI, 'install', '--ids', 'superpowers,karpathy-skills,playwright-mcp', '--for', 'claude,grok', '--os', 'linux', '--yes', '--json'], { env: { PATH: bin, HOME: home }, cwd: home });
  const out = JSON.parse(r.stdout.toString());
  assert.strictEqual(r.status, 1);
  assert.strictEqual(out.exitCode, 1);
  assert.ok(out.done.some((x) => x.startsWith('Superpowers')), JSON.stringify(out));
  assert.ok(out.done.some((x) => x.startsWith('Playwright MCP')));
  assert.ok(out.failed.some((x) => x.startsWith('Karpathy Skills')));
  assert.ok(out.skipped.some((x) => x.why.includes('Grok')), JSON.stringify(out.skipped));
  assert.ok(r.stderr.toString().includes('결과'));
});

test('오피스 문서·영상 편집·홍보 글·라이브러리에 맞는 항목을 추천', () => {
  assert.ok(ids(recommend(fixture({ 'a.xlsx': '' }))).includes('document-skills'));
  assert.ok(ids(recommend(fixture({}), '발표 자료 만들기')).includes('document-skills'));
  assert.ok(!ids(recommend(fixture({}), '슬라이드쇼 영상 만들기')).includes('document-skills'));
  assert.ok(ids(recommend(fixture({}), '찍어 둔 영상 편집')).includes('ffmpeg-skill'));
  assert.ok(ids(recommend(fixture({}), '홍보 글 쓰기')).includes('marketing-skills'));
  const lib = recommend(fixture({ 'package.json': JSON.stringify({ dependencies: { express: '5' } }) }));
  assert.ok(lib.more.some((x) => x.id === 'context7') && !ids(lib).includes('context7'));
});
