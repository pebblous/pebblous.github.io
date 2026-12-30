---
title: 수학자 델라비냐의 그래프 추측, AI 증명·반례 한 해 200건
subtitle: 프로그램이 만든 그래프 추측 527개에 올해 증명·반례 약 200건 도착, 예년에는 한 해 1~2건
date: 2026-12-31
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# 수학자 델라비냐의 그래프 추측, AI 증명·반례 한 해 200건

_프로그램이 만든 그래프 추측 527개에 올해 증명·반례 약 200건 도착, 예년에는 한 해 1~2건_

## Executive Summary

> [!callout]
> 수학자 에르멜린다 델라비냐(Ermelinda DeLaViña)가 관리하는 그래프 이론 추측 목록 'Written on the Wall II'에 2026년 한 해 약 200건의 증명과 반례가 들어왔다. 월스트리트저널(WSJ) 벤 코언(Ben Cohen) 기자가 12월 30일 보도했다. 예년에는 한 해 1~2건이었고, 늘어난 몫은 AI가 이끌었다고 WSJ는 전했다. 목록에 오른 추측 527개는 대부분 델라비냐가 만든 프로그램 Graffiti.pc가 자동으로 내놓은 것이다.

> 풀이가 늘면서 확인 방식도 바뀌었다. 상당수 풀이는 증명 검사 언어 Lean 4의 코드와 함께 제출됐고, 구글 딥마인드의 공개 저장소 formal-conjectures는 컴퓨터 검사 통과를 근거로 해결 여부를 기록한다. 추측 61의 경우 OpenAI의 GPT-6.2 Astra 코딩 에이전트가 사람이 쓴 증명 코드 없이 약 1,290줄짜리 Lean 증명을 냈다. 증명을 올린 저장소는 사람의 손 검토 대신 Lean 검사를 근거로 내세웠다.

> Lean이 확인하는 것은 증명이 주어진 명제를 논리적으로 따르는지까지다. 추측 322는 형식 판본으로 옮기는 과정에서 여집합 기호 하나가 빠졌고, 빠진 판본이 Lean으로 증명됐다. 2007년 목록에 적힌 원래 추측과는 다른 문제라는 정정 논문이 나왔다. 200건에는 반례도 많이 섞여 있어, 참으로 확인된 추측은 이보다 적다. WSJ 원문은 유료 구독 벽에 막혀, 델라비냐의 목록 페이지는 접속 실패로 직접 확인하지 못했다.

아래 네 숫자는 풀이가 늘어난 폭, 목록의 크기, AI가 혼자 쓴 증명의 분량, 그리고 검사가 잡지 못한 오류의 크기다.

<!-- stat-card -->
**약 200건** — 2026년 증명·반례 — 예년에는 한 해 1~2건 (WSJ)

<!-- stat-card -->
**527개** — 목록의 추측 — 대부분 프로그램 Graffiti.pc가 생성

<!-- stat-card -->
**약 1,290줄** — 추측 61 Lean 증명 — AI 에이전트 작성, 사람의 증명 코드 0줄

<!-- stat-card -->
**기호 1개** — 추측 322 전사 오류 — 여집합이 빠진 판본이 증명됨

## 1. 델라비냐의 Written on the Wall II, 한 해 1~2건에서 약 200건으로

테크밈(Techmeme)이 정리한 WSJ 기사 요지에 따르면 델라비냐는 500개가 넘는 그래프 이론 추측 모음에 대해 2026년 약 200건의 증명을 받았다. 그 전에는 한 해 한두 건이었고, 증가는 AI가 이끌었다. 그래프 이론은 점과 선으로 이뤄진 연결 구조를 다루는 수학 분야이고, 추측은 참으로 보이지만 아직 증명되지 않은 명제다.

델라비냐는 휴스턴대 다운타운(University of Houston–Downtown)의 컴퓨터·수학과학과 교수다. 1997년 휴스턴대에서 시미온 파이틀로비치(Siemion Fajtlowicz)의 지도로 박사 학위를 받았고, 그래프 이론 추측을 자동으로 만드는 프로그램 Graffiti 작업에 함께했다. Graffiti.pc는 그 뒤를 이어 델라비냐가 만든 프로그램이다. 그래프의 여러 수치(독립수·지름·둘레 같은 값) 사이에 성립할 법한 부등식을 찾아 추측으로 내놓는다. 이 추측들을 모은 목록이 Written on the Wall II이고, 휴스턴대 다운타운 서버에 공개돼 있다. 목록에 적힌 추측 322의 날짜는 2007년 3월 4일이다.

