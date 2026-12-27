---
name: blog-write
description: "blog.pebblous.ai HTML 아티클 작성 — PebblousPage.init() 구조, 테마 시스템, SEO 4계층, 한국어 타이포그래피 규칙 포함. 블로그 아티클 HTML 작성 시 반드시 이 스킬을 사용할 것."
---

# Blog Write

> **이 파일이 블로그 HTML 작성의 정본입니다.** 레포 `.claude/skills/` 기준.

blog.pebblous.ai 아티클 HTML **신규 작성** 스킬.
상세 HTML 구조 예시는 `references/html-conventions.md` 참조.

## ⛔ 어투: 신문 기사체 (2026-11-27 · 이 스킬의 다른 문체·톤 지침보다 앞선다)

본문을 쓰기 전에 `docs/ko-style-standard.md` 의 **「어투 — 신문 기사체」** 절을 Read 로 읽고 따른다. 요점:
사실로 시작 · 출처를 문장 안에서 · 소식마다 따로(억지 관통선 금지) · 소제목은 고유명사가 든 헤드라인 · 해석은 한두 문장 · 비유·반복 대조·"~라는 뜻이다"·자기 언급("이 글은") 금지 · 해라체.
발표 기사는 제목·부제에 성과(무엇을 공개했고 무엇을 하는가·대표 수치), 확인이 필요한 점은 초록 끝 문단과 본문에 사실로 — 지엽적 흠을 제목으로 끌어올리지 않는다(2026-11-29).
이 단계 뒤에 문체를 고쳐 주는 교정 단계는 없다(2026-11-27 polish·humanizer 제거). 쓴 그대로 발행된다.

`blog-polish`와의 역할 구분:
- **`blog-write` (이 스킬)**: 새 아티클 HTML을 처음부터 작성 — 구조, SEO, 컴포넌트 전체 포함
- **`blog-polish`**: 기존 아티클의 제목·리드·섹션 헤딩을 Warm Expert Tone으로 다듬기 — 콘텐츠 보존

## ⛔ 작성 시작 전 필수 읽기 (예외 없음, 기억에 의존 금지)

```
Read: docs/post-writing-lessons-for-pb.md          # 이중 불릿, SEO-check 절차
Read: references/html-conventions.md               # CSS 순서·Hero·메타 정본
Read: docs/blog-html-checklist.md                  # 완성 후 대조용
```

## ⛔ Push 전 필수 검증

```bash
node tools/validate-articles.js                 # 구조 검증
```

### SEO-check (새 페이지마다 필수 — 예외 없음)

```bash
agent-browser open <배포된 URL>
agent-browser wait --load networkidle
agent-browser eval "document.title"
agent-browser eval "document.querySelector('link[rel=canonical]')?.href"
agent-browser eval "document.querySelector('link[hreflang=en]')?.href"
agent-browser eval "document.querySelector('meta[property=\"og:image\"]')?.content"
agent-browser eval "!!document.getElementById('share-buttons-placeholder')"
agent-browser eval "document.querySelector('meta[name=\"twitter:site\"]')?.content"
agent-browser eval "document.querySelector('meta[http-equiv=\"content-language\"]')?.content"
```

통과 기준: title 60자 이내, description 120-160자, canonical = 현재 URL, hreflang 3개(bilingual 시), og:image URL 존재, share-btn = true, twitter:site = `@pebblous`

## 파일 경로 컨벤션

```
[category]/[slug]/ko/index.html         # 한국어
[category]/[slug]/en/index.html         # 영어
[category]/[slug]/ko/image/index.png    # KO OG 이미지
[category]/[slug]/en/image/index.png    # EN OG 이미지
```

**필수**: 단일 언어만 먼저 작성하더라도 `ko/` 또는 `en/` 디렉토리 구조로 생성.
루트에 직접 `[slug]/index.html` 생성 금지. 공유 이미지 경로 금지.
정본: `.claude/AGENT-POLICY.md` 섹션 3.

카테고리: `project/` | `blog/` | `report/` | `story/` | `event/`

## 첫머리 설계 — 연구 해설·동향 글 (2026-12-26 · #288)

정본 = `docs/ko-style-standard.md` §4-6 — 먼저 Read. **본문을 쓰기 전에** 한다. 다 쓴 뒤 낱말만 바꾸는 방식으로 대신하지 않는다.

