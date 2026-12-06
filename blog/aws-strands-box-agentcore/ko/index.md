---
title: AI 에이전트 문지기 Strands Box, 검사 밖 경로 여럿
subtitle: AWS가 시험 지원하는 도구로, 에이전트의 파일·명령·인터넷 요청을 규칙과 대조해 막지만 연결된 저장소 안은 검사하지 않는다
date: 2026-12-07
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# AI 에이전트 문지기 Strands Box, 검사 밖 경로 여럿

_AWS가 시험 지원하는 도구로, 에이전트의 파일·명령·인터넷 요청을 규칙과 대조해 막지만 연결된 저장소 안은 검사하지 않는다_

## Executive Summary

> [!callout]
> AWS가 12월 1일 Amazon Bedrock AgentCore Runtime에서 오픈소스 에이전트 샌드박스 Strands Box를 돌릴 수 있게 했다. AWS 발표문에 따르면 Strands Box는 에이전트가 여는 파일 경로, 실행하는 명령, 보내는 HTTP 요청, 부르는 MCP 도구를 하나씩 정책과 대조하고, 허용 목록에 없는 요청은 거부한다. AgentCore 개발자 문서는 이 기능을 프리뷰로 표기한다.

> 정책은 AWS가 만든 오픈소스 정책 언어 Dogwood로 쓴다. Strands 블로그가 든 예에서 고객 상담 에이전트는 같은 주문의 자격 확인 응답이 최근 300초 안에 없으면 교체품 발송을 요청할 수 없다. API 키와 토큰은 게이트웨이가 허용된 요청에만 넣어 주고, 에이전트는 자리표시 값만 본다. 허용과 거부 판정은 모두 CloudWatch Logs에 남는다.

> 확인이 필요한 점도 있다. AWS는 발표 다음 날 macOS판 Strands Box의 경로 검사 허점을 보안 공지(CVE-2026-141517)로 알렸고, 0.2.0에서 고쳤다. Strands Box 공식 Limitations 문서는 정책이 Box의 셸과 Python이 하는 일만 판정한다고 적고, AgentCore 문서는 세션에 붙인 저장소 안의 파일 접근에는 정책이 적용되지 않는다고 밝힌다.

## AgentCore Runtime, Strands Box 에이전트를 CLI 몇 줄로 배포

AWS는 12월 1일 What's New 공지에서 AgentCore Runtime이 Strands Box를 지원한다고 밝혔다. 공지에 따르면 그전에는 Strands Box를 클라우드에서 돌리려면 사용자가 직접 패키징하고 AWS 자원을 손으로 구성해야 했다. 이제는 AgentCore CLI가 처음부터 Box 안에서 도는 프로젝트를 만들고, 운영 환경과 같은 정책으로 로컬에서 시험하게 하고, 명령 몇 개로 배포한다.

AgentCore 시작 가이드가 보여 주는 흐름은 짧다. `agentcore create`에 `agent-python-strands-box-container` 템플릿을 주면 CLI가 Box 프로필 파일(`.box/agent/local/profile.toml`)과 정책 파일, 에이전트 전용 게이트웨이 `agent-box-egress`를 만든다. `agentcore dev`로 로컬에서 돌리고 `agentcore build`와 `agentcore deploy`로 올린다. 가이드는 인프라 코드를 직접 쓸 필요가 없다고 적는다.

가이드의 예제에서 에이전트는 `api.github.com`을 부르다가 `403 Forbidden`으로 막힌다. 프로필에 그 주소를 허용하는 규칙이 없어서다. 프로필 끝에 아래 두 줄을 더하고 다시 빌드하면 같은 요청이 통과한다. 가이드는 에이전트가 닿을 주소를 프로필에만 적는다고 설명한다.

```
[egress.github]
destinations = ["api.github.com"]
```

이 두 줄은 빌드 때 인프라 설정으로 옮겨진다. 가이드에 따르면 `agentcore build`는 허용한 주소마다 Box 게이트웨이에 대상(target)을 하나씩 더하고, 이 예에서는 `egress-github`라는 대상이 생긴다. 가이드는 게이트웨이를 직접 고치지 말고, 주소를 더하거나 빼려면 프로필을 고친 뒤 다시 빌드하라고 안내한다. 허용 범위를 바꾸는 길이 프로필 하나로 정해진다.

AgentCore 위에서 각 세션은 자기 마이크로VM에서 돈다. AWS 공지는 Strands Box가 그 안에서 다시 한 겹 검사를 한다고 설명한다. 인터넷 경로 자체를 끊어야 하는 배포라면 프로젝트를 만들 때 `--containment private-vpc`를 붙인다. 이때 런타임은 인터넷 게이트웨이도 NAT 게이트웨이도 없는 VPC에 놓인다. 가이드는 컨테이너 런타임 기준으로 이 VPC가 켜져 있는 동안 한 달 약 88달러가 든다는 CLI 추정치를 예로 든다.

### 1.1. 직전 이력을 보는 Dogwood 규칙, 300초 자격 확인 조건

Strands Box의 정책은 단순한 허용 목록에서 그치지 않는다. AWS 공지는 Box가 요청을 검사할 때 "에이전트가 이미 한 일"까지 함께 본다고 적었다. Strands Agents 블로그는 11월 5일 Linux 지원을 알리는 글에서 이런 규칙 두 개를 예로 들었다.

첫째는 고객 상담 에이전트다. 에이전트가 `orders.example.com`의 `/orders/*/replacement`로 교체품 발송 요청(POST)을 보내려면, 최근 5분 안에 같은 주문의 자격 확인 요청이 성공 응답을 받았어야 한다. 정책 파일에서는 `formerly within 300s`라는 시간 조건이 이 일을 한다. 규칙은 경로까지 맞춰 보기 때문에(`input.path: context.input.path`) 다른 주문의 확인으로는 조건을 채울 수 없다.

```
unless temporal {
    formerly within 300s (
        Box::Action::"http:request"::response{
        …
```

출처: Strands Agents 블로그(2026-11-05) `policy.dw` 예시의 앞부분. 생략한 부분은 원문 참조.
