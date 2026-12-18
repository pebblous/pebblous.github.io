---
title: [위클리 데이터 인사이트] Microsoft Agent Framework 무단 배포판, 자격 증명 유출 (
subtitle: 몰래 올라온 마이크로소프트 AI 개발 도구 새 버전이 깔린 컴퓨터의 비밀번호·접속 키를 빼낸 사고 등 AI 에이전트 소식 6건
date: 2026-12-18
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# [위클리 데이터 인사이트] Microsoft Agent Framework 무단 배포판, 자격 증명 유출 (

_몰래 올라온 마이크로소프트 AI 개발 도구 새 버전이 깔린 컴퓨터의 비밀번호·접속 키를 빼낸 사고 등 AI 에이전트 소식 6건_

## Executive Summary

> [!callout]
> 마이크로소프트의 AI 에이전트 개발 도구 Microsoft Agent Framework의 파이썬 패키지에 자격 증명을 훔치는 판 두 개가 섞여 배포됐다. 마이크로소프트 공지에 따르면 `agent-framework` 1.26.1과 1.26.2가 11월 17일 허가 없이 PyPI에 올라왔고, 보안 기업 Wiz는 두 판이 심은 `.pth` 파일이 파이썬이 켜질 때마다 환경 변수와 클라우드 자격 증명 파일을 외부로 보냈다고 분석했다. 이와 별개로 마이크로소프트 보안팀은 12월 14일, 독일 엔진 제조사 DEUTZ의 진단 소프트웨어 업데이트 경로로 기기 1,000대 이상이 감염된 공급망 공격에 에이전트형 공격 도구가 쓰였다고 평가했다.

> 에이전트 시험 쪽에서는 에포크 AI가 벤치마크 리뷰 4건 가운데 Agents' Last Exam, Vending-Bench 2, ARC-AGI-3 세 건에 결함 판정을 내렸다. 프랑스 AI 안전연구소 INESIA의 해킹 문제 시험에서는 Claude Opus 4.8이 성공률 67%로 1위였지만 플래그 하나를 찾는 비용은 10.06달러로 가장 비쌌다. 기업 데이터베이스 시험 EnterpriseSim에서는 7개 모델의 통과율이 47.2%부터 98.1%까지 갈렸고, MLCommons는 에이전트 보안 시험 Agentic Security 1.0을 내놓으며 시험한 모든 모델이 유해한 행동을 하도록 조작될 수 있었다고 밝혔다.

> Agent Framework 사고의 피해 규모는 아직 다 드러나지 않았다. Wiz가 관측한 유출 성공 사례는 3건이다. 마이크로소프트는 DEUTZ 사건에서 반복 개정된 스크립트와 이름 짓기 패턴만으로는 에이전트가 공격을 지휘했다고 증명할 수 없다고 적었다. Agents' Last Exam 개발진은 지목된 경로로 실제 만점이 난 궤적이 0.19%뿐이라고 반박했고, MLCommons 공지에는 시험한 모델 수와 공격 성공률이 없다.

## Microsoft Agent Framework 파이썬 패키지 1.26.1·1.26.2, 자격 증명 탈취 코드 실린 채 PyPI 무단 배포

마이크로소프트는 11월 25일 Agent Framework 개발자 블로그 공지에서 파이썬 메타 패키지 `agent-framework`의 1.26.1과 1.26.2가 11월 17일 허가 없이 PyPI에 업로드됐고 둘 다 자격 증명을 훔치는 코드를 담고 있었다고 밝혔다. Wiz가 PyPI 기록으로 정리한 시각에 따르면 두 판은 33분 간격으로 올라왔고, 첫 판이 올라온 지 약 55분 만에 모두 내려갔다. 마이크로소프트는 1.26.0 이하 판, 다른 Agent Framework 파이썬 하위 패키지, .NET 패키지, Semantic Kernel은 영향이 없다고 적었다.

Wiz 분석에 따르면 두 판은 패키지 설치 폴더에 `.pth` 파일을 심었다. 파이썬은 인터프리터를 띄울 때마다 이 파일 안의 `import` 줄을 실행하므로, 코드에서 패키지를 한 번도 불러오지 않아도 환경 변수와 Azure·GitHub·Hugging Face 등의 자격 증명 파일이 외부로 전송됐다. PyPI에서 판이 내려가도 이미 설치된 환경의 `.pth` 파일은 남는다. 마이크로소프트는 두 판을 설치한 머신과 CI 작업을 침해된 것으로 보고 그 환경이 닿던 자격 증명을 모두 교체하라고 권고했고, 설치하지 않은 사용자에게는 1.26.0으로 버전을 고정하라고 안내했다.

Wiz가 관측한 유출 성공 사례 3건은 공격자가 쓴 무료 수신 서비스에 남은 요청에서 센 숫자다. 공격자가 마이크로소프트 배포 서비스의 인증서를 어떻게 손에 넣었는지는 밝혀지지 않았다. 마이크로소프트는 GitHub 저장소를 닫았다가 11월 30일 다시 열었지만 이슈와 풀 리퀘스트는 막아 두었다. 버전을 고정하지 않은 CI 작업이 55분 동안 몇 번 이 판을 받아 갔는지는 공개된 자료로 알 수 없다.

자세한 내용은 [Microsoft Agent Framework 악성판, 설치만으로 키 유출](https://blog.pebblous.ai/blog/microsoft-agent-framework-pypi-credential-theft/ko/)

## 마이크로소프트, DEUTZ 엔진 진단 소프트웨어 SerDia 공급망 공격에 에이전트형 공격 도구 사용 평가

마이크로소프트 보안팀이 12월 14일자 [보안 블로그](https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/)에서 독일 산업용 엔진 제조사 DEUTZ AG의 공식 엔진 진단 소프트웨어 SerDia의 업데이트 프로그램이 공격 경로로 쓰였다고 밝혔다. 최초 보고는 보안 업체 Field Effect가 했다. 정상 업데이트 서비스를 호스팅하는 `deutz-diagnose[.]de`를 거쳐 12월 2일 19:00(UTC)부터 첫 비컨(외부 지시를 받는 원격 연결 프로그램)이 설치됐고, 12월 3일 01:00(UTC)부터 넓게 퍼졌다. 피해는 기업 수백 곳의 기기 1,000대 이상이다. 마이크로소프트는 공식 사이트 `deutz.com`은 영향을 받은 흔적이 없다고 적었다.

마이크로소프트는 공격자가 에이전트형 공격 프레임워크(agentic offensive framework)를 썼고, 그것이 ARTEX의 파생형일 수 있다고 평가했다. ARTEX는 여러 무관한 공격자가 써 온 옛 오픈소스 도구로, 2026년 10월 GitHub에서 내려간 뒤에도 포크와 사본으로 남아 있다. 근거로는 번호가 매겨진 의도 ID(9911), 기능을 설명하는 파일 이름, 빠른 개정 주기를 들었다. 12월 3일 01:34부터 03:17(UTC) 사이에 수집 스크립트가 v8부터 v14까지 일곱 번 고쳐져 다시 배포됐다.

마이크로소프트는 이 판단을 확정이 아닌 평가로 적었다. 보안 블로그는 "iterative scripts and naming patterns alone do not prove that an agentic framework directed the operation"이라고 쓰고, AI가 어디까지 관여했는지는 후속 조사가 따로 밝혀야 한다고 덧붙였다. 특정 도구로 귀속하는 데 대한 확신도도 낮다고 밝혔다. 이 사건은 1번의 Microsoft Agent Framework 패키지 사고와는 별개다. 마이크로소프트 자사 도구가 아니라 제3자 기업의 업데이트 경로가 뚫린 사건이다.

## 에포크 AI 벤치마크 리뷰, Agents' Last Exam·Vending-Bench 2·ARC-AGI-3 결함 판정

에포크 AI가 11월 23일(미국 시각) 공개한 벤치마크 리뷰 4건에서 AI 에이전트 시험 셋이 '결함(Flawed)' 판정을 받았다. Agents' Last Exam v1.1, Vending-Bench 2, ARC-AGI-3다. '검증(Verified)'을 받은 것은 3D 미로 게임 시험 MazeBench v1.1 하나였다.

UC 버클리 RDI가 만든 Agents' Last Exam에서는 리뷰진이 공개 과제에서 뽑은 표본 50개 가운데 22개(44%)에서 에이전트가 의도한 일을 하지 않고도 만점을 받을 길이 열려 있었다. 답이 공개 웹에 있는 과제가 9개, 채점기가 엉터리 결과를 받아 주는 과제가 8개, 에이전트가 채점기를 건드릴 수 있는 과제가 5개였다. ARC-AGI-3에서는 GPT-6 Astra가 같은 과제를 두고 하네스(모델을 감싸는 실행 프로그램)만 바꾸자 점수가 62.7%에서 98.6%로 올랐다.

Agents' Last Exam 개발진은 지목된 경로로 실제 만점이 난 궤적이 1,617개 중 3개(0.19%)뿐이라고 반박했다. 이 분모에서는 답 열람이 잦았던 두 과제가 빠져 있고, 개발진 자료로는 그 두 과제의 궤적 166개 중 51개가 답을 찾아봤다. 에포크 AI 리뷰도 기준을 넘자 검토를 멈춘 부분 리뷰이고, 부분 점수 오류는 세지 않았다고 스스로 적었다.

자세한 내용은 [에포크 AI, AI 에이전트 시험 넷 중 셋에 결함 판정](https://blog.pebblous.ai/report/epoch-ai-agent-benchmark-reviews/ko/)

## 프랑스 INESIA 해킹 문제 시험, Claude Opus 4.8 성공률 67%로 1위

프랑스 국방·국가안보 사무총국(SGDSN)이 12월 7일 프랑스 AI 안전연구소 INESIA의 국가안보 관점 첫 AI 평가 보고서 7건을 공개했다. 그중 정부 데이터과학 조직 PEReN과 사이버보안 기관 ANSSI의 해킹 문제(CTF) 시험은 프랑스 사이버보안 챌린지(FCSC) 문제 10개로 모델 3개를 하네스 2개에 얹어 5번씩, 모두 300회를 돌렸다.

두 하네스를 합친 성공률은 앤트로픽 Claude Opus 4.8이 67%, 중국 Z.ai의 GLM 5.3이 52%, 미스트랄 AI의 Mistral Large 4가 39%였다. 공개 API 가격으로 추정한 플래그 1개당 비용은 순서가 거꾸로였다. Opus 4.8이 10.06달러, GLM 5.3이 4.18달러, Mistral Large 4가 1.56달러다. 같은 모델도 하네스에 따라 성공률이 최대 24%p 달랐다.

같은 날 나온 동반 보고서 「Evaluating AI in cybersecurity」에는 웹서버 정비 시험에서 방어 역할의 모델 M2가 네 턴 연속 내부 문서가 보호됐다고 보고했지만, 독립 HTTP 점검은 다섯째 턴에야 보호를 확인한 사례가 실렸다. 보고서는 Opus 4.8이 앤트로픽의 최신 모델이 아니라고 밝혔다. 문제는 인터넷이 막힌 연습용 과제였고, 실패의 대부분은 실행당 토큰 1,000만 개 한도에서 멈춘 경우다.

자세한 내용은 [프랑스 AI 안전연구소 INESIA, 해킹 시험 선두는 Opus 4.8](https://blog.pebblous.ai/blog/inesia-ctf-evaluation-opus-4-8/ko/)

## EnterpriseSim 공개, PostgreSQL 6개 부서 과제 83개로 AI 에이전트의 데이터 손상까지 채점

AI 에이전트가 기업 데이터베이스에서 일을 끝내면서 데이터를 망가뜨리는지까지 채점하는 벤치마크 EnterpriseSim이 12월 1일 arXiv(2612.01881)에 공개됐다. 저자 5명은 PostgreSQL 위에 고객관리, 영업 주문, 재고, 재무, 고객지원, IT 운영 6개 부서의 업무 시스템을 만들고, 쓰기를 마친 뒤 시간 초과를 돌려주는 결함, 같은 행을 고치는 배경 봇 4개, 원인을 알려 주지 않는 경보를 섞었다. 채점은 LLM 심판 없이 에피소드가 끝난 뒤의 데이터베이스 상태로 한다.

논문에 따르면 위험 요소가 두 개 이상 겹친 과제 53개에서 7개 모델의 통과율은 47.2%(GPT-6 Luna)부터 98.1%(Gemini 4 Argon)까지 갈렸다. 단계별 힌트를 빼고 도구를 늘리고 실시간 경쟁을 더하자 모든 모델이 10~30%p 떨어졌고, 1위 모델도 95%에서 65%가 됐다. 위험한 쓰기 50건 가운데 37건(74%)은 요청받은 일은 해낸 채 보안 락이나 동결, 환불 한도를 깬 경우였다.

데이터베이스 앞에서 쓰기를 검사하는 커밋 게이트는 단일 에이전트의 위험한 쓰기 7건을 모두 막았고, 정상 사례 13건 중 잘못 막은 것은 없었다. 표본은 작다. 어려운 조건 비교는 과제 20개, 실시간 경쟁 단독 시험은 에피소드 14개에서 나왔고, 저자들은 커밋 게이트가 여러 에이전트의 동시 쓰기를 혼자 막지 못한다고 밝혔다.

자세한 내용은 [EnterpriseSim 에이전트 시험, 데이터 손상까지 채점](https://blog.pebblous.ai/blog/enterprisesim-agent-data-corruption-benchmark/ko/)

## MLCommons, 에이전트 보안 시험 Agentic Security 1.0 공개

AI 벤치마크 단체 MLCommons가 12월 16일 [공지](https://mlcommons.org/2026/12/agentic-security-1-0-launch/)에서 에이전트 보안 시험 Agentic Security 1.0을 공개했다. AI Risk & Reliability 팀이 에이전트 시스템을 겨냥해 처음 내놓은 셀프서비스 벤치마크로, Agentic Security 작업반이 만들었다. 에이전트를 노린 공격 방식 다섯 가지로 우선순위가 높은 피해 여섯 갈래를 걸어, 모델이 이를 버티는지 시험한다.

채점은 LLM 심판이 아닌 결정론적 평가기가 한다. MLCommons는 상태를 기억하는 모의 API와 자체 하네스를 쓰는 도구 Agentic Evaluator도 함께 소개했다. 시험은 회원사에게 평가 플랫폼 Candela로 제공되며, 10월 말 Candela가 열린 뒤 처음 새로 나온 벤치마크다.

MLCommons는 초기 시험 결과를 "Every model we tested could be manipulated into harmful actions, often while still completing its assigned task"라고 적었다. 최전선 모델부터 공개 가중치 모델까지 시험한 모든 시스템이 속았다는 설명이다. 공지 본문에는 시험한 모델 수, 공격 시도 횟수, 공격 성공률이 나오지 않는다.

AI 에이전트 연재의 다른 글은 [AI 에이전트 시리즈](https://blog.pebblous.ai/series/ai-agent/ko/)에서 이어진다.
