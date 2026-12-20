---
title: OpenAI Agents SDK 1.0 알파, 기본 엔진은 Codex로 교체
subtitle: 4주 동안 시험판 일곱 개가 나왔고, AI 답을 꺼내는 코드 이름이 바뀌었으며 모델을 10번까지만 부르던 제한도 사라졌다
date: 2026-12-21
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# OpenAI Agents SDK 1.0 알파, 기본 엔진은 Codex로 교체

_4주 동안 시험판 일곱 개가 나왔고, AI 답을 꺼내는 코드 이름이 바뀌었으며 모델을 10번까지만 부르던 제한도 사라졌다_

## Executive Summary

> [!callout]
> 오픈AI의 에이전트 개발 도구 OpenAI Agents SDK가 1.0 알파에서 기본 실행 엔진을 코딩 에이전트 Codex로 바꿨다. GitHub 릴리스 노트에 따르면 12월 2일 나온 alpha.3부터 `from openai_agents import Agent, Runner`는 Codex를 고르고, 기존 파이썬 실행 루프는 `openai_agents.classic` 모듈로 옮겨졌다. 오픈AI는 11월 20일 alpha.1부터 12월 14일 alpha.7까지 4주 동안 시험판 일곱 개를 냈다.

> alpha.3 릴리스 노트는 이 판이 Codex CLI와 같은 에이전트 루프를 파이썬 프로세스 안에서 돌린다고 설명한다. 설치 파일(wheel)에 Codex 엔진이 컴파일돼 들어 있고, 도구와 접근 확인, 승인, 저장은 애플리케이션이 맡는다. 결과 텍스트를 읽는 이름도 Classic의 `result.final_output`에서 `result.output_text`로 바뀌었다. 12월 9일 alpha.6은 모델 호출 기본 한도 10회를 없앴다.

> 안정판은 여전히 0.x다. 12월 18일 v0.28.0이 PyPI에 나왔고, 1.0 알파는 GitHub 릴리스로만 배포돼 PyPI에 올라가지 않았다. 두 판이 같은 배포 이름 `openai-agents`를 쓰기 때문에 오픈AI는 v1을 별도 가상환경에 설치하라고 안내한다. 오픈AI의 이전 안내서(MIGRATION.md)는 기존 대화는 호환성을 확인할 때까지 원래 SDK 판과 루프에서 이어 가고, 세션 ID마다 SDK 판과 루프를 기록하라고 권한다.

## OpenAI Agents SDK 1.0 알파, 4주 동안 시험판 일곱 개