1. **장르 판단**: 발표 기사(누가 무엇을 공개·발표·결정했나)면 이 절을 건너뛰고 신문 기사체 그대로 쓴다. 연구 해설·동향·서베이면 아래를 한다.
2. **핵심 질문 기록**: `_workspace/02_core_question.md` 를 쓴다 — 핵심 질문 한 문장 · 이 기술이 실제로 쓰이는 상황 한두 문장 · 연구가 알아낸 것 · 말할 수 있는 범위(한계). 사실과 가정을 섞지 않는다.
3. **초록(Executive Summary) 순서**: 이용 상황 → 연구 근거 → 발견과 한계 → 페블러스와 잇는 까닭. 용어는 개념을 보인 뒤에 붙이고, 방법·표본 수는 근거 자리에 둔다. 수치에는 무엇의 수치인지와 경계를 붙인다.
4. **독자 검토**: 다 쓴 뒤 제목·부제·초록만 떼어 §4-6 의 네 물음(무슨 이야기·왜 필요·무엇을 알아냈나·어디까지 말할 수 있나)에 일상어로 답을 적어 같은 파일에 덧붙인다. 하나라도 흐리면 초록 순서로 돌아가 다시 짓는다.

아래 제목 절차 ①의 "중학생에게 한 문장"은 이 핵심 질문에서 출발한다.

## 제목 완성 절차 (blog-research 핵심 검색어·가제 → 최종 3슬롯)

제목 정본 = `docs/ko-style-standard.md` §4-2 (v3 2026-09-13 · 핵심 검색어 2026-09-28 형님 판정) — 먼저 Read. 슬롯·SEO·OG 규격은 `docs/title-strategy.md`. 아래는 이 스킬이 쓰는 만큼만 옮긴 요약이고, 문안이 갈리면 정본을 따른다.

**주인공 이름(핵심 검색어)은 제목에 쓴다.** 형님 판정(2026-09-28): "핫 키워드가 없는 제목을 누가 보겠니?"

1. **리서치 확인**: `_workspace/01_research.md`의 `핵심 검색어` 섹션에서 핵심 검색어·인정 표기·근거·검색 의도를, `가제` 섹션에서 가제를 확인한다. 가제는 방향일 뿐이다. 제목은 본문을 다 쓴 뒤 아래 절차로 새로 짓는다.
   발행 엔진이 이 run 에 핵심 검색어를 고정했으면(프롬프트의 "핵심 검색어 (기획 단계가 고정 — 바꾸지 않는다)") 그 값을 그대로 쓴다.
   리서치에 핵심 검색어가 없으면 여기서 정한다 — 사람들이 이 이야기를 찾으려고 치는 이름. 제품·모델 이름은 원래 철자(Jev · Gemma 4 · VLA · DINOv3), 널리 알려진 회사·인물·기관·나라·법은 독자의 언어(한국어 글: 버니 샌더스 · 앤트로픽 · 구글 / 영어 글: 원래 철자), 이름 붙은 주인공이 없으면 가장 많이 검색되는 주제 명사. 원 기사 제목과 본문 고유명사에서 고른다. **제목을 지은 뒤 제목에 맞춰 검색어를 고르지 않는다** — 검색어가 먼저, 제목이 나중이다.

2. **핵심 검색어 기록**: head 에 두 줄을 적는다(`references/html-conventions.md` §2). `pb-search-keyword` 는 하나이고 반드시 적는다. `pb-search-keyword-forms` 는 선택이며 제목에 들어가면 인정되는 표기를 `|` 로 가른다.
   인정 표기는 **같은 이름의 다른 표기만**이다(원래 철자·한국어 표기·정식 이름·줄인 이름 — Jev · 제브 · TypeSafe Jev). 설명("고르기만 하는 AI")이나 보통명사(AI·모델·회사·법안·연구소)는 인정 표기가 아니다. 이름 있는 제품·회사·인물·기관·법이 있으면 핵심 검색어는 그 이름이고, 주제 명사는 이름이 없을 때만 쓴다 — 'AI' 한 낱말은 핵심 검색어가 아니다. 검사기는 이름이 아닌 기록을 결함으로 본다.
   ```html
   <meta name="pb-search-keyword" content="Jev">
   <meta name="pb-search-keyword-forms" content="Jev|제브|TypeSafe Jev">
   ```
   EN 파일에도 영어 표기로 따로 적는다(예: `content="Bernie Sanders"`).

