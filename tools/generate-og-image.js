#!/usr/bin/env node
/**
 * OG Image Generator for Pebblous Blog
 *
 * Usage:
 *   node tools/generate-og-image.js "제목" "부제목" output.png
 *   node tools/generate-og-image.js "제목" output.png              # 부제목 없이
 *   node tools/generate-og-image.js --category business "제목" output.png
 *   node tools/generate-og-image.js --from-html path/to/post.html  # HTML에서 자동 추출
 *
 * Options:
 *   --category   tech|business|story|art (default: tech)
 *   --from-html  HTML 파일에서 제목/카테고리 자동 추출
 *   --force      이미지가 이미 존재해도 재생성
 *   --light      밝은 배경 테마 사용 (기본: 다크)
 */

// puppeteer 는 그릴 때만 불러온다 — 추출·자르기 함수만 쓰는 시험·도구가 브라우저 없이 이 파일을 require 할 수 있게.
const path = require('path');
const fs = require('fs');

// Category themes — Pebblous 디자인 토큰만 사용 (오렌지 단일 accent·플랫 배경·중립 텍스트).
// ⛔ 파랑·틸·그라데이션 금지(2026-07-01 교정: 옛 tech=#3B82F6 파랑, story=#14B8A6 틸, gradient 제거).
const ACCENT = '#F86825';
const THEMES_DARK = {
    tech:     { gradient: '#171719', accent: ACCENT, badge: 'Tech Insight',     titleColor: '#FFFFFF', subtitleColor: '#A9A9AD', logoTextColor: '#FFFFFF', urlColor: '#808080', decorationOpacity: '20' },
    business: { gradient: '#171719', accent: ACCENT, badge: 'Business Insight', titleColor: '#FFFFFF', subtitleColor: '#A9A9AD', logoTextColor: '#FFFFFF', urlColor: '#808080', decorationOpacity: '20' },
    story:    { gradient: '#171719', accent: ACCENT, badge: 'Data Story',       titleColor: '#FFFFFF', subtitleColor: '#A9A9AD', logoTextColor: '#FFFFFF', urlColor: '#808080', decorationOpacity: '20' },
    art:      { gradient: '#171719', accent: ACCENT, badge: 'Data Art Lab',     titleColor: '#FFFFFF', subtitleColor: '#A9A9AD', logoTextColor: '#FFFFFF', urlColor: '#808080', decorationOpacity: '20' }
};

// 밝은 배경 = 미색 #FBF6F0 (형님 결정 2026-12-28). 기존 발행 이미지는 일괄 재생성하지 않는다 — 새 글·제목 수정 글부터.
const THEMES_LIGHT = {
    tech:     { gradient: '#FBF6F0', accent: ACCENT, badge: 'Tech Insight',     titleColor: '#171719', subtitleColor: '#808080', logoTextColor: '#171719', urlColor: '#808080', decorationOpacity: '15' },
    business: { gradient: '#FBF6F0', accent: ACCENT, badge: 'Business Insight', titleColor: '#171719', subtitleColor: '#808080', logoTextColor: '#171719', urlColor: '#808080', decorationOpacity: '12' },
    story:    { gradient: '#FBF6F0', accent: ACCENT, badge: 'Data Story',       titleColor: '#171719', subtitleColor: '#808080', logoTextColor: '#171719', urlColor: '#808080', decorationOpacity: '15' },
    art:      { gradient: '#FBF6F0', accent: ACCENT, badge: 'Data Art Lab',     titleColor: '#171719', subtitleColor: '#808080', logoTextColor: '#171719', urlColor: '#808080', decorationOpacity: '15' }
};

function getTheme(category, light) {
    const themes = light ? THEMES_LIGHT : THEMES_DARK;
    return { ...(themes[category] || themes.tech), light };
}

function parseArgs(args) {
    let category = 'tech';
    let light = false;
    let title = '';
    let subtitle = '';
    let output = '';

    const filtered = [];
    for (let i = 0; i < args.length; i++) {
        if (args[i] === '--category' && args[i + 1]) {
            category = args[++i];
        } else if (args[i] === '--light') {
            light = true;
        } else if (args[i] === '--strict-breaks') {
            // 줄바꿈 결함이면 종료 코드 3 — generateOGImage 가 process.argv 로 읽는다. 위치 인자로 섞이지 않게 여기서 건너뛴다.
        } else {
            filtered.push(args[i]);
        }
    }

    if (filtered.length === 2) {
        [title, output] = filtered;
    } else if (filtered.length === 3) {
        [title, subtitle, output] = filtered;
    } else {
        console.error('Usage: generate-og-image.js [--category tech|business|story] [--light] "제목" ["부제목"] output.png');
        process.exit(1);
    }

    return { category, title, subtitle, output, light };
}

// 정품 조약돌 SVG (디자인 시스템 assets/pebble → tools/assets/pebbles) 로드·캐시
let _pebbleShapes = null;
function loadPebbleShapes() {
    if (_pebbleShapes) return _pebbleShapes;
    const dir = path.join(__dirname, 'assets', 'pebbles');
    const out = [];
    for (const n of [1, 2, 3, 5]) { // 둥글고 귀여운 조약돌만 (4·6·7 각짐 제외)
        try {
            const svg = fs.readFileSync(path.join(dir, `Pebble-${n}.svg`), 'utf-8');
            const vb = svg.match(/viewBox="([^"]+)"/);
            const d = svg.match(/<path[^>]*\sd="([^"]+)"/);
            if (vb && d) out.push({ viewBox: vb[1], d: d[1] });
        } catch { /* asset 없으면 건너뜀 */ }
    }
    _pebbleShapes = out;
    return out;
}

/**
 * 매끈한 조약돌(블롭) path 생성 — 원 둘레의 점들을 catmull-rom→베지어로 이어 부드러운 곡선.
 * 다각형(공식 SVG)의 각진 면 없이, 크게 써도 매끈한 유기적 형태. viewBox 0 0 200 200.
 */
function smoothBlobPath(seed) {
    const cx = 100, cy = 100, R = 84;
    const n = 6 + seed(3);                 // 6~8 꼭짓점
    const pts = [];
    for (let i = 0; i < n; i++) {
        const ang = (i / n) * Math.PI * 2 + (seed(24) - 12) / 100; // 각도 살짝 흔들기
        const rr = R * (0.80 + seed(34) / 100);                    // 반지름 0.80~1.14 변주
        pts.push([cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr]);
    }
    const P = (i) => pts[((i % n) + n) % n];
    const f = (v) => v.toFixed(1);
    let d = `M${f(P(0)[0])},${f(P(0)[1])}`;
    for (let i = 0; i < n; i++) {
        const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
        const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
        const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
        d += ` C${f(c1x)},${f(c1y)} ${f(c2x)},${f(c2y)} ${f(p2[0])},${f(p2[1])}`;
    }
    return d + 'Z';
}