경제 매체 FourWeekMBA는 WSJ 원문을 읽지 못했다고 밝히고, 대신 목록의 해결 표시를 직접 셌다. 2016년 10월 11일부터 2026년 7월 23일까지 미해결에서 해결로 바뀐 추측은 5개였다. 7월 23일부터 26일까지 사흘 사이에는 6개가 바뀌었고, 그중 셋에는 AI의 도움을 받았다는 메모가 붙었다. 7월 26일 기준 미해결 추측은 224개로 전체의 42.5%였다. 옛 속도라면 200건은 100~200년 걸릴 분량이라고 이 매체는 계산했다.

프로그램이 내놓은 추측을 이번에는 AI가 풀고 있는 셈이다. 풀이가 한 해 한두 건일 때는 사람이 하나씩 읽어 확인해도 속도가 맞았다. 한 해 200건이면 읽는 쪽이 따라가지 못한다. 그래서 올해 풀이가 어떤 형태로 제출됐고 무엇으로 확인됐는지를 따로 볼 필요가 있다.

## 2. 추측 61·194·141~143, 풀이는 Lean 코드로 제출

올해 들어온 풀이의 상당수는 Lean 4 코드를 함께 달고 있다. Lean은 수학 명제와 증명을 프로그램처럼 적으면 컴퓨터가 증명의 모든 단계가 규칙을 지키는지 검사하는 언어다. 검사를 통과한 증명은 사람이 한 줄씩 읽지 않아도 논리적 빈틈이 없다고 볼 수 있다.

이 풀이들이 모이는 곳이 구글 딥마인드의 공개 저장소 formal-conjectures다. 딥마인드 연구진이 5월 arXiv에 공개한 논문(11월 개정)에 따르면 저장소에는 Lean 4로 옮긴 수학 명제 7,559개가 있고, 그중 1,642개는 해법이 알려지지 않은 연구 추측이다. 이 논문은 NeurIPS 2026 데이터셋·벤치마크 트랙에 채택됐다. Written on the Wall II 추측들도 'WrittenOnTheWallII'라는 이름으로 이 저장소에 하나씩 올라가 있다.

아래 표의 다섯 줄 가운데 증명은 두 줄이고 나머지 세 줄은 반례다. 추측 141·142·143은 그래프 안에서 찾을 수 있는 가장 큰 나무(유도 트리)의 크기에 관한 명제로, 알퍼 페루둔(Alper Ferudun)이 8월 arXiv 논문에서 세 개를 한꺼번에 증명했다. 추측 184와 185는 꼭짓점 42개짜리 그래프 하나가 두 명제를 동시에 깨뜨렸고, 추측 319를 비롯한 다섯 개는 서로 다른 프로그래밍 언어로 따로 계산해 거짓임을 확인했다. 반례 쪽은 검사기를 둘 이상 겹쳐 쓴 경우가 많다.

논문과 저장소 기록으로 확인한 주요 사례는 다음과 같다.

| 추측 | 결과 | 검증 방식 |
| --- | --- | --- |
| 61 | 증명 (11월 25~26일, GPT-6.2 Astra 에이전트) | Lean 4 약 1,290줄, 사람 손 검토·동료 심사 없음 |
| 194 | 반례 (무한히 많은 그래프 가족) | Lean 4 정리 하나로 가족 전체 검사, 8월 7일 저장소 반영 |
| 141·142·143 | 증명 (8월 arXiv 논문) | 세 명제 모두 Lean 4 증명 동봉 |
| 184·185 | 반례 (꼭짓점 42개짜리 그래프 하나) | Lean 4와 별도 검사기 Nanoda로 이중 확인 |
| 319·352·358·359·427 | 다섯 개 모두 거짓 | C·Python·Julia·Lean 4로 따로 계산 확인 |

### 2.1. 추측 61, GPT-6.2 Astra 에이전트가 증명 코드 전부 작성