3. **mainTitle 작성 절차** (본문을 다 쓴 뒤):
   ① **중학생에게 이 글을 한 문장으로** — 본문을 다 쓴 뒤 이 문장을 먼저 적는다. 주어는 핵심 검색어다.
   ② 그 문장에서 **핵심 검색어를 넣어 신문 헤드라인 후보 3개**를 짓는다(§4-2, 2026-11-27 개정). **명사로 맺는다 — 동사(~한다·~이다·~없다)로 끝내지 않는다.** 낯선 이름은 그대로 두고 몇 낱말로 풀어 준다("고르기만 하는 AI Jev").
      - 기본 — 신문 명사형(주제 뒤 쉼표, 소식 명사·명사구로 맺는다): "블루스카이 유해 글 단속, 열에 여덟은 딱지 없이 통과" · "UCI 심장병 데이터, 가슴 통증 코드가 설명서와 정반대" · "개인정보위 데이터 이익공유제 첫 논의, 근거 법령은 부재"
      - 기본 — 두 마디 말줄임(소식 … 쟁점, 둘 다 명사로 맺는다): "금융위, 개인사업자 금융공공데이터 합성본 개방… 기준은 비공개" · "콜로라도 AI법 시행규칙 확정… 집행은 xAI 소송으로 정지"
      - 가끔 — 질문형(글이 실제로 답하는 질문일 때만, 열 편에 한두 편): "고르기만 하는 AI Jev, 정말 싸게 일할까?"
      - 핵심 수치 하나는 써도 된다("스페이스X 스타마인드 100만 기 허가… 천문학 피해는 심사 밖"). 둘 이상은 부제로
   ③ **두 시험**을 스스로 걸어 둘 다 통과하는 것을 고른다.
      - 중학생 시험: 제목만 읽은 중학생이 "이 기사는 ~에 관한 것"이라고 한 줄로 말할 수 있는가. 몇 낱말로 풀어 준 낯선 이름은 감점하지 않는다
      - 클릭 시험: 이 이름을 찾거나 본 사람이 목록에서 알아보고 누르는가. 궁금증·놀라움·'내 일 같음' 중 하나는 있어야 한다
   ④ **수치·방법·출처는 subtitle로 내린다**(40~70자, 신문체, 명사 종결 허용). 주인공 이름은 제목에 남긴다 — 부제에서 더 풀어도 되지만 제목에서 지우지 않는다. **부제도 중학생 시험을 통과해야 한다**(2026-09-18): 부제만 읽은 중학생이 무슨 일이 있었는지 말할 수 있어야 한다. 업계 용어는 부제에서도 쉬운 말로 푼다(거버넌스 → 관리). 온전한 문장으로 — 길이 맞추려 낱말을 빼서 문장을 부수지 않는다, 넘치면 수치·출처를 덜어 낸다. 수치에는 무엇의 수치인지 붙인다. 실패 예 "클라우데라 에너지·유틸리티 조사에서 65%가 거의 전부 거버넌스라 답했고, 기준을 전부로 좁히면 20% 밑이다" → "클라우데라 조사 — 에너지·유틸리티 기업 65%는 데이터 '거의 전부'를 관리한다고 답했지만, '전부'로 물으면 20%도 안 된다"

   금지(이름으로):
   - **이름 지우기** — 핵심 검색어를 일반 풀이·보통명사로 바꾸지 않는다. 형님 판례: "말은 못 하고 고르기만 하는 AI, 정말 싸게 일할까?"(Jev 없음, 09-28) · "사람보다 똑똑한 AI를 금지하는 법안에 판정 기준이 없다"(버니 샌더스 없음, 09-28) · "데이터가 준비됐다는 회사의 대답, 믿어도 될까?"(어느 회사인지 없음 — 0점에 가깝다, 09-18)
   - **과거형 서술 종결**(~했다·~였다·~았다/었다) — 사건 보고문이 된다. 있으면 무조건 다시 짓는다. 실패 예 "…적중 27.7%를 찾았다" · "…83%는 방법이 그대로였다"
   - **동사 종결**(~한다·~이다·~없다·~된다 — 현재형도) — 2026-11-27 형님: "동사 제목은 정말 멀미난다. 못봐주겠어." 명사로 맺어 다시 짓는다. 실패 예 "두 돌 맞은 MCP, 서버가 도구와 함께 사용법도 보낸다" → "MCP 두 돌, 사용 지침 보내는 Skills over MCP 공개" · "…판정 기준이 없다" → "…판정 기준은 부재"
   - **수치 나열**(제목 안 수치 둘 이상) — 수치 표가 된다. 핵심 수치 하나는 허용, 나머지는 subtitle과 pageTitle로. 실패 예 "14일에서 2.5일로". 한글 수사("열에 여덟")는 수치가 아니고, 이름 속 숫자(Gemma 4)는 이름의 일부다
   - **업계 용어** — 거버넌스·프레임워크·모더레이션처럼 아는 사람만 아는 말은 제목에 쓰지 않고, subtitle에서도 쉬운 말로 푼다. 이름(제품·모델·회사·인물·법)은 업계 용어가 아니다. 실패 예 "에이전트 메모리" · "모더레이션"
   - **AI 어투** — 사물 주어 + "~가 붙었다/~가 갈렸다", 번역투. 실패 예 "증거 등급이 하나씩 붙었다"
   - **순우리말 풀이 술어** — "~재다"는 "~측정하다"로. 한자어 술어(측정·검증·비교·분석)가 축약적이고 권위 있다. 부제도 같다. 실패 예 "발사 전에 재 둔 PLATO…" · "실력을 재는 잣대는 뒤처진다" · 부제 "…갈라 쟀다"
   - 유지하는 금지 — 미끼("충격"·"N가지 비밀") · 키워드 나열 · 잘린 명사형(뜻이 빈 "~이후"·"~전략"·"~조건" — 소식 명사 "공개·허가·확정·부재"로 맺는 것은 기본 형태다) · 발화 인용+반전 · "A가 아니라 B" 대조 공식