/**
 * 우하단에 매끈한 조약돌(블롭) 2~3개를 정돈되게 겹침. 반투명 주황 → 겹침이 부드럽게 깊어짐.
 * 제목 해시로 시드 → 글마다 다른 조약돌.
 */
function generatePebbles(title, isLight) {
    let hash = 0;
    for (let i = 0; i < title.length; i++) {
        hash = ((hash << 5) - hash) + title.charCodeAt(i);
        hash |= 0;
    }
    const seed = (n) => {
        hash = (hash * 1103515245 + 12345) & 0x7fffffff;
        return hash % n;
    };

    // 매끈한 블롭 여러 개를 반투명 주황으로 우하단에 부드럽게 겹침 → airy·소프트, 겹침이 자연스레 깊어짐
    const tones = ['#F86825', '#F86825', '#C64900', '#FFA24E']; // 기본 위주 + 딥·라이트
    const blend = isLight ? 'multiply' : 'normal'; // 라이트: 겹치는 곳이 진해짐
    const count = 3;                        // 딱 3개
    const focalRight = -70 - seed(120);     // 오른쪽으로 크게 bleed (본문과 안 겹침)
    const topBase = 120 + seed(70);         // 시작 높이(url 아래) — 위로 올려 오른쪽을 세로로 채움
    const vgap = 135 + seed(50);            // 세로 간격(서로 겹치게)
    const items = [];
    for (let i = 0; i < count; i++) {
        const d = smoothBlobPath(seed);
        const size = 220 + seed(220);              // 220~440px
        const right = focalRight + (-30 + seed(100));
        const top = topBase + i * vgap + (seed(60) - 30);  // 위→아래로 오른쪽을 채우며 겹침
        const rot = seed(360);                     // 자유 회전(매끈 블롭이라 자연스러움)
        const tone = tones[seed(tones.length)];
        const op = (44 + seed(36)) / 100;          // 0.44~0.80 반투명
        items.push(
            `<div style="position:absolute;right:${right}px;top:${top}px;width:${size}px;height:${size}px;transform:rotate(${rot}deg);opacity:${op};mix-blend-mode:${blend};">` +
            `<svg viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><path d="${d}" fill="${tone}"/></svg>` +
            `</div>`
        );
    }
    return items.join('\n        ');
}

// Split words into 2 balanced lines (minimize length difference)
function balancedSplit(words) {
    const full = words.join(' ');
    const target = Math.ceil(full.length / 2);
    let bestSplit = 1;
    let bestDiff = Infinity;

    for (let i = 1; i < words.length; i++) {
        const line1 = words.slice(0, i).join(' ');
        const line2 = words.slice(i).join(' ');
        const diff = Math.abs(line1.length - line2.length);
        if (diff < bestDiff) {
            bestDiff = diff;
            bestSplit = i;
        }
    }

    return words.slice(0, bestSplit).join(' ') + '<br>' + words.slice(bestSplit).join(' ');
}

// Calculate font size to fit title in max 2 lines
// OG image: 1200px wide, 60px padding each side = 1080px content
// At 56px font, ~25 English chars or ~20 Korean chars per line
// 한 글자의 대략적 폭(폰트크기 대비): 한글 1.0em, 영문/숫자 0.60em(TT Firs Neue 볼드),
// 공백 0.30em, 기타 0.55em. 어절(단어) 단위 픽셀 폭.
function titleWordPx(w, F) {
    let u = 0;
    for (const c of w) {
        if (/[\uac00-\ud7af\u3000-\u9fff\u3040-\u30ff]/.test(c)) u += 1.0;
        else if (/[A-Za-z0-9]/.test(c)) u += 0.60;
        else u += 0.55;
    }
    return u * F;
}
const TITLE_AVAIL = 720, TITLE_SPACE = 0.30;
// 글자 크기 F 에서 제목이 몇 줄이 되는가 — calcTitleFontSize 와 같은 greedy 채움(수동 줄바꿈 조각마다 따로).
function titleLinesAt(title, F) {
    let lines = 0;
    for (const seg of String(title || '').replace(/<br\s*\/?>/gi, '\n').split('\n')) {
        const words = seg.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
        let n = 1, cur = 0;
        for (const w of words) {
            const ww = titleWordPx(w, F);
            const add = cur > 0 ? TITLE_SPACE * F + ww : ww;
            if (cur > 0 && cur + add > TITLE_AVAIL) { n++; cur = ww; } else cur += add;
        }
        lines += n;
    }
    return lines;
}

function calcTitleFontSize(title) {
    const wordPx = titleWordPx;

    // 수동 줄바꿈(<br>/\n)으로 나뉜 조각마다 따로 채운다 — 조각은 서로 한 줄을 나눠 쓰지 못한다.
    // 예전엔 수동 줄 수를 하한으로만 쓰고 어절을 한 줄기로 채워, "VLA란?⏎피지컬 AI 모델 진화와 데이터 전략" 을
    // 두 줄로 셈했다(실제 세 줄 → 부제·로고를 덮음, 2026-09-30). 수동 줄바꿈이 없으면 결과가 예전과 같다.
    const segments = title.replace(/\n/g, '<br>').split(/<br\s*\/?>/i)
        .map(seg => seg.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean));

    // 유튜브 커버처럼 큼직하게: 폰트는 크게 고정(76)하고 길이는 "줄 수"로 흡수.
    // 줄 수는 어절을 720px 폭에 greedy 패킹해 실제 줄바꿈(및 text-wrap:balance의 최소 줄 수)과
    // 일치시킨다 — 긴 단어(예: "Colonization")를 무시하던 총량-추정 버그를 없앤다. 넘칠 때만 축소.
    const AVAIL = 720, SPACE = 0.30, LH = 1.3, HBUD = 250, MAXF = 76, MINF = 40;
    for (let F = MAXF; F >= MINF; F -= 2) {
        let lines = 0;
        for (const words of segments) {
            let segLines = 1, cur = 0;
            for (const w of words) {
                const ww = wordPx(w, F);
                const add = cur > 0 ? SPACE * F + ww : ww;
                if (cur > 0 && cur + add > AVAIL) { segLines++; cur = ww; }
                else cur += add;
            }
            lines += segLines;
        }
        if (lines * F * LH <= HBUD) return F;
    }
    return MINF;
}
// ── 사람처럼 끊기 (2026-12-23 형님 지적: "인간이라면 AI 앞에서 줄바꿈을 했을 꺼야") ──────────────
// 폭으로만 채우면 "ISO 25059·25058, AI 품질을 / 시험하는 국제표준" · "…, TS / 25058:2024는" · 셋째 줄에 "Standards"
// 한 낱말처럼 끊긴다. 그리기 전에 뜻 단위로 먼저 끊고(breakAtPhrase·keepCodeNumberTogether), 그린 뒤 실제 줄을 읽어
// 남은 결함을 경고한다(findBreakDefects). 경고는 발행을 막지 않는다 — --strict-breaks 일 때만 종료 코드 3.