오픈AI는 1.0 알파를 [openai/openai-agents-python 저장소의 GitHub 릴리스](https://github.com/openai/openai-agents-python/releases)로 냈다. 11월 20일 나온 [alpha.1](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.1)은 Codex를 고를 수 있는 모델 공급자로 추가했다. 실행할 때 `RunConfig(model_provider=CodexProvider())`를 넘겨야 Codex가 쓰였고, 넘기지 않으면 기존 방식 그대로 돌았다.

alpha.1 노트에 따르면 설치 파일에는 수정하지 않은 Codex Core `rust-v0.166.0`이 PyO3로 들어갔다. PyO3는 Rust 코드를 파이썬에서 부르게 해 주는 도구다. 오픈AI는 이렇게 Core를 직접 부르면 `codex app-server`를 따로 띄우고 JSON-RPC로 주고받는 단계가 없어진다고 적었다. 이 판 앞에는 11월 16일의 `v0.24.0-alpha.8` 같은 별도 미리보기 판이 있었고, alpha.1 노트는 그 사용자에게 옮겨 오는 방법을 따로 안내했다.

일곱 판의 날짜와 주요 변경은 다음과 같다. 날짜는 GitHub 릴리스 발행일(UTC)이다.

| 판 | 날짜 | 주요 변경 (릴리스 노트 기준) |
| --- | --- | --- |
| alpha.1 | 11월 20일 | Codex를 골라 쓰는 모델 공급자(`CodexProvider`)로 추가. Codex Core `rust-v0.166.0` 내장 |
| alpha.2 | 11월 23일 | 여러 작업 서버에 걸친 대화·승인 대기 재개. 저장 형식이 바뀌어 읽는 쪽부터 올리라고 안내 |
| alpha.3 | 12월 2일 | `openai_agents`의 `Agent`·`Runner`가 Codex를 기본 선택. 옛 루프는 `openai_agents.classic`으로 이동 |
| alpha.4 | 12월 4일 | 사용자가 준 지시문이 Codex 기본 프롬프트를 대체. Codex 쪽 `Runner`는 사용 중단 예고, `agent.run()`으로 이동 |
| alpha.5 | 12월 7일 | 샌드박스 환경 변수 상속 설정, 가드레일·작업 넘김(handoff) 추가 |
| alpha.6 | 12월 9일 | 모델 호출 기본 한도 10회 삭제(`max_turns=None`). Guardian을 켠 에이전트의 MCP 도구 호출 전수 검토. 에이전트별 모델 공급자 선택 |
| alpha.7 | 12월 14일 | 명령 재시도마다 승인을 다시 요청. MCP 응답의 출력 스키마 검사. 실험용 Temporal 어댑터 |

판마다 노트 머리에 업그레이드 주의 사항이 붙었다. alpha.6 노트는 호출 한도 삭제를 "Breaking change in v1"로, alpha.7 노트는 명령 승인 변경을 "Breaking behavior for existing apps"로 표시했다.

저장 형식도 판 사이에서 바뀌었다. [alpha.2 노트](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.2)에 따르면 이 판은 alpha.1의 실행 상태 스냅샷(`RunState` 스키마 1.22)을 읽지만 저장은 늘 스키마 1.24로 하고, alpha.1은 새 스냅샷을 읽지 못한다. 노트가 머리에 "체크포인트를 읽는 쪽을 쓰는 쪽보다 먼저 올리라"고 적은 이유다. 순서를 거꾸로 하면 옛 판으로 남은 작업 서버가 새 판이 저장한 대화를 이어받지 못한다.

## alpha.3부터 Agent·Runner는 Codex, 옛 루프는 openai_agents.classic

기본값이 바뀐 판은 12월 2일의 [alpha.3](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.3)이다. 노트 첫 줄은 "Codex 하네스로 파이썬 에이전트를 만든다"이고, 이 판이 "Codex CLI와 같은 에이전트 루프를 파이썬 프로세스 안에서 돌린다"고 설명한다. Codex CLI는 오픈AI가 터미널용으로 내놓은 코딩 에이전트다. 같은 노트는 도구, 접근 확인, 승인, 저장을 애플리케이션이 맡는다고 적었다.

불러오는 이름도 바뀌었다. v0는 `from agents import ...`로 불렀고, v1은 `openai_agents`로 시작한다. alpha.3 노트는 이 판에 `agents` 별칭도, 최상위에서 공급자를 고르는 스위치도 없다고 밝혔다. 기존 파이썬 루프를 계속 쓰려면 `openai_agents.classic`에서 불러야 한다. 음성(Voice)과 LiteLLM·AnyLLM 같은 다른 회사 모델 연결 어댑터도 Classic에 남았고, 실시간 음성 대화는 `openai_agents.realtime`으로 갈라졌다.

12월 4일 alpha.4는 Codex 쪽 `Runner` 호출을 사용 중단 대상으로 돌리고 `agent.run()`을 쓰라고 안내했다. 같은 판부터 에이전트에 지시문(instructions)을 주면 Codex 기본 프롬프트가 그 지시문으로 대체된다. alpha.3처럼 기본 프롬프트 뒤에 붙이려면 `instructions_mode="codex"`를 지정해야 한다.

모델을 고르는 방식은 alpha.6에서 넓어졌다. 노트에 따르면 `openai_agents.codex`에서 Responses API, Chat Completions, 앱이 직접 만든 콜백, 로컬 ChatGPT 로그인용 공급자 네 가지를 불러 에이전트마다 지정할 수 있다. 이전 안내서는 Codex가 "모델 ID를 받아 자체 요청을 보낸다"고 적고, 파이썬 모델 어댑터는 Classic 아래에서 쓰라고 안내한다.

배포 이름은 그대로다. v0와 v1 모두 PyPI 배포 이름 `openai-agents`를 쓴다. alpha.3 노트는 배포 이름만으로 버전을 고정하지 않고 설치하면 v0가 깔릴 수 있다고 적었고, alpha.4와 alpha.5 노트는 v0를 별도 가상환경에 두라고 안내했다.