4. **3슬롯 최종 결정**:

| 슬롯 | 기준 | 글자 수 |
|------|------|---------|
| `pageTitle` | **검색 결과 제목** — 핵심 검색어로 시작(제목 앞 1/3 안) + 이 글이 주는 것(분석·검증·비교·정리·가이드·"~란?") + ` \| 페블러스`. mainTitle 복사본은 결함 — 같은 사실을 검색어로 시작해 다시 쓴다. 수치·정보성 개수("5가지 비교")가 들어가도 된다(§4-2 의 수치 금지는 mainTitle 에만). 잘 눌린 예: "팔란티어 온톨로지란? — 전통 온톨로지와 핵심 차이 5가지 비교" · "ISO 5259-2 데이터 품질 치트시트: AI 품질 지표 15가지" | 50-60자 |
| `mainTitle` | **핵심 검색어를 담고, 중학생이 알아듣고 누르고 싶은 제목** — 위 절차로 지은 신문 헤드라인(명사로 맺기·두 마디 말줄임, 질문형은 가끔). 동사로 끝내지 않는다. 주어(대개 핵심 검색어) 먼저, 평이한 낱말. 허용: "— 출처/기관" 꼬리(낱말 몇 개, 문장 아님) · "X: Y"(X=짧은 이름표) · 낱말 하나 '강조' | 20~35자 (45자 초과 위반) |
| `subtitle` | **정확한 헤드라인 자리** — 수치·방법·출처를 신문체로, **중학생이 읽어 무슨 일인지 알 수 있는 온전한 문장으로**(업계 용어는 풀고, 길이 맞추려 문장을 부수지 않는다). mainTitle에 없는 보조 키워드 포함. 예: 제목 "블루스카이 유해 글 단속, 열에 여덟은 딱지 없이 통과" → 부제 "블루스카이 2025년 라벨 1,060만 건 첫 외부 감사 — 정밀도 0.837, 재현율 0.222" | 40~70자 |

5. **검증 체크**:
   - [ ] head 에 `pb-search-keyword`(필수)와 필요하면 `pb-search-keyword-forms` 가 있는가 — KO·EN 파일 각각
   - [ ] `mainTitle`에 핵심 검색어(인정 표기 중 하나)가 들어 있는가 — 일반 풀이·보통명사로 바꾸지 않았는가
   - [ ] `pageTitle`이 핵심 검색어로 시작하는가(앞 1/3 안) — 뒤에 이 글이 주는 것, 끝은 ` | 페블러스`
   - [ ] `pageTitle`이 `mainTitle` 복사본이 아닌가 — 같은 사실을 검색어로 시작해 다시 썼는가. 새 이야기를 발명하지도 않았는가 (title-strategy §0·§2)
   - [ ] `mainTitle`이 명사로 맺는가 — 과거형(~했다)·현재형(~한다·~이다·~없다) 동사 종결이면 다시 짓는다(질문형 물음표는 예외)
   - [ ] `mainTitle` 안 아라비아 숫자 수치가 하나 이하인가 — 둘 이상이면 subtitle로 내린다(이름 속 숫자는 제외)
   - [ ] `mainTitle`·`subtitle`에 업계 용어·AI 어투·재다류(→측정하다)가 없는가
   - [ ] **`mainTitle`에 도메인 주어(무엇에 관한 글인지)가 있는가** — 대조·훅·여운이 주어를 대체하면 안 된다 (title-strategy §3.1 "주어 실종 훅" 금지). ❌"며칠은 이기고 몇 년은 지는 이유"
   - [ ] 세 슬롯 모두 따옴표 인용·발화 인용+반전·대조공식("A가 아니라 B")·미끼·키워드 나열·잘린 명사형 없음. 줄표는 "— 출처/기관" 꼬리만, 콜론은 "X: Y"(X=12자 이하 이름표)만 (§4-2 유지 금지). 정보성 개수("5가지 비교")는 미끼가 아니다
   - [ ] `subtitle`이 mainTitle이 비운 자리(수치·방법·출처)를 채우는가 — mainTitle 동격 재진술 아님
   - [ ] `subtitle`만 읽은 중학생이 무슨 일이 있었는지 말할 수 있는가 — 업계 용어(거버넌스 등)를 풀었는가, 길이 맞추려 부순 문장이 아닌가, 수치에 무엇의 수치인지 붙었는가, 세부 나열·전달문 종결("~라고 적는다")이 아닌가(2026-09-28 형님 판정)
   - [ ] `mainTitle` 소리 내어 읽었을 때 — 신문 1면에 실릴 문장인가. 두 시험(중학생·클릭)을 다시 건다. 검사기(`tools/title-census.py`)와 발행 엔진 `title-gate` 눈감은 심판이 뒤에서 다시 재지만(핵심 검색어가 빠지면 제목 관문 결함으로 기록된다), **검사기 통과 ≠ 좋은 제목**이다
   - [ ] EN 제목은 한국어 직역이 아닌 영어 검색 의도에 맞게 재작성