// 약칭 뒤 번호는 한 덩어리 — ISO 25059 · TS 25058:2024 · ISO/IEC 25059:2023 의 공백을 비분리로.
function keepCodeNumberTogether(s) {
    return (s || '').replace(/(?<![A-Za-z0-9])([A-Z]{2,}(?:\/[A-Z]{2,})?) (?=\d)/g, '$1\u00A0');
}

// 수동 줄바꿈이 없고 한 줄에 안 들어가는 제목만, 절 경계(쉼표·세미콜론·콜론·물음표·느낌표·말줄임표 뒤, 줄표 앞)에서 끊어 본다.
// 두 조각이 각각 한 줄에 들고 글자 크기가 원래 계산의 70% 이상일 때만 끊는다. 아니면 그대로 둔다(뒤 검사가 경고).
function breakAtPhrase(title) {
    if (!title || /\n|<br/i.test(title)) return title;
    const F0 = calcTitleFontSize(title);
    if (titleLinesAt(title, F0) <= 1) return title;
    let best = null;
    const re = /\s*([,;:?!…—])\s+/g;
    let m;
    while ((m = re.exec(title))) {
        const dash = m[1] === '—';
        const head = (dash ? title.slice(0, m.index) : title.slice(0, m.index + m[0].indexOf(m[1]) + 1)).trim();
        const tail = (dash ? title.slice(m.index) : title.slice(m.index + m[0].length)).trim();
        if (!head || !tail || /<|>/.test(head + tail)) continue;
        // 두 조각이 각각 한 줄에 드는 가장 큰 글자 크기(그린 뒤 맞춤이 수동 줄바꿈 조각을 한 줄로 지킨다)
        let F = 76;
        while (F >= 40 && (titleLinesAt(head, F) !== 1 || titleLinesAt(tail, F) !== 1)) F -= 2;
        if (F < 40) continue;
        if (!best || F > best.F) best = { F, text: head + '\n' + tail };
    }
    return best && best.F >= 0.7 * F0 ? best.text : title;
}

// 그려진 줄(lines)에서 사람이 안 할 끊김을 찾는다. manual=작성자가 줄바꿈을 직접 적은 칸. kind='title'|'subtitle'.
// 규칙: split-unit(약칭/이름 | 번호) · orphan(마지막 줄 영문 한 낱말·한글 2음절 이하) · not-at-phrase(제목만, 절 경계가 있는데
// 어느 줄도 거기서 안 끝남) · too-many-lines(제목 3줄 이상).
function findBreakDefects(lines, { manual = false, kind = 'title' } = {}) {
    const L = (lines || []).map(x => String(x).replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean);
    const out = [];
    if (kind === 'title' && L.length >= 3) out.push({ rule: 'too-many-lines', detail: `${L.length}줄` });
    for (let i = 0; i + 1 < L.length; i++) {
        const lastA = L[i].split(' ').pop(), firstB = L[i + 1].split(' ')[0];
        if (/^[A-Z][A-Za-z\/]*$/.test(lastA) && /^\d/.test(firstB)) out.push({ rule: 'split-unit', detail: `${lastA} / ${firstB}` });
        else if (/[A-Za-z0-9.]-$/.test(lastA)) out.push({ rule: 'split-unit', detail: `${lastA} / ${firstB}` });   // Vending- / Bench 2
    }
    if (L.length >= 2) {
        const last = L[L.length - 1], prevWords = L[L.length - 2].split(' ').length;
        const words = last.split(' ');
        const ko = (last.match(/[가-힣]/g) || []).length;
        const latinOne = words.length === 1 && /^[A-Za-z]/.test(last);
        const koShort = words.length === 1 && ko > 0 && ko <= 2 && !/[A-Za-z0-9]/.test(last);
        if ((latinOne || koShort) && prevWords >= 2) out.push({ rule: 'orphan', detail: last });
    }
    if (kind === 'title' && !manual && L.length >= 2) {
        const inner = L.join(' ').replace(/[?!.]$/, '');
        const hasBoundary = /[,;:?!…]\s|\s—\s/.test(inner);
        const endsAtBoundary = L.slice(0, -1).some(x => /[,;:?!…]$/.test(x)) || L.slice(1).some(x => /^—/.test(x));
        if (hasBoundary && !endsAtBoundary) out.push({ rule: 'not-at-phrase', detail: L.join(' / ') });
    }
    return out;
}
const BREAK_RULE_KO = { 'split-unit': '한 덩어리가 두 줄로 갈림', 'orphan': '마지막 줄에 낱말 하나만 남음',
    'not-at-phrase': '뜻 단위(쉼표·물음표·줄표)에서 안 끊김', 'too-many-lines': '제목이 세 줄 이상' };

// 그린 페이지에서 제목·부제의 실제 줄을 읽는다(글자마다 위치를 재어 같은 높이끼리 묶는다).
const READ_LINES_FN = () => {
    const read = el => {
        if (!el) return [];
        const rows = [], r = document.createRange();
        const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        let n;
        while ((n = w.nextNode())) {
            const t = n.textContent;
            for (let i = 0; i < t.length; i++) {
                r.setStart(n, i); r.setEnd(n, i + 1);
                const rc = r.getClientRects()[0];
                if (!rc || !rc.height) continue;
                let row = rows.find(x => Math.abs(x.mid - (rc.top + rc.height / 2)) < rc.height * 0.5);
                if (!row) { row = { mid: rc.top + rc.height / 2, text: '' }; rows.push(row); }
                row.text += t[i];
            }
        }
        return rows.sort((a, b) => a.mid - b.mid).map(x => x.text);
    };
    return { title: read(document.querySelector('.title')), subtitle: read(document.querySelector('.subtitle')) };
};

