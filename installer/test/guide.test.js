const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const C = require('../catalog.js');

const html = fs.readFileSync(path.join(__dirname, '..', 'guide.html'), 'utf8');

test('안내 페이지는 catalog.js 를 읽고 항목을 직접 적지 않는다', () => {
  assert.match(html, /<script src="catalog\.js"><\/script>/);
  for (const it of C.ITEMS) assert.ok(!html.includes(it.what), `${it.id} 설명이 guide.html 에 직접 들어 있음`);
});

test('안내 페이지가 보여 주는 필드가 모든 항목에 있다', () => {
  for (const it of C.ITEMS) {
    for (const k of ['id', 'name', 'cat', 'line', 'what', 'type']) assert.ok(it[k], `${it.id}: ${k} 없음`);
  }
  assert.ok(C.STANDARD && C.STANDARD.tiers && C.STANDARD.tiers.core);
});

test('설치 화면에서 안내 페이지로 가는 링크가 있다', () => {
  const index = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.match(index, /href="guide\.html"/);
  assert.match(html, /href="index\.html"/);
});

test('채팅 앱 커넥터 안내: connector 주소는 https 이고 안내 섹션이 있다', () => {
  assert.match(html, /id="apps"/);
  const conns = C.ITEMS.filter((i) => i.connector);
  assert.ok(conns.length > 0);
  for (const it of conns) assert.match(it.connector, /^https:\/\//, it.id);
  for (const it of C.ITEMS) assert.ok(!('desktop' in it), `${it.id}: desktop 필드는 없어짐 (connector 사용)`);
});

test('세팅 도구 붙이기 명령은 catalog 한 곳에서 오고 README 와 맞다', () => {
  const index = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const readme = fs.readFileSync(path.join(__dirname, '..', '..', 'README.md'), 'utf8');
  for (const page of [index, html]) assert.ok(!/cmd: '(claude|codex|gemini|grok) /.test(page), '화면에 명령을 직접 적지 않음 (meta.json engineGuide)');
  for (const e of C.ENGINES) for (const part of e.attach.split('; ')) assert.ok(readme.includes(part), `README 에 없음: ${part}`);
});

test('분류·에이전트 글을 화면에 직접 적지 않는다 (추가해도 화면 코드는 그대로)', () => {
  const index = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.ok(!/const TYPES = \{\s*plugin:/.test(html), '자원 종류 설명은 meta.json types');
  assert.ok(!/const TNOTE|const SELF/.test(index + html), '에이전트 글은 meta.json engineGuide');
  assert.ok(!/flags\.includes\('(hooks|paid|terms)'\)/.test(index), '주의 문구는 meta.json flagWarns');
  assert.ok(!/bash 전용 항목 \d+개/.test(index), '개수는 목록에서 셈');
  for (const t of new Set(C.ITEMS.map((i) => i.type))) assert.ok(C.TYPES[t] && C.TYPES[t].name, t);
});

test('처음 화면은 두 방법(맡기기·직접 고르기)과 에이전트용 안내를 정적 HTML 로 보여 준다', () => {
  const index = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.match(index, /AGENTS\.md 를 읽고 이 프로젝트에 맞게 세팅해줘/);
  assert.match(index, /class="forai"[^]*AGENTS\.md[^]*items\.json/);
  assert.match(index, /id="step1"/);
  // 안내 페이지의 요청 문장도 주소를 담아 세팅 도구 없이 통함
  assert.match(guide(), /const askFor = \(it\) => `\$\{ADDR\}/);
});

function guide() { return html; }

test('웹 화면은 밝은 화면 하나만 쓴다 (다크 모드 없음)', () => {
  const index = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const css = fs.readFileSync(path.join(__dirname, '..', 'site.css'), 'utf8');
  for (const page of [index, html, css]) assert.ok(!/light-dark\(|prefers-color-scheme|color-scheme:\s*light dark/.test(page));
  assert.match(css, /color-scheme:light/);
});

test('두 화면은 같은 공통 모양(site.css)과 같은 위쪽 메뉴로 서로 오간다', () => {
  const index = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const wf = fs.readFileSync(path.join(__dirname, '..', '..', '.github', 'workflows', 'pages.yml'), 'utf8');
  assert.match(wf, /cp [^\n]*installer\/site\.css/, 'GitHub Pages 에 site.css 도 올림');
  const nav = (page) => (page.match(/<nav class="topnav"[^]*?<\/nav>/) || [''])[0];
  for (const [page, here] of [[index, 'index.html'], [html, 'guide.html']]) {
    assert.match(page, /<link rel="stylesheet" href="site\.css">/);
    // 색·글꼴 값은 site.css 한 곳에만 (페이지마다 다시 적으면 어긋남)
    assert.ok(!/:root\{/.test(page), '색 값은 site.css :root 에만');
    const n = nav(page);
    assert.match(n, /href="index\.html"/); assert.match(n, /href="guide\.html"/);
    assert.match(n, new RegExp(`href="${here.replace('.', '\\.')}" aria-current="page"`));
  }
  // 메뉴 글은 두 화면이 같음 (지금 화면 표시만 다름)
  assert.equal(nav(index).replace(/ aria-current="page"/g, ''), nav(html).replace(/ aria-current="page"/g, ''));
  // 두 화면 사이 링크는 새 탭으로 열지 않음 (뒤로 가기 없이 오가게)
  for (const page of [index, html]) assert.ok(!/href="(index|guide)\.html[^"]*"[^>]*target="_blank"/.test(page));
});

test('관리 방식(주간 점검 순서)이 안내 페이지에 보이고 예약 요일과 맞다', () => {
  const index = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const wf = fs.readFileSync(path.join(__dirname, '..', '..', '.github', 'workflows', 'watch.yml'), 'utf8');
  assert.match(html, /id="upkeep"[^]*class="checks"[^]*class="cycle"/);
  assert.match(index, /href="guide\.html#upkeep"/);
  // 화면은 「매주 일요일」이라 적음: cron 은 UTC 토요일 15시 이후(= 한국 일요일)
  const m = wf.match(/cron: '(\d+) (\d+) \* \* (\d)'/);
  assert.ok(m && ((m[3] === '6' && +m[2] >= 15) || (m[3] === '0' && +m[2] < 15)), 'watch.yml 예약이 한국 시간 일요일이어야 함');
  assert.match(html, /매주 일요일/);
  assert.match(index, /매주 일요일/);
});

test('영역 구조가 분명하다: 설치 1~5단계는 같은 번호 카드, 안내 페이지 큰 영역은 같은 머리말', () => {
  const index = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const nums = [...index.matchAll(/<h3[^>]*><span class="num">(\d)<\/span>/g)].map((m) => m[1]);
  assert.deepEqual(nums, ['1', '2', '3', '4', '5'], '설치 화면 1~5단계는 모두 .panel 안의 번호 제목');
  for (const id of ['list', 'apps', 'upkeep']) assert.match(html, new RegExp(`<section class="sec" id="${id}"[^>]*>\\s*<div class="sec-head">`), `안내 페이지 ${id} 영역 머리말`);
  // 정기 점검 안의 하위 칸(무엇을 보나요·한 주의 흐름·건강 점수)은 같은 카드
  const up = html.slice(html.indexOf('id="upkeep"'), html.indexOf('</section>', html.indexOf('id="upkeep"')));
  assert.equal((up.match(/class="panel"/g) || []).length, 3);
  assert.match(up, /id="health"/);
});

test('안내 페이지는 설치하기와 겹치는 「쓰는 법」을 두지 않고, 설치 화면에는 건강 점수 태그를 두지 않는다', () => {
  const index = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.ok(!/id="how"|id="says"/.test(html));
  assert.ok(!/class="tag h"|guide\.html#health/.test(index), '건강 점수는 안내 페이지에서만');
});