6. **EN 제목** (bilingual 시): 한국어 제목을 번역하지 말고, 영어 검색 의도에 맞게 별도 작성. Title Case 적용. 같은 규칙을 영어로 건다 — 핵심 검색어는 원래 철자(Jev · Gemma 4 · Bernie Sanders · Anthropic), mainTitle 에 넣고, pageTitle 은 핵심 검색어로 시작해 ` | Pebblous` 로 끝난다. 두 시험(중학생·클릭)과 과거형 종결·mainTitle 안 수치 나열·업계 용어 금지도 EN에 같이 건다. 동사 종결 금지는 국문만이다 — 영어 헤드라인은 현재형 동사가 표준 문법이다("FCC Approves …").

## PebblousPage.init() — 필수 설정

```javascript
PebblousPage.init({
  mainTitle: "메인 제목",          // REQUIRED — h1에 렌더링 (핵심 검색어 포함, §4-2 신문 헤드라인 — 명사로 맺기, 동사 종결·수치 나열 없음)
  subtitle: "부제목",              // REQUIRED — h1 아래 (정확한 헤드라인 자리 — 수치·방법·출처 + 보조 키워드)
  pageTitle: "핵심 검색어 … | 페블러스",  // <title> 태그용 (핵심 검색어로 시작하는 검색 결과 제목, mainTitle 복사본 금지)
  category: "tech",               // tech|business|art|story
  publishDate: "2026-03-29",
  publisher: "(주)페블러스 데이터 커뮤니케이션팀",
  defaultTheme: "light",          // light|dark|beige
  articlePath: "[category]/[slug]/ko/",
  tags: ["태그1", "태그2"],
  faqs: [{ question: "Q?", answer: "A." }]  // 선택
});
```

**주의:**
- `title` 필드 사용 금지 → `mainTitle` 사용
- FAQ는 `config.faqs`만 — `<head>`에 FAQPage JSON-LD 직접 추가 금지
- `article-page.js` 사용 금지 → `common-utils.js` 사용

**⚠️ articles.json과 필드명이 다름 (혼동 주의):**
- `PebblousPage.init()` → `publishDate` (HTML 렌더링용)
- `articles.json` → `date` (CI 스키마 검증 필수 필드)
- 전체 필드명 정본: `.claude/AGENT-POLICY.md` 섹션 3 참조

## HTML 필수 요소

```html
<!-- 스크립트 -->
<script src="/scripts/common-utils.js?v=AUTO"></script>

<!-- hero 내 h1 (id 필수) -->
<h1 id="page-h1-title">...</h1>

<!-- hero meta info (2줄 형식, KO) -->
<p class="text-sm themeable-muted">2026.03 · (주)페블러스 데이터 커뮤니케이션팀</p>
<p class="text-sm themeable-muted mt-1">읽는 시간: ~10분 · <a href="../en/" class="text-orange-400 hover:text-orange-300 transition-colors">English</a></p>

<!-- Executive Summary (hero 직후, 섹션 1 이전) — 첫 문장은 제목처럼 무슨 소식인지부터(날짜·장소 디테일·"이 글은 ~을 읽는다" 금지), 중국 고유명사는 간체 병기, FAQ 도 해라체: docs/ko-style-standard.md §4-1·§4-3·§4-4 -->
<section id="executive-summary" class="mb-16 fade-in-card">
  <h2 class="text-3xl font-bold themeable-heading mb-8">Executive Summary</h2>
  <div class="key-insight">
    <p class="themeable-text leading-relaxed">...</p>
  </div>
</section>
```

