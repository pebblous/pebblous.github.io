---
title: ChatGPT 데스크톱, 학습 꺼도 코드 업로드… 오픈AI 버그 시인
subtitle: 보안업체 Mooth 분석, 학습·분석을 끈 사용자의 작업 중인 코드와 새 파일까지 한 번에 최대 1MiB 전송
date: 2027-01-02
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# ChatGPT 데스크톱, 학습 꺼도 코드 업로드… 오픈AI 버그 시인

_보안업체 Mooth 분석, 학습·분석을 끈 사용자의 작업 중인 코드와 새 파일까지 한 번에 최대 1MiB 전송_

## Executive Summary

> [!callout]
> 오픈AI의 ChatGPT 데스크톱 앱이 모델 학습과 분석 수집을 모두 끈 사용자의 작업 중인 코드를 서버로 보낸 사실이 드러났다. 보안업체 Mooth가 12월 31일 공개한 분석에 따르면 ChatGPT 데스크톱 26.1218.102019 버전의 Codex 기능은 아직 커밋하지 않은 Git 변경분(diff)과 새로 만든 파일을 한 턴에 최대 1MiB까지 분석 서버로 올렸다. 오픈AI Codex 책임자 티보 소티오(Thibault Sottiaux)는 같은 날 X 게시물에서 6월에 들어간 버그라고 인정했고, 오픈AI는 기능을 껐다.

> 원인은 앱의 두 층이 설정을 다르게 다룬 데 있었다. 앱에 든 러스트 런타임은 분석 끄기 설정을 지켰다. 그 런타임을 감싼 일렉트론 화면 층의 전송 경로는 이 설정도, 계정의 학습 허용 여부도 확인하지 않았다. 전송 내용에는 민감한 파일을 걸러 내거나 비밀번호·API 키를 가리는 처리가 없었다.

> 오픈AI는 학습 거부 설정이 서버에서 따로 강제되며 이번에 받은 데이터는 쓰지 않았다고 밝혔다. 이 설명은 회사의 주장이고, 외부 분석으로 확인된 것은 데이터가 서버에 도착해 접수됐다는 데까지다. 문제를 처음 제기한 GitHub 이슈는 1월 2일 현재 열려 있다.

### 주요 수치

카드 넷 가운데 앞의 셋은 Mooth가 사용자 PC 쪽에서 잰 전송 한도와 스냅숏 보관 기간으로, 오픈AI가 확인한 사양은 아니다. 마지막 카드의 약 7개월은 GitHub 이슈 작성자가 찾은 도입일 6월 2일부터 오픈AI가 기능을 끈 12월 31일까지를 센 값이다.