// 문장 끝 판정 — '。'·'…' 은 그 자체로 끝, '.'·'!'·'?' 는 뒤가 공백·문자열 끝·닫는 따옴표/괄호일 때만.
function isSentenceEnd(s, i) {
    const c = s[i];
    if (c === '。' || c === '…') return true;
    if (!'.!?'.includes(c)) return false;
    const nx = s[i + 1];
    if (!(nx === undefined || /[\s"'”’)\]」』]/.test(nx))) return false;
    // 줄임말의 점(vs. · e.g. · Dr. …)은 문장 끝이 아니다 — "pass@1 +12.9pp vs." 에서 끊기지 않게.
    if (c === '.' && /(?:^|[^A-Za-z])(?:vs|e\.g|i\.e|cf|Dr|Mr|Mrs|Ms|Prof|No|Fig|approx|et al)$/i.test(s.slice(0, i))) return false;
    return true;
}
// 절 경계 판정 — 숫자 사이의 쉼표·콜론(1,134건 · 10:30)은 숫자의 일부라 경계가 아니다.
function isClauseBreak(s, i) {
    const c = s[i];
    if (!',、·;:—'.includes(c)) return false;
    if ((c === ',' || c === ':') && /\d/.test(s[i - 1] || '') && /\d/.test(s[i + 1] || '')) return false;
    return true;
}
// 부제를 2줄 한도에서 문장/문구 경계로 깔끔히 끝낸다(단어 중간 절단 방지).
// 문장 종결(마침표·물음표·느낌표)로 끝나면 말줄임표 없이, 아니면 절/어절 경계 + "…".
function fitSubtitle(s) {
    if (!s) return '';
    s = s.replace(/\s+/g, ' ').trim();
    const AVAIL = 720, LINES = 2;
    // em-폭 근사: 한글 1.0 · 영문/기호 0.5 · 공백 0.3 (Pretendard 본문 28px)
    const ulen = str => { let l = 0; for (const c of str) l += (c === ' ' || c === ' ') ? 0.3 : (/[가-힣ぁ-ヿ一-鿿]/.test(c) ? 1.0 : 0.5); return l; };
    const budget = (AVAIL / 27) * LINES;   // ≈ 53 단위(2줄)
    if (ulen(s) <= budget) return s;       // 통째로 2줄 안에 들어감
    // 말줄임표 자리(1.2) 남기고 예산 안 최장 prefix
    let cut = s.length;
    while (cut > 0 && ulen(s.slice(0, cut)) > budget - 1.2) cut--;
    const head = s.slice(0, cut);
    // 1) 문장 종결부호가 예산 내 있으면 거기까지 — 완결 문장이라 말줄임표 없음.
    //    점·물음표·느낌표는 뒤가 공백·끝·닫는 따옴표/괄호일 때만 문장 끝이다. 소수점(0.25%)·버전(v2.0)·
    //    도메인(pebblous.ai)의 점을 문장 끝으로 보면 "GPQA Diamond 0." 에서 끊긴다(2026-09-30, Gemma NVFP4 커버).
    let end = -1;
    for (let i = 0; i < head.length; i++) if (isSentenceEnd(s, i)) end = i;
    if (end >= 0 && ulen(head.slice(0, end + 1)) >= budget * 0.5) return head.slice(0, end + 1).trim();
    // 2) 절 경계(쉼표·가운뎃점·세미콜론·콜론·줄표)까지 + "…"
    let cl = -1;
    for (let i = 0; i < head.length; i++) if (isClauseBreak(s, i)) cl = i;
    if (cl >= 0 && ulen(head.slice(0, cl)) >= budget * 0.4) return head.slice(0, cl).replace(/[\s,、·;:—]+$/, '').trim() + '…';
    // 3) 마지막 어절(공백) 경계 + "…"
    const sp = head.lastIndexOf(' ');
    return (sp > 0 ? head.slice(0, sp) : head).trim() + '…';
}

// 이름 뒤 버전 번호는 한 덩어리다 — "GR00T 2" 의 2만 다음 줄로 넘어가지 않게 줄바꿈 없는 공백으로 잇는다(2026-11-18).
// 대문자나 숫자가 든 라틴 이름 + 1~2자리 버전만 본다. 연도(CoRL 2026)·큰 수(436,414)는 건드리지 않는다.
function keepVersionTogether(s) {
    return (s || '').replace(/(?<![A-Za-z0-9])([A-Za-z][A-Za-z0-9.+_-]*) (v?\d{1,2}(?:\.\d+)*[A-Za-z]?)(?![A-Za-z0-9]|[,.]?\d)/g,
        (m, name, ver) => /[A-Z0-9]/.test(name) ? `${name}\u00A0${ver}` : m);
}
// 제목 글꼴(TT Firs Neue)의 숫자 0 은 영문 O 와 구별되지 않는다 — 영문으로 시작하는 이름 속의 0 만 본문 글꼴로 그린다(GR00T·H200, 2026-11-18).
function markLetterZeros(html) {
    return (html || '').replace(/(?<![A-Za-z0-9&#])[A-Za-z][A-Za-z0-9]*0[A-Za-z0-9]*/g,
        name => name.replace(/0+/g, '<span class="zero">$&</span>'));
}

// 그린 뒤 실제 크기를 재서 맞춘다 — 글자 수 추정만으로는 부제가 로고에 붙는 글이 406장 나왔다(2026-11-18 라이브 전수).
// 강제 줄바꿈 제목은 조각마다 한 줄을 지키고, 부제와 로고 사이가 24px 이상 될 때까지 제목을 줄인다.
// 그래도 모자라면 부제를 한 줄로 줄인다. 이미 맞는 커버는 아무것도 바꾸지 않는다.
const COVER_FIT_SCRIPT = `<script>
window.__coverFit = (async () => {
    const MIN_GAP = 24, MIN_TITLE = 44, MIN_MANUAL = 52, WIDE = 860, FOOT_TOP = 522;
    const title = document.querySelector('.title'), sub = document.querySelector('.subtitle'), foot = document.querySelector('.footer');
    await Promise.all(["800 64px 'TT Firs Neue'", '800 64px Pretendard', '400 28px Pretendard'].map(f => document.fonts.load(f, '가A0').catch(() => {})));
    await document.fonts.ready;
    const box = e => e.getBoundingClientRect();
    const gap = () => box(foot).top - box(sub || title).bottom;
    const fits = () => gap() >= MIN_GAP && box(foot).top <= FOOT_TOP + 0.5;
    const lines = () => Math.round(box(title).height / parseFloat(getComputedStyle(title).lineHeight));
    let size = parseFloat(getComputedStyle(title).fontSize);
    const setSize = v => { size = v; title.style.fontSize = v + 'px'; };
    const segments = Number(title.dataset.segments) || 1;
    if (segments > 1 && lines() > segments) {
        const start = size;
        title.style.width = WIDE + 'px';
        while (lines() > segments && size > MIN_MANUAL) setSize(size - 2);
        if (lines() > segments) { title.style.width = ''; setSize(start); }
    }
    while (!fits() && size > MIN_TITLE) setSize(size - 2);
    let clamped = false;
    if (!fits() && sub) { sub.style.webkitLineClamp = '1'; clamped = true; }
    return { titleSize: size, titleLines: lines(), gap: Math.round(gap()), clamped, fits: fits() };
})();
</script>`;

function getFontFaces(projectRoot) {
    const fontsDir = path.join(projectRoot, 'tools', 'fonts');
    const weights = [
        { weight: 900, file: 'Pretendard-Black.woff2' },
        { weight: 800, file: 'Pretendard-ExtraBold.woff2' },
        { weight: 700, file: 'Pretendard-Bold.woff2' },
        { weight: 600, file: 'Pretendard-SemiBold.woff2' },
        { weight: 400, file: 'Pretendard-Regular.woff2' },
    ];

    const faces = weights.map(({ weight, file }) => {
        const fontPath = path.join(fontsDir, file);
        if (fs.existsSync(fontPath)) {
            const b64 = fs.readFileSync(fontPath).toString('base64');
            return `@font-face { font-family: 'Pretendard'; font-weight: ${weight}; font-display: block; src: url('data:font/woff2;base64,${b64}') format('woff2'); }`;
        }
        return '';
    }).filter(Boolean);

    // TT Firs Neue (영문 디스플레이/강조) — 브랜드 폰트(가변 OTF). 한글은 Pretendard로 폴백.
    const firsPath = path.join(fontsDir, 'TT-Firs-Neue-Variable.otf');
    if (fs.existsSync(firsPath)) {
        const b64 = fs.readFileSync(firsPath).toString('base64');
        faces.push(`@font-face { font-family: 'TT Firs Neue'; font-weight: 100 900; font-display: block; src: url('data:font/otf;base64,${b64}') format('opentype'); }`);
    }
    return faces.join('\n        ');
}

function generateHTML(title, subtitle, theme, logoPath, fontFaces) {
    // 합성어 하이픈("AI-레디"·"GPT-4"·"AI-Ready")은 줄바꿈에서 안 쪼개지게
    // 한글이 붙은 하이픈만 비분리(U+2011)로("AI-레디"). 영어 하이픈·긴 합성어는 유지.
    const nbHyphen = (x) => (x || "").replace(/(\S)-(\S)/g, (m,a,b) => (/[가-힣]/.test(a) || /[가-힣]/.test(b)) ? a+"\u2011"+b : m);
    // 콘솔 미리보기는 커버 제목을 명령행 인자로 넘긴다 — 줄바꿈 표시 &#10; 를 여기서도 줄바꿈으로 읽는다(--from-html 경로와 같게).
    title = nbHyphen(decodeLineBreaks(title));
    subtitle = nbHyphen(subtitle);
    // 괄호 묶음 "(AI BOM)"·"（…）"은 줄바꿈에서 절대 안 쪼개지게 내부 공백을 nbsp로 보호
    title = title.replace(/[（(]([^）)]*)[）)]/g, (m) => m.replace(/ /g, '\u00A0'));
    // 약칭+번호는 한 덩어리로, 수동 줄바꿈이 없는 제목은 뜻 단위에서 먼저 끊어 본다(2026-12-23).
    title = breakAtPhrase(keepCodeNumberTogether(title));

    // 수동 줄바꿈만 존중(og-image-title의 \n). 그 외 줄나눔은 브라우저의
    // text-wrap: balance 가 균형 있게 처리 — 수동 분할이 폰트 크기와 어긋나
    // 4줄 넘침을 일으키던 문제를 없앤다.
    let displayTitle = title.replace(/\n/g, '<br>');

    // 부제는 2줄 한도에서 문장/문구 경계로 깔끔히 끝낸다(단어 중간 절단 방지).
    // og-image-subtitle 에 줄바꿈을 직접 적은 문구는 쓴 그대로 그린다.
    subtitle = subtitle.includes('\n') ? subtitle.trim() : fitSubtitle(subtitle);
    // 약칭+번호 묶음은 fitSubtitle(공백 정리) 뒤에 건다 — 앞에 걸면 비분리 공백이 보통 공백으로 돌아간다.
    subtitle = keepCodeNumberTogether(keepVersionTogether(subtitle)).replace(/\n/g, '<br>');

    const titleFontSize = calcTitleFontSize(displayTitle);
    // 영문(TT Firs Neue)은 줄간격이 넓어 보여 타이트하게, 한글은 넉넉히 유지
    const cjkCount = (displayTitle.match(/[가-힯　-鿿]/g) || []).length;
    const latinCount = (displayTitle.match(/[A-Za-z]/g) || []).length;
    const isEnglish = cjkCount === 0 || latinCount > cjkCount * 2;
    const titleLineHeight = isEnglish ? 1.14 : (titleFontSize <= 44 ? 1.35 : 1.3);

    const titleSegments = (displayTitle.match(/<br\s*\/?>/gi) || []).length + 1;
    const renderedTitle = markLetterZeros(keepVersionTogether(displayTitle));

    const pebbleHTML = generatePebbles(title, theme.light);
    const sectionBar = theme.sectionBar
        ? `<div style="position:absolute;top:0;left:0;right:0;height:6px;background:${theme.accent};"></div>`
        : '';

    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        ${fontFaces}

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            width: 1200px;
            height: 630px;
            font-family: 'Pretendard', -apple-system, sans-serif;
        }

        .container {
            width: 100%;
            height: 100%;
            background: ${theme.gradient};
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 60px;
            position: relative;
            overflow: hidden;
        }

        .topbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            position: relative;
            z-index: 2;
        }

        .badge {
            display: inline-block;
            background: ${theme.accent};
            color: white;
            font-family: 'TT Firs Neue', 'Pretendard', sans-serif;
            font-size: 18px;
            font-weight: 700;
            padding: 8px 20px;
            border-radius: 20px;
            letter-spacing: 1px;
        }

        .content {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: flex-start;   /* 중앙정렬 아님 — 배지에서 고정 간격 아래 */
            padding-top: 64px;             /* 섹션명(배지)과 제목 사이 고정 간격 */
            max-width: 720px;              /* 제목/부제는 왼쪽에 머문다 — 우하단 조약돌 칸 침범 방지 */
            position: relative;
            z-index: 2;
        }

        .title {
            color: ${theme.titleColor};
            font-family: 'TT Firs Neue', 'Pretendard', -apple-system, sans-serif;
            font-size: ${titleFontSize}px;
            font-weight: 800;
            line-height: ${titleLineHeight};
            margin-bottom: 20px;
            word-break: keep-all;   /* 한글 낱말 중간 안 끊김 + 영문 단어 보존 */
            overflow-wrap: break-word;
            text-wrap: balance;     /* 브라우저가 줄을 균형 있게 나눔(수동 분할 대체) */
        }

        .title span {
            color: ${theme.accent};
        }

        .title .zero {
            color: inherit;
            font-family: 'Pretendard', sans-serif;
        }

        .subtitle {
            color: ${theme.subtitleColor};
            font-size: 28px;
            font-weight: 400;
            line-height: 1.5;
            word-break: keep-all;   /* 부제도 한글 낱말 안 끊기게(제목과 동일) */
            overflow-wrap: break-word;
            display: -webkit-box;
            -webkit-line-clamp: 2;      /* 2줄 안전망 — fitSubtitle이 이미 문구 경계로 자름 */
            -webkit-box-orient: vertical;
            overflow: hidden;
            border-left: 4px solid ${theme.accent};   /* 부제 앞 주황 세로 바 (복구 2026-07-12) */
            padding-left: 20px;
        }

        .footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .logo {
            display: flex;
            align-items: center;
            gap: 16px;
        }

        .logo img {
            height: 48px;
            width: auto;
        }

        .logo-text {
            color: ${theme.logoTextColor};
            font-size: 28px;
            font-weight: 700;
            letter-spacing: -0.5px;
        }

        .url {
            color: ${theme.urlColor};
            font-size: 20px;
        }
    </style>
</head>
<body>
    <div class="container">
        ${sectionBar}
        ${pebbleHTML}

        <div class="topbar">
            <div class="badge">${theme.badge}</div>
            <span class="url">blog.pebblous.ai</span>
        </div>

        <div class="content">
            <h1 class="title" data-segments="${titleSegments}">${renderedTitle}</h1>
            ${subtitle ? `<p class="subtitle">${subtitle}</p>` : ''}
        </div>

        <div class="footer">
            <div class="logo">
                <img src="${logoPath}" alt="Pebblous">
            </div>
        </div>
    </div>
    ${COVER_FIT_SCRIPT}
</body>
</html>
    `;
}

async function generateOGImage(title, subtitle, outputPath, category, projectRoot, light = false) {
    const theme = getTheme(category, light);

    // Read logo as base64 to avoid file path issues
    const logoFile = path.join(projectRoot, 'image', 'Pebblous_BM_Orange_RGB.png');
    const logoBase64 = fs.readFileSync(logoFile).toString('base64');
    const logoDataUri = `data:image/png;base64,${logoBase64}`;

    // Embed fonts as base64 for reliable rendering (no CDN dependency)
    const fontFaces = getFontFaces(projectRoot);

    const html = generateHTML(title, subtitle, theme, logoDataUri, fontFaces);

    console.log(`Generating OG image...`);
    console.log(`  Title: ${title}`);
    console.log(`  Subtitle: ${subtitle || '(none)'}`);
    console.log(`  Category: ${category}`);
    console.log(`  Theme: ${light ? 'light' : 'dark'}`);
    console.log(`  Output: ${outputPath}`);

    const puppeteer = require('puppeteer');
    let breakDefects = [];
    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    try {
        const page = await browser.newPage();
        await page.setViewport({ width: 1200, height: 630 });
        await page.setContent(html, { waitUntil: 'domcontentloaded' });

        // Wait for embedded fonts to render
        await page.evaluate(() => document.fonts.ready);
        const layout = await page.evaluate(() => window.__coverFit);
        await new Promise(resolve => setTimeout(resolve, 200));
        console.log(`  Layout: title ${layout.titleSize}px x ${layout.titleLines} lines, logo gap ${layout.gap}px${layout.clamped ? ', subtitle 1 line' : ''}`);
        if (!layout.fits) console.warn(`  ⚠️ 부제와 로고 간격이 ${layout.gap}px 이다 — 커버 제목(og-image-title)을 줄여야 한다`);

        // 그려진 줄을 읽어 사람이 안 할 끊김을 찾는다 — 작성자가 직접 끊은 칸은 '뜻 단위' 규칙을 건너뛴다.
        const drawn = await page.evaluate(READ_LINES_FN);
        const titleManual = decodeLineBreaks(title).includes('\n');
        const subManual = String(subtitle || '').includes('\n');
        breakDefects = [
            ...findBreakDefects(drawn.title, { manual: titleManual, kind: 'title' }).map(d => ({ ...d, slot: 'title' })),
            ...findBreakDefects(drawn.subtitle, { manual: subManual, kind: 'subtitle' }).map(d => ({ ...d, slot: 'subtitle' })),
        ];
        console.log(`  [line-breaks] 제목: ${drawn.title.map(x => x.trim()).join(' ⏎ ')}${drawn.subtitle.length ? ` | 부제: ${drawn.subtitle.map(x => x.trim()).join(' ⏎ ')}` : ''}`);
        for (const d of breakDefects) {
            console.warn(`  ⚠️ 줄바꿈(${d.slot === 'title' ? '제목' : '부제'}) — ${BREAK_RULE_KO[d.rule]}: ${d.detail} → og-image-${d.slot} 에 &#10; 로 끊을 자리를 적는다`);
        }
        if (breakDefects.length && process.argv.includes('--strict-breaks')) process.exitCode = 3;

        // Ensure output directory exists
        const outputDir = path.dirname(outputPath);
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }

        await page.screenshot({
            path: outputPath,
            type: 'png'
        });

        console.log(`\n✅ OG image generated: ${outputPath}`);

        // Get file size
        const stats = fs.statSync(outputPath);
        console.log(`   Size: ${Math.round(stats.size / 1024)}KB`);

    } finally {
        await browser.close();
    }
    return { breakDefects };
}