## 참고문헌 섹션 (조건부 — `references.json` 존재 시 **필수**)

작성 시작 전에 article folder(`[category]/[slug]/`) 또는 run dir에 **`references.json` 파일이 있는지 반드시 확인**한다. 있으면:

1. **HTML에 reference-list 섹션 추가** — FAQ 섹션 다음 (또는 FAQ 없으면 마지막 본문 섹션 다음):
   ```html
   <section id="references" class="mb-16 fade-in-card">
       <div class="flex items-center gap-4 mb-8">
           <span class="number-badge">R</span>
           <h2 class="text-3xl font-bold themeable-heading">참고문헌</h2>
       </div>
       <ul class="reference-list mb-6">
           <li><span class="ref-num">1.</span><span class="ref-body">저자. (연도). "<a href="URL" target="_blank" rel="noopener">제목</a>." 출처.</span></li>
           ...
       </ul>
   </section>
   ```
   참고문헌이 4건 이상이면 **카테고리 분류** (학술 / 업계·보도 / 공식 문서) 필수 — 단일 리스트는 가독성 떨어짐.
2. **TOC 사이드바에 항목 추가**: `<li><a href="#references" class="...">참고문헌</a></li>`
3. **Google Scholar 메타 태그** — `<head>`에 `citation_*` 메타 추가 (상세: `bibliography` 스킬 §4)
4. **citation-download 버튼** — 참고문헌 섹션 하단에 `PebblousCitation.download()` 호출 버튼

상세 패턴·CSS 클래스·CSL-JSON 스키마는 `bibliography` 스킬 §2~§4 참조.

**EN 버전도 동일** — 같은 `references.json`을 fetch해서 영어 라벨로 렌더링.