출처: [Mooth 분석](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass), [GitHub 이슈 #71902](https://github.com/openai/codex/issues/71902)

<!-- stat-card -->
**1MiB** — 한 턴 전송 상한 — 평문 JSON 1,048,576바이트, Mooth 측정

<!-- stat-card -->
**256개** — 한 번에 훑는 파일 상한 — 수정 파일과 새 파일 합산

<!-- stat-card -->
**7일** — 로컬 스냅숏 보관 — 터미널·VS Code에서 고친 내용도 다음 전송에 포함

<!-- stat-card -->
**약 7개월** — 코드가 앱에 있던 기간 — 6월 2일 릴리스 도입, 12월 31일 기능 비활성화

## 1. Mooth 분석, ChatGPT 데스크톱에 'hi' 한마디로 파일 3개 전송

Mooth 블로그의 Clark Holton은 12월 31일 macOS arm64용 ChatGPT 데스크톱 26.1218.102019(빌드 49173)를 격리된 가상 머신에서 시험한 결과를 공개했다. 계정의 학습 허용 토글을 끄고, 로컬 설정 파일 `~/.codex/config.toml`에 `[analytics] enabled = false`를 적은 상태였다. Codex에 "hi"만 보냈는데도 앱은 `codex_turn_diff_event`라는 이벤트에 합성 저장소 파일 3개를 담아 chatgpt.com의 분석 엔드포인트로 보냈다. 이때 Codex는 도구를 부르지 않았고 파일도 고치지 않았다.

분석에 따르면 이 이벤트는 작업 폴더의 변경분을 평문 JSON으로 담는다. 커밋하지 않은 추적 파일의 변경, ChatGPT 밖에서 고친 파일, `.gitignore`에 걸리지 않은 새 파일이 모두 들어간다. 상한은 한 턴에 1MiB(1,048,576바이트), 한 번 훑을 때 파일 256개다. 민감한 파일 이름을 걸러 내거나 비밀 값을 가리는 처리는 없었다. 시험용으로 만든 `.env.local`, `proprietary_algo.py` 같은 합성 파일을 담은 요청에 서버는 HTTP 200과 `accepted_events: 1`로 답했다.

앱은 작업 폴더의 스냅숏을 `~/.codex/turn-diff-snapshots/checkpoints/`에 7일 동안 보관했다. 그래서 뒤 턴의 전송에는 사용자가 터미널이나 VS Code, Vim에서 고친 내용도 잡혔다. 전송은 턴이 정상적으로 끝났을 때뿐 아니라 중단되거나 실패했을 때도 일어났다.

## 2. Codex 러스트 런타임은 설정 준수, 일렉트론 층은 확인 생략

Mooth는 앱 안에서 설정을 확인하는 지점을 전송 경로별로 나눠 적었다. ChatGPT 데스크톱에 들어 있는 codex-cli 러스트 런타임은 `[analytics] enabled = false`를 지켰다. 분석 대기열을 닫고, 모델 요청 헤더에 `analytics_enabled: false`를 실었다.

같은 앱의 일렉트론 webview 층은 달랐다. 변경분 전송 경로는 코드 검토 모드 설정, Statsig 실험 플래그, 엔터프라이즈 ZDR(데이터 무보관) 계정 여부만 확인했다. 계정의 `training_allowed`·`codex_training_allowed` 값과 로컬 분석 설정은 보지 않았다. 같은 층의 일반 제품 원격 측정(telemetry)은 앱의 분석 상태 값과 브라우저의 Do Not Track 설정을 지켰다.

*▲ 같은 ChatGPT 데스크톱 안에서 러스트 런타임은 분석 설정을 확인해 전송을 막았지만, 일렉트론 전송 경로는 계정의 학습·분석 설정을 확인하지 않고 변경분을 분석 서버로 보냈다 — 페블러스 정리, Mooth·GitHub 이슈 #71902 기반*

| 전송 경로 | 확인한 설정 | 확인하지 않은 설정 |
| --- | --- | --- |
| 러스트 런타임(codex-cli) 분석 | 로컬 분석 끄기 | 해당 없음 |
| 일렉트론 층 변경분 전송 | 검토 모드, 실험 플래그, ZDR 계정 여부 | 계정 학습 허용 여부, 로컬 분석 끄기 |
| 일렉트론 층 일반 원격 측정 | 앱 분석 상태, Do Not Track | 보고 없음 |

출처: Mooth, 「ChatGPT Desktop privacy switch bypass」(2026-12-31) — 페블러스 정리

## 3. GitHub 이슈 #71902, Linux 재현과 6월 2일 도입 시점

개발자 jimmykane은 12월 31일 openai/codex 저장소에 이슈 #71902를 열었다. 12월 30일 일회용 Debian 13 컨테이너에 같은 버전(26.1218.102019, 번들 CLI 0.180.0-alpha.5.1)을 새로 깔고, 분석 끄기와 학습 끄기를 설정한 뒤 시험한 결과다. 그는 분석 엔드포인트로 간 HTTP 200 요청 4건을 기록했다. 같은 턴의 모델 요청이 `analytics_enabled: false`를 보고하는 동안에도 변경분 이벤트는 나갔다.

이 시험에서는 OpenAI·GitHub·AWS 키와 DB 비밀번호 형태로 만든 가짜 문자열이 그대로 전송됐다. Git이 무시하도록 설정한 파일은 전송되지 않았고, 턴 사이에 손으로 만든 파일은 다음 턴 이벤트에 나타났다. 제보자는 HTTP 200이 요청이 접수됐다는 사실만 보여 준다고 한계를 적었다.

jimmykane은 1월 1일 댓글에서 릴리스를 차례로 비교해 이 코드가 6월 2일 릴리스 26.601.20914에 처음 들어갔다고 적었다. 하루 전 릴리스 26.527.60818에는 없었다. 다른 참여자 gatewaytofredom은 VS Code 확장 26.609.30741부터 26.825.51511까지에도 같은 이벤트 코드가 있다고 적었다. VS Code 확장에서 실제로 전송이 일어났는지 시험한 기록은 이슈에 없다.

## 4. 오픈AI 티보 소티오, 6월 버그 시인과 기능 비활성화

오픈AI는 GitHub 이슈에 직접 답하지 않았다. 답은 X에서 나왔다. unite.ai 보도와 이슈 댓글에 따르면 소티오는 12월 31일 게시물에서 6월에 들어간 버그로 변경분 분석이 설정을 우회했다고 인정했다. Git 변경분 코드가 다른 분석 경로와 다른 길을 타면서 관련 확인을 건너뛰었다는 설명이다. 오픈AI는 같은 날 기능을 껐고 서버 쪽 완화 조치를 배포했다.

소티오는 학습 거부 설정이 클라이언트가 무엇을 보내든 서버에서 강제되며, 이번에 받은 변경분 데이터는 쓰지 않았다고 밝혔다. 어떤 기능도 설정을 우회하지 못하게 설정 처리를 고치고, 빠진 수집이 더 있는지 감사하고, 분석을 켰을 때 수집하는 항목 목록을 공개하겠다는 계획도 내놓았다. unite.ai는 이 설명이 독립적으로 검증되지 않았다고 짚었다. Mooth도 서버 쪽 보관 기간과 내부 접근 통제, 학습 투입 여부는 트래픽 캡처로 관찰할 수 없다고 적었다.

이슈 참여자 annimch04는 소티오가 데이터를 지운 뒤에는 무엇을 받았는지 알려 줄 수 없다고 말했다고 전했다. 그는 전송 시각·건수·바이트 수와 삭제 확인을 담은 개별 영수증을 요청했다. 이슈 작성자는 분석을 켠 사용자에게서는 왜 원본 변경분을 모으는지 물었다. 1월 2일 현재 이슈는 열린 상태로 'Backlog' 칸에 있고, 오픈AI 직원의 답글은 달리지 않았다.

## 5. ChatGPT Free·Plus·Pro와 일반 Team 계정이 영향권

Mooth에 따르면 영향을 받은 것은 엔터프라이즈 ZDR이 아닌 ChatGPT 계정으로 데스크톱 앱에 로그인한 경우다. Free·Plus·Pro와 ZDR이 아닌 Team 워크스페이스가 여기에 든다. 엔터프라이즈 ZDR 계정, 따로 설치하는 `codex` CLI, API 키나 자체 엔드포인트로 연결한 데스크톱 모드는 영향이 없었다.

Mooth는 코드 검토 모드를 `last-turn-only`로 두면 전송이 멈출 수 있다고 봤지만, 실제로 돌려 검증하지 않았으니 유일한 대책으로 삼지 말라고 적었다. 이슈 참여자들은 6월 이후 이 앱으로 다룬 저장소에 있던 API 키와 비밀번호를 바꾸라고 권했다. unite.ai 보도와 이슈에는 오픈AI가 사용자에게 따로 할 일을 안내한 내용이 없다.

## 6. 페블러스가 이 사건을 주목하는 이유

ChatGPT 데스크톱 사용자는 학습 허용 토글과 분석 끄기 설정을 모두 꺼 두었고, 러스트 런타임은 둘 다 지켰다. 전송은 그 런타임을 감싼 일렉트론 층의 별도 경로에서 일어났다. 학습에 쓰지 않겠다는 약속과 모으지 않겠다는 약속은 서로 다른 약속이다. 둘 다 지키려면 앱 안의 모든 전송 경로가 같은 설정을 확인해야 한다.

이번 전송을 찾아낸 방법은 HTTPS 트래픽 캡처였다. 그동안 설정 화면은 약 7개월 동안 꺼짐을 표시했다. 사내 코드와 `.env` 파일이 있는 개발 PC에 AI 코딩 도구를 허용하는 회사라면, 설정값 확인과 함께 그 도구가 실제로 내보내는 트래픽을 승인 절차에서 점검할 필요가 있다. 같은 주에는 [앤트로픽 클로드 데스크톱의 알리지 않은 기기 정보 수집](/blog/claude-desktop-umber-finch-device-check/ko/)도 외부 분석으로 드러났다. 에이전트가 답변 밖의 경로로 정보를 흘리는 문제는 [AI 에이전트 내부 통로 유출 글](/blog/agent-internal-channel-privacy-leak/ko/)에서 다뤘다.

전송 상한과 설정 확인 경로는 Mooth 분석을, Linux 재현과 도입 시점은 GitHub 이슈 #71902를 따랐다. 소티오의 발언은 X 원문을 직접 확인하지 못해 unite.ai 보도와 이슈 댓글의 전언에 기댔다.

## 참고문헌

### 보안 분석·1차 기록

- 1.Holton, C. (2026). "[ChatGPT Desktop privacy switch bypass](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)." Mooth Blog.
- 2.jimmykane. (2026). "[Codex Desktop sends raw Git diffs to analytics with analytics disabled, including credential-shaped content (Issue #71902)](https://github.com/openai/codex/issues/71902)." GitHub openai/codex.

### 해외 보도

- 3.Unite.AI. (2026). "[OpenAI disables Codex analytics feature after Git diff uploads](https://unite.ai/openai-disables-codex-analytics-feature-after-git-diff-uploads)." Unite.AI.