추측 61은 그래프에서 고를 수 있는 가장 큰 숲(고리가 없는 부분 그래프)의 크기가 '잉여(residue)'라는 값에 지름의 3분의 1을 올림한 값을 더한 것 이상이라는 명제다. 깃허브 저장소 wowii61-lean의 설명에 따르면 OpenAI의 GPT-6.2 Astra가 코딩 에이전트로 동작하며 11월 25~26일 증명을 찾고 Lean으로 옮겼다. 사람이 쓴 증명 코드는 없다. 같은 저장소는 사람이 읽을 수 있게 쓴 증명문이 손으로 검토되거나 동료 심사를 거치지 않았으며 Lean 검사가 근거라고 적었다.

formal-conjectures에 이 증명을 올린 풀 리퀘스트(#8310)는 증명을 앤트로픽의 Claude가 따로 다시 검사했다고 밝혔고, 12월 10일 병합됐다. 그보다 앞서 다른 풀 리퀘스트가 추측 61을 해결로 표시한 상태였다. 8월에는 일반적인 경우를 미해결로 남긴 부분 결과 논문이 따로 나와 있었다.

### 2.2. 추측 194, 무한 반례 가족을 Lean 정리 하나로 검사

추측 194는 독립수에 관한 어떤 부등식을 만족하는 연결 그래프에는 모든 점을 한 번씩 지나는 경로(해밀턴 경로)가 있다는 명제다. 캐머런 빌리(Cameron Beeley)는 9월 15일 arXiv에 올린 논문에서 매개변수 네 개로 정해지는 반례 가족을 제시했다. 그중 매개변수 두 개짜리 하위 가족은 부등식을 등호로 만족하면서도 해밀턴 경로가 없고, 무한히 많은 이 가족 전체를 Lean 4의 정리 하나로 검사했다. 가장 작은 반례는 꼭짓점 18개다. 빌리는 생성형 AI 사용을 논문에 밝혔고, 저장소 반영은 8월 7일 풀 리퀘스트 4542로 이뤄졌다.

## 3. 추측 322, 여집합 기호 하나 빠진 형식 판본에 Lean 증명

추측 322는 2007년 3월 4일자로 목록에 올랐다. 꼭짓점이 다섯 개 이상인 연결 그래프 G에서, G의 여집합(원래 연결된 점끼리는 끊고 끊긴 점끼리는 이은 그래프, Gc)의 '최대 국소 독립수'가 1 이하이면 G는 '균일 완전 지배(well totally dominated)' 그래프라는 명제다. 균일 완전 지배란, 그래프의 모든 점이 집합 안에 이웃을 하나 이상 두도록 고른 점 집합 가운데 더 줄일 수 없는 것들이 모두 같은 크기라는 성질이다. 여집합에 건 이 조건은 G가 완전 다분 그래프라는 말과 같다.

요나스 게벤도르퍼(Jonas Gebendorfer)는 7월 리서치게이트에 낸 논문에서 formal-conjectures의 형식 판본이 이 여집합을 빠뜨렸다고 보고했다. 조건을 G 자신에 걸면 연결 그래프는 모든 점이 서로 이어진 완전 그래프가 되고, 이 판본도 참이다. 다만 목록에 보관된 추측 322와는 다른 명제다. 게벤도르퍼는 꼭짓점 7개까지 모든 그래프를 확인한 뒤, 형식 판본에 여집합을 넣고 '미해결' 표시를 다시 판단하라고 제안했다.

여집합이 빠진 판본은 이미 Lean으로 증명돼 있었다. 수학 문제 기록 사이트 VibeMathed는 하모닉(Harmonic)의 증명 AI Aristotle이 이 판본을 Lean으로 증명했다고 적었고, 추측을 해결로 표시하는 풀 리퀘스트는 아직 병합되지 않은 상태라고 기록했다. Lean 검사는 증명이 주어진 명제를 따르는지만 본다. 주어진 명제가 원래 추측과 같은지는 사람이 원문과 대조해야 확인된다.

아래 도식은 이 과정을 세 상자로 나눠 그렸다. 왼쪽이 목록에 적힌 원래 추측, 가운데가 저장소에 옮겨 적은 형식 판본, 오른쪽이 검사를 통과한 증명이다. 왼쪽에서 가운데로 넘어가며 여집합 표시 ᶜ가 떨어졌고, Lean이 확인한 구간은 가운데에서 오른쪽까지다. 왼쪽과 가운데가 같은 명제인지는 검사 범위 밖에 있다.

*▲ 페블러스 원본 도식 — 추측 322의 원래 명제와 형식 판본의 차이 (게벤도르퍼 논문·VibeMathed 기록 기준)*

## 4. 페블러스가 델라비냐 목록을 주목하는 이유

수학에는 Lean처럼 결과가 맞는지 기계로 확인하는 도구가 있다. AI가 만드는 문서 요약, 데이터 라벨, 업무 판단 대부분에는 그런 도구가 없다. 델라비냐 목록에서 200건이 기록될 수 있었던 것도 사람이 읽는 속도를 검사기가 대신했기 때문이다. 페블러스는 검사기가 없는 분야일수록 AI 결과를 믿을 근거를 데이터 쪽에서 따로 마련해야 한다고 본다.

검사기가 있는 수학에서도 추측 322의 오류는 문제를 옮겨 적는 단계에서 생겼다. 원본 목록과 기계가 읽는 사본이 일치하는지는 Lean이 확인하지 않는다. 추측 184·185의 반례를 두 검사기로 확인하고, 추측 319 등 다섯 개를 네 가지 언어로 따로 계산한 사례는 결과 쪽 교차 확인이다. 입력 쪽, 곧 원본과 사본의 대조는 여전히 사람이 원문을 다시 읽어야 하는 일로 남아 있다.

확인하지 못한 점도 적는다. WSJ 원문은 유료 구독 벽에 막혀 테크밈 요약과 2차 보도로 확인했다. 델라비냐의 목록 페이지는 접속이 되지 않아, 목록의 해결 표시와 추측 문안은 FourWeekMBA 집계와 논문·저장소 기록에 기댔다. 7월 사흘 사이 6건이라는 수치는 WSJ가 아니라 FourWeekMBA가 직접 센 값이다.

## 참고문헌

### 보도와 목록

- 1.Cohen, B. (2026). The Wall Street Journal, Dec. 30, 2026. 요약: "[Math professor Ermelinda DeLaViña received ~200 proofs for her collection of 500+ graph theory conjectures in 2026](https://www.techmeme.com/261230/p14)." Techmeme.
- 2.FourWeekMBA. (2026). "[With AI, a Math Professor Got 200 Proofs in 2026, Not 1 or 2](https://fourweekmba.com/ai-math-professor-delavina-200-proofs-2026-graph-theory-conjectures/)."
- 3.DeLaViña, E. "[Written on the Wall II](http://cms.dt.uh.edu/faculty/delavinae/research/wowII/list.htm)." University of Houston–Downtown.

### 논문

- 4.Beeley, C. (2026). "[Lean-Certified Infinite Counterexamples to Written on the Wall II Conjecture 194](https://arxiv.org/abs/2609.19195)." arXiv:2609.19195.
- 5.Ferudun, A. (2026). "[Three Graffiti.pc Conjectures on Largest Induced Trees: Proofs of Conjectures 141, 142, and 143](https://arxiv.org/abs/2608.01396)." arXiv:2608.01396.
- 6.Firsching, M., et al. (2026). "[Formal Conjectures: An Open and Evolving Benchmark for Verified Discovery in Mathematics](https://arxiv.org/abs/2605.13171)." arXiv:2605.13171.
- 7.Gebendorfer, J. (2026). "[Written on the Wall II Conjecture 322: An Explicit Derivation and a Transcription Correction](https://www.researchgate.net/publication/410896646_Written_on_the_Wall_II_Conjecture_322_An_Explicit_Derivation_and_a_Transcription_Correction)." ResearchGate.

### 저장소와 기록

- 8.Sann2810. "[wowii61-lean: Lean 4 proof of Written on the Wall II Conjecture 61](https://github.com/Sann2810/wowii61-lean)." GitHub.
- 9.google-deepmind/formal-conjectures. "[Pull Request #8310: mark conjecture 61 as solved](https://github.com/google-deepmind/formal-conjectures/pull/8310)." GitHub.
- 10.VibeMathed. "[Written on the Wall II, Graph Conjecture 322](https://vibemathed.com/problem/wowii-graph-conjecture-322)."
- 11.Zenodo. (2026). "[A common family of counterexamples to Graffiti.pc Conjectures 184 and 185](https://zenodo.org/records/24659187)."
- 12.creelie. "[eCY](https://github.com/creelie/eCY)." GitHub.