> ⚠️ **누락 결함 (2026-05-26 PR #228 사례)**: research phase가 외부 사료 6건을 발견했으나 references.json이 없어 reference-list 누락. 학술·journalism 톤 글은 reference-list 부재가 신뢰도 손실 + SEO(Google Scholar) 누락으로 직결. `blog-produce` Phase 2.5 트리거 + 본 step이 결합되어야 chain 완성.

## 레이아웃

레퍼런스 구현: `report/blog-2026/index.html`

- Container: `max-w-[1400px] px-4 sm:px-6 lg:px-8`
- TOC sidebar: `lg:w-[240px] sticky top-20 self-start` (lg 이상)
- Main content: `max-w-[800px] px-4 sm:px-6`
- TOC 항목: 모든 H2 섹션 포함

## CSS 규칙

### ⛔ 인라인 CSS 금지 (CRITICAL)

`common-styles.css`에 이미 존재하는 컴포넌트를 `<style>` 블록에 재정의하지 말 것. 위반 시 글꼴·행간·색상이 표준과 달라지고 유지보수 부담이 생긴다.

**금지 패턴:**
```html
<!-- ❌ common-styles.css에 이미 있는 클래스를 인라인으로 재정의 -->
<style>
  .stat-card { ... }
  .key-insight { ... }
  .themeable-toc-link { ... }
</style>
```

**허용:** 해당 포스트에만 필요한 고유 컴포넌트 (`.timeline-box`, `.weapon-card` 등)는 인라인 `<style>`에 작성 가능.

### CSS 로드 순서 (정확히 이 순서 — CLAUDE.md 정본)

```html
<link rel="stylesheet" href="/css/theme-variables.css?v=AUTO">
<link rel="stylesheet" href="/styles/tailwind-build.css?v=AUTO">
<link rel="stylesheet" href="/styles/common-styles.css?v=AUTO">
```

> Tailwind utility → common-styles 커스텀 순서. common-styles가 나중에 로드되어야 Tailwind를 오버라이드 가능.

### 표준 클래스명

| 용도 | 표준 클래스 | ❌ 금지 |
|------|-----------|---------|
| 본문 텍스트 | `themeable-text` | `themeable-secondary` |
| 제목 | `themeable-heading` | `themeable-primary` |
| 보조 텍스트 | `themeable-muted` | 커스텀 색상 |
| 핵심 인사이트 | `key-insight` | `insight-box` |

### 색상·타이포그래피

- 색상 하드코딩 금지 → `themeable-*` classes 또는 CSS 변수 사용
- 허용 브랜드 색상: Orange `#F86825`, Teal `#14b8a6`, Blue `#3B82F6`
- 빨간색·임의 초록 등 비표준 색상 금지
- 한국어에 italic 금지 → `font-weight: 600` 사용
- 본문: 18px, line-height 2.1 (단락), 2.0 (목록)

## SEO 4계층 (HTML head)

```html
<title>[핵심 검색어로 시작하는 검색 결과 제목] | 페블러스</title>
<meta name="pb-search-keyword" content="[핵심 검색어]">
<meta name="pb-search-keyword-forms" content="[인정 표기1|인정 표기2]">  <!-- 선택 -->
<meta name="description" content="[150자 설명]">
<link rel="canonical" href="https://blog.pebblous.ai/[path]">
<meta property="og:title" content="[제목]">
<meta property="og:description" content="[설명]">
<meta property="og:image" content="https://blog.pebblous.ai/[path]image/index.png">
<meta property="og:url" content="https://blog.pebblous.ai/[path]">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="[제목]">
<meta name="twitter:description" content="[설명]">
<meta name="twitter:image" content="https://blog.pebblous.ai/[path]image/index.png">
```

**meta description 작성 기준 (⛔ 여기가 유일한 생성 지점 — 카드/사이드카 description은 이 값을 복사한다):**
- **보도기사의 리드 문단**처럼: 핵심 사실 → 왜 중요한가, 120-160자, 평서문 2-3문장
- 따옴표 인용·대조공식·인용+반전·미끼 금지 (`ko-style-standard.md` §4-2 유지 금지가 description에도 적용)
- 제목의 동격 재진술 금지 — 제목이 말한 사실에 **새 정보**(수치·출처·함의)를 더한다
- 끝맺음은 사실 서술로 — "~입니다/~합니다" 존댓말 유지, 광고 문구("확인하세요", "알아보세요") 금지

## 콘텐츠 원칙

- **Text-First**: 차트/카드/다이어그램 앞에 설명 단락이 먼저
- **글 끝**: 마지막 섹션의 분석이나 Editor's Note 로 끝낸다. 맺음 인사("읽어 주셔서 감사하다")·약속("다시 다룰 생각이다")·독자 부탁("나눠 주시면 좋겠다") 문단과 오른쪽 정렬 서명을 넣지 않는다 — 발행일·글쓴이는 머리말에 자동 표시된다. 한계 고지는 사실로 남긴다. 정본 `docs/ko-style-standard.md` §4-5 · 검사 `check-ko-prose.py` M3 (pb 1인칭 스토리만 예외)
- 섹션 구조: `<h2>` → `<h3>` (더 깊은 계층 금지)
- **h3 서브섹션 번호**: `<span class="sub-number-badge">1.1</span>제목` 형식 사용. number-badge(h2)와 시각 계층 통일.
  ```html
  <h3 class="text-xl font-semibold themeable-heading mb-4"><span class="sub-number-badge">1.1</span>서브섹션 제목</h3>
  ```
- 영어 아티클: publisher = "Pebblous Data Communication Team", "Reading time: ~Nmin"
- **종결체 (2026-09-05 확정)**: 본문 종결은 **해라체(~다)**. 합쇼체(~습니다/~입니다)·해요체 금지. 직접 인용문 안의 말투만 예외. 리드·본문·목록·캡션 모두.
  정본 [`docs/ko-style-standard.md`](../../../docs/ko-style-standard.md) §4-1. 검사는 `python3 tools/check-ko-prose.py <ko/index.html>` 의 R1 행
  (합쇼체+해요체 비율 10% 초과 = 위반). 발행 엔진의 ko-prose-gate 도 같은 자로 재어 넘으면 단독 exceed 로 기록한다.

## ⛔ AI 문체 예방 패턴 (2026-06-01 추가, 시리즈 5편 사후 검수 학습)

작성 단계에서 처음부터 피해야 할 패턴. **사후 검수에서 발견되어 5편 모두 약 50% em-dash
감소를 거친 케이스**. 작성 시점에서 의식하면 ko-prose-humanizer 단계가 가벼워진다.

자세한 정의: [`.claude/skills/ko-prose-humanizer/SKILL.md`](../ko-prose-humanizer/SKILL.md)

### 1. em-dash 동격 재진술 (T1) — 가장 빈번

⛔ `~다 — ~다` 패턴이 한 글에 20개 넘어가면 위험. 본문 1/500자 이상 유지.

| 안티 패턴 | 대안 |
|---|---|
| "결과는 abstract에 있다 — `verbatim`" | "결과는 abstract에 있다. 옮기면 다음과 같다. `verbatim`" |
| "—이 그 해석을 받쳐준다." | 인용 후 마침표로 닫고 다음 문장에서 풀이 |

### 2. 메타 예고문 (T4) — 글마다 0건 목표

다음 표현은 작성 시점에서 자제:
- "옮긴다 —", "옮겨 적어 본다", "한 줄로 옮기면 이렇다 —"
- "들여다 보자", "한 발 더 들어가면", "묶어 본다"
- "다음 표가 보여 준다", "다음 카드는 ~를 한눈에 보여 준다"

→ 예고 없이 바로 내용으로. 인용은 인용 자체로, 표는 표 자체로 말한다.

### 3. 자사 점프 (T11) — Exec Summary 마지막 단락 주의

Exec Summary 3단락(자사 연결 단락)이 분석의 **결론**으로 점프하면 카피 톤이 된다.

⛔ 작성 시점에서 피해야 할 표현:
- "페블러스는 이 공백을 정조준한다"
- "이번 글은 페블러스를 ~ 카테고리 리더로 격상한다"
- "AI 거버넌스 5부작의 마지막"
- "한국어 카테고리로 처음 선언하는 자산이 된다"
- "광고의 형태가 아니라 통찰의 형태로 그 자리를 적어 둔다" (메타 자기변호)

✅ 패턴: **Exec Summary는 분석으로 끝내고, 자사 연결은 별도 Editor's Note 카드로 분리**.
voice-edit/voices/default.md의 "본문 구조 패턴" 절 참조.

### 4. "본 보고서" 위키체 (T7)

⛔ "본 보고서는 ~을 분석한다" / "본 보고서가 인용한" / "본 보고서 §3 참조"
✅ "이 글은 ~을 본다" / "이 글이 인용한" / "§3 참조" (보고서 단어 없이)

5편 검수에서 한 글당 평균 8곳 발견. 작성 단계에서 처음부터 "이 글"로 통일하면
사후 검수가 불필요.

### 5. Stat Cards 4개 max (CLAUDE.md 정책)

⛔ 5개 만들고 싶어지면, 한 카드를 본문 단락으로 풀어 넣을 수 있는지부터 확인.
SkillOpt 케이스에서 5개 위반이 발생해 사후 정정 (5번째 카드 "2026-05-22 한미 동시일"을
§6 본문에 풀어 넣음).

### 6. "주요 수치" h3 — Stat Cards 위 도입문 표준

Stat Cards 위에 "한 결정문이 그은 좌표를 정량으로 풀어 두면 ..." 같은 메타 도입문 금지.

```html
<!-- 표준 -->
<h3 class="text-xl font-semibold themeable-heading mt-8 mb-3">주요 수치</h3>
<p class="themeable-text-secondary text-sm mb-3">출처: <a href="외부 링크">...</a></p>
<div class="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
  <!-- 4개 카드 -->
</div>
```

## ⚠️ 이중 불릿 버그 (자주 반복 — 반드시 준수)

`common-styles.css`가 `main ul { list-style-type: disc }` 자동 불릿을 붙인다.
`<li>` 안에 `•`를 하드코딩하면 불릿이 두 개 나온다.

```html
<!-- ❌ 이중 불릿 -->
<ul>
    <li>• 항목</li>
</ul>

<!-- ✅ 옵션 A: 하드코딩 불릿 + list-style:none -->
<ul style="list-style:none;margin-left:0;">
    <li>• 항목</li>
</ul>

<!-- ✅ 옵션 B: CSS 불릿만 사용 (• 제거) -->
<ul class="ml-6">
    <li>항목</li>
</ul>
```

또는 페블러스 표준 스타일 (teal 불릿):
```html
<ul class="space-y-3 mb-6">
    <li class="flex items-start gap-3">
        <span class="text-teal-400 mt-1">•</span>
        <span class="themeable-text leading-relaxed">항목</span>
    </li>
</ul>
```

완성 후 확인:
```bash
grep -n '<li>•\|<li> •' <파일>.html
# 결과가 있으면 해당 <ul>에 list-style:none 추가
```

### ⛔ EN OG 이미지 경로 검증 (bilingual 작성 시)

EN HTML을 KO에서 복사하여 만들 때, og:image/twitter:image 경로가 `/ko/image/`로 남는 실수가 반복된다.
EN HTML 생성 후 반드시 실행:
```bash
grep -n -E '(og:image|twitter:image|"image").*/ko/image/' [EN HTML 파일]  # → 0줄이어야 함. 있으면 /en/image/로 수정
```
본문 `<img>` 가 자체 생성 그림을 `../ko/image/` 로 참조하는 것은 정상이다(두 벌 복사 금지 — image-reinforce 스킬). 외부 그림은 원본 주소로 연결한다.

상세 HTML 전체 구조 → `references/html-conventions.md`