// og-image-title 의 줄바꿈 표시(&#10; · &#xA; · 두 번 바뀐 &amp;#10;) → \n. 다른 엔티티는 HTML 로 그대로 넘긴다(렌더러가 푼다).
function decodeLineBreaks(v) {
    return (v || '').replace(/&(?:amp;)*#(?:10|x0*a);/gi, '\n');
}
// config 문자열 리터럴의 JS 이스케이프를 푼다.
function unescapeJsString(v) {
    return (v || '')
        .replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
        .replace(/\\"/g, '"').replace(/\\'/g, "'").replace(/\\\\/g, '\\');
}
function decodeAttr(v) {
    return (v || '').replace(/&quot;/g, '"').replace(/&#0*39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}
// 핵심 검색어 메타(pb-search-keyword · pb-search-keyword-forms '|' 구분) → 인정 표기 목록. </head> 앞만 본다.
// 검사기(tools/title-census.py read_keyword_meta)와 같은 칸을 읽는다. 속성 순서·따옴표 종류를 가리지 않는다.
function readSearchKeywordForms(htmlContent) {
    const endHead = htmlContent.search(/<\/head\s*>/i);
    const head = endHead >= 0 ? htmlContent.slice(0, endHead) : htmlContent;
    let keyword = '', forms = [];
    for (const tag of head.match(/<meta\b[^>]*>/gi) || []) {
        const name = (tag.match(/\bname\s*=\s*["']([^"']*)["']/i) || [])[1];
        const content = (tag.match(/\bcontent\s*=\s*(?:"([^"]*)"|'([^']*)')/i) || []);
        const val = decodeAttr(content[1] ?? content[2] ?? '').normalize('NFC').trim();
        if (!name) continue;
        if (name.toLowerCase() === 'pb-search-keyword' && !keyword) keyword = val;
        else if (name.toLowerCase() === 'pb-search-keyword-forms' && !forms.length) forms = val.split('|').map(x => x.trim()).filter(Boolean);
    }
    return [...new Set([keyword, ...forms].filter(Boolean))];
}
// 제목에 인정 표기가 하나라도 있는가 — 대소문자·공백·하이픈 차이를 무시하고, 라틴/숫자로 시작·끝나는 표기는 낱말 경계를 본다
// (검사기 _form_regex 와 같은 규칙: "Jev" 는 "Jevons" 에 들지 않는다).
function hasKeywordForm(text, forms) {
    const t = (text || '').replace(/\n/g, ' ').normalize('NFC');
    const esc = c => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return forms.some(f => {
        const core = f.normalize('NFC').replace(/[\s\-‐‑]+/g, '');
        if (!core) return false;
        const body = [...core].map(esc).join('[\\s\\-‐‑]*');
        const pre = /[A-Za-z0-9]/.test(core[0]) ? '(?<![A-Za-z0-9])' : '';
        const post = /[A-Za-z0-9]/.test(core[core.length - 1]) ? '(?![A-Za-z0-9])' : '';
        return new RegExp(pre + body + post, 'i').test(t);
    });
}

// Extract info from HTML file with articles.json fallback
function extractFromHTML(htmlPath, projectRoot) {
    const htmlContent = fs.readFileSync(htmlPath, 'utf-8');
    const relativePath = path.relative(projectRoot, htmlPath);

    // Load articles.json for fallback data
    let articleData = null;
    const articlesPath = path.join(projectRoot, 'articles.json');
    if (fs.existsSync(articlesPath)) {
        const data = JSON.parse(fs.readFileSync(articlesPath, 'utf-8'));
        // Match by exact path, or path with/without index.html, or directory path
        const relativeDir = path.dirname(relativePath) + '/';
        articleData = data.articles?.find(a =>
            a.path === relativePath ||
            a.path === relativeDir ||
            a.path + 'index.html' === relativePath
        );
    }

    // Extract title: og-image-title (manual override) → og:title → <title> → articles.json → <h1>
    let title = '';
    const ogImageTitleMatch = htmlContent.match(/<meta\s+name="og-image-title"\s+content="([^"]+)"/i);
    if (ogImageTitleMatch) {
        // 줄바꿈 표시 &#10;(&#xA;) → \n. 두 번 바뀌어 적힌 &amp;#10; 도 줄바꿈이다 — 콘솔이 읽은 값을 풀지 않고
        // 다시 저장하면 & 가 &amp; 로 바뀌어 커버에 "&#10;" 가 글자로 그려졌다(2026-09-30, physical-ai 커버).
        title = decodeLineBreaks(ogImageTitleMatch[1]);
        console.log(`  [og-image-title] Using custom OG image title`);
    }
    // 본문 제목(mainTitle) — 커버 제목 오버라이드가 핵심 검색어를 빠뜨렸을 때 대신 그린다(아래).
    const mainTitleMatch = htmlContent.match(/mainTitle:\s*(["'])((?:\\.|(?!\1).)*)\1/);
    const mainTitleText = mainTitleMatch ? unescapeJsString(mainTitleMatch[2]).replace(/<br\s*\/?>/gi, ' ').trim() : '';
    // 커버 제목도 핵심 검색어를 담는다(docs/title-strategy.md §1.1). 글에 검색어 메타가 있고 오버라이드에 인정 표기가 하나도
    // 없으면 오버라이드를 버리고 본문 제목(검색어가 든 칸)으로 그린다. 본문 제목에도 없으면 오버라이드를 그대로 쓰고 경고만 남긴다.
    if (title) {
        const kwForms = readSearchKeywordForms(htmlContent);
        if (kwForms.length && !hasKeywordForm(title, kwForms)) {
            if (mainTitleText && hasKeywordForm(mainTitleText, kwForms)) {
                console.log(`  [og-image-title] 핵심 검색어("${kwForms[0]}")가 없어 본문 제목으로 그린다`);
                title = mainTitleText;
            } else {
                console.warn(`  ⚠️ [og-image-title] 커버 제목에 핵심 검색어("${kwForms[0]}")가 없다 — 본문 제목에도 없어 그대로 그린다`);
            }
        }
    }
    // 본문 제목(mainTitle) = 글의 진짜 제목 → OG 이미지는 이걸 그린다.
    // SEO 메타(og:title·<title>)는 검색엔진용이라 뒤로. (2026-07-01: AI BOM stale-og 재발 방지)
    if (!title && mainTitleText) {
        title = mainTitleText;
        console.log(`  [mainTitle] Using body title`);
    }
    const ogTitleMatch = htmlContent.match(/<meta\s+property="og:title"\s+content="([^"]+)"/i);
    if (!title && ogTitleMatch) {
        title = ogTitleMatch[1];
    } else if (!title) {
        const titleMatch = htmlContent.match(/<title>([^<]+)<\/title>/i);
        if (titleMatch) {
            title = titleMatch[1];
        }
    }
    // Clean up title: remove site name suffixes
    title = title.replace(/\s*[|\-–—]\s*(Pebblous|Data Greenhouse|페블러스).*$/i, '').trim();

    // Fallback to articles.json title
    if (!title && articleData?.title) {
        title = articleData.title;
        console.log(`  [fallback] Using title from articles.json`);
    }

    // Fallback to first <h1>
    if (!title) {
        const h1Match = htmlContent.match(/<h1[^>]*>([^<]+)<\/h1>/i);
        if (h1Match) {
            title = h1Match[1].trim();
            console.log(`  [fallback] Using title from <h1>`);
        }
    }

    // Extract subtitle: og-image-subtitle(주황 바 전용 문구) → og:description → meta description → articles.json
    let subtitle = '';
    const coverSubtitleMatch = htmlContent.match(/<meta\s+name="og-image-subtitle"\s+content="([^"]+)"/i);
    const ogDescMatch = htmlContent.match(/<meta\s+property="og:description"\s+content="([^"]+)"/i);
    if (coverSubtitleMatch) {
        subtitle = decodeLineBreaks(coverSubtitleMatch[1]);
        console.log(`  [og-image-subtitle] Using custom OG image subtitle`);
    } else if (ogDescMatch) {
        subtitle = ogDescMatch[1];
    } else {
        const metaDescMatch = htmlContent.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
        if (metaDescMatch) {
            subtitle = metaDescMatch[1];
        }
    }

    // Fallback to articles.json description
    if (!subtitle && articleData?.description) {
        subtitle = articleData.description;
        console.log(`  [fallback] Using description from articles.json`);
    }

    // 자르지 않고 전체를 넘긴다 — generateHTML의 fitSubtitle이 2줄 한도에서 문구 경계로 정리
    subtitle = (subtitle || '').trim();

    // Determine category: articles.json → HTML config.category → path-based fallback
    let category = 'tech';
    if (articleData?.category) {
        category = articleData.category;
    } else {
        // Try HTML config.category first
        const configCatMatch = htmlContent.match(/category:\s*['"](\w+)['"]/);
        if (configCatMatch) {
            category = configCatMatch[1];
            console.log(`  [config] Category from HTML config: ${category}`);
        } else {
            // Final fallback: detect from path
            if (htmlPath.includes('/report/') || htmlPath.includes('market') || htmlPath.includes('business')) {
                category = 'business';
            } else if (htmlPath.includes('/story/') || htmlPath.includes('review')) {
                category = 'story';
            }
            console.log(`  [fallback] Category detected from path: ${category}`);
        }
    }

    // Detect theme from HTML data-theme attribute (default: light)
    const themeMatch = htmlContent.match(/<html[^>]+data-theme="(\w+)"/);
    const light = themeMatch ? themeMatch[1] !== 'dark' : true;

    // Determine output path: same folder as HTML, in image/ subfolder
    const htmlDir = path.dirname(htmlPath);
    const htmlName = path.basename(htmlPath, '.html');
    const outputPath = path.join(htmlDir, 'image', `${htmlName}.png`);

    return { title, subtitle, category, output: outputPath, light };
}

// 다른 도구(리뷰 서버 등)가 함수를 재사용할 수 있게 export
module.exports = { extractFromHTML, generateOGImage, generateHTML, getTheme, getFontFaces, calcTitleFontSize, fitSubtitle, decodeLineBreaks, readSearchKeywordForms, hasKeywordForm, keepVersionTogether, markLetterZeros, keepCodeNumberTogether, breakAtPhrase, findBreakDefects, titleLinesAt };

// CLI로 직접 실행될 때만 아래 main 로직 수행 (require 시엔 skip)
if (require.main === module) {
// Main
const args = process.argv.slice(2);

// Check for --from-html mode
const fromHtmlIndex = args.indexOf('--from-html');
const forceIndex = args.indexOf('--force');
const force = forceIndex !== -1;

if (fromHtmlIndex !== -1 && args[fromHtmlIndex + 1]) {
    // --from-html mode
    const htmlPath = path.resolve(args[fromHtmlIndex + 1]);
    const projectRoot = path.resolve(__dirname, '..');

    if (!fs.existsSync(htmlPath)) {
        console.error(`❌ HTML file not found: ${htmlPath}`);
        process.exit(1);
    }

    const lightFlag = args.indexOf('--light') !== -1;
    const { title, subtitle, category, output, light: autoLight } = extractFromHTML(htmlPath, projectRoot);
    const useLight = lightFlag || autoLight;

    if (!title) {
        console.error('❌ Could not extract title from HTML');
        process.exit(1);
    }

    // Check if image already exists
    if (fs.existsSync(output) && !force) {
        console.log(`⏭️  OG image already exists: ${output}`);
        console.log('   Use --force to regenerate');
        process.exit(0);
    }

    generateOGImage(title, subtitle, output, category, projectRoot, useLight).then(() => {
        // After generating index.png, check for og-cover.* (special OG image override)
        const imageDir = path.dirname(output);
        const ogCoverPattern = ['og-cover.jpeg', 'og-cover.jpg', 'og-cover.png', 'og-cover.webp'];
        const ogCover = ogCoverPattern.find(f => fs.existsSync(path.join(imageDir, f)));

        if (ogCover) {
            const ogCoverPath = path.join(imageDir, ogCover);
            const relOgCover = path.relative(projectRoot, ogCoverPath);
            console.log(`\n🎨 Special OG cover found: ${ogCover}`);
            console.log(`   → og:image will use: ${relOgCover} (instead of index.png)`);
            console.log(`   To revert to standard OG, delete ${ogCover}`);
        }
    }).catch(console.error);

} else if (args.length < 2) {
    console.log(`
OG Image Generator for Pebblous Blog

Usage:
  node tools/generate-og-image.js "제목" output.png
  node tools/generate-og-image.js "제목" "부제목" output.png
  node tools/generate-og-image.js --category business "제목" output.png
  node tools/generate-og-image.js --from-html path/to/post.html
  node tools/generate-og-image.js --from-html path/to/post.html --force

Categories:
  tech     - Blue theme (default)
  business - Orange theme
  story    - Teal theme
  art      - Orange/warm theme (Data Art Lab)

Options:
  --from-html  Extract title/category from HTML file automatically
  --force      Regenerate even if image already exists
  --light      Use light background (auto-detected from data-theme="light" in --from-html mode)

Examples:
  node tools/generate-og-image.js "Data Greenhouse 전략" project/DataGreenhouse/image/og.png
  node tools/generate-og-image.js --category business "시장 분석" "가트너 AI 검증" output.png
  node tools/generate-og-image.js --light "제목" output.png
  node tools/generate-og-image.js --from-html project/DataGreenhouse/data-greenhouse-strategy.html
    `);
    process.exit(0);
} else {
    // Manual mode
    const { category, title, subtitle, output, light } = parseArgs(args);
    const projectRoot = path.resolve(__dirname, '..');
    generateOGImage(title, subtitle, output, category, projectRoot, light).catch(console.error);
}
} // end require.main === module
