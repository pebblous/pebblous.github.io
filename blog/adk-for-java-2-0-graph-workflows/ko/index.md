---
title: 구글 ADK for Java 2.0 공개, 에이전트 작업 순서를 그래프로 고정
subtitle: AI 판단과 일반 코드를 한 순서도로 잇고, 사람 승인 대기와 단계별 재시도를 코드로 정하는 자바 17용 무료 공개판
date: 2026-12-28
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# 구글 ADK for Java 2.0 공개, 에이전트 작업 순서를 그래프로 고정

_AI 판단과 일반 코드를 한 순서도로 잇고, 사람 승인 대기와 단계별 재시도를 코드로 정하는 자바 17용 무료 공개판_

## Executive Summary

> [!callout]
> 구글이 AI 에이전트 개발 도구 ADK(Agent Development Kit)의 Java판 2.0을 내놓고, 에이전트의 실행 순서를 그래프로 고정하는 기능을 넣었다. 구글 개발자 블로그 발표에 따르면 LLM 에이전트, 일반 자바 함수, ADK 도구, 하위 작업 흐름이 모두 한 그래프의 노드가 된다. 노드는 다음 노드에 형식이 정해진 값을 넘기고, 그래프의 연결 형식은 그래프를 만드는 시점에 검사된다. Java 17 이상에서 돌고, 코드는 Apache 2.0 라이선스로 GitHub에 공개돼 있다.

> 제어 장치는 네 가지다. LLM이 다음 갈래를 고르는 분류 노드(`ClassifierNode`), 병렬 갈래가 모두 끝나길 기다리는 합류 노드(`JoinNode`), 노드별 재시도와 시한(`NodeConfig`·`RetryConfig`), 사람이 승인하거나 반려할 때까지 멈추는 대기(`FunctionNodes.requestInput`)다. 구글은 2.0의 목표를 LLM 에이전트와 업무 로직, 도구가 함께 돌 때 "결정론적이고 형식이 강하게 정해진 제어"를 주는 것이라고 밝혔다. 1.x로 만든 앱은 이번 판이 조인 보안 기본값 네 가지에 기대지 않는 한 코드를 고치지 않고 돈다고 GitHub 릴리스 노트는 적었다.

> 구글의 Java판 발표문은 이 그래프 모델이 ADK Python과 ADK for Kotlin에서 왔다고만 적었다. GitHub 릴리스 기록으로는 Python(5월 19일), Go(6월 30일), Kotlin(12월 7일)이 먼저 2.0을 냈고, Java 2.0.0은 12월 14일 올라와 그래프 모델을 받아들인 네 언어판 가운데 마지막이다. 발표문에는 노드 시한의 예시 값이 없고, 어느 언어판에도 도입 규모 수치가 공개되지 않았다. 발표문이 설명하는 생성 시점 검사는 노드 사이 값의 형식만 다루며, 데이터 값이 맞는지 확인하는 단계는 개발자가 노드로 따로 넣어야 한다.

## 1. ADK for Java 2.0, 에이전트·함수·도구를 한 그래프의 노드로

구글 개발자 애드버킷 기욤 라포르주(Guillaume Laforge)는 12월 16일 [구글 개발자 블로그](https://developers.googleblog.com/announcing-adk-for-java-20-graph-based-workflows-for-production-jvm-agents/)에 ADK for Java 2.0을 발표했다. 코드는 이틀 앞선 12월 14일 [GitHub 릴리스 v2.0.0](https://github.com/google/adk-java/releases/tag/v2.0.0)으로 올라왔고, 12월 18일에는 세션 저장 버그를 고친 2.0.1이 나왔다.

구조 변경의 중심은 클래스 상속이다. 발표문에 따르면 에이전트의 기본 클래스 `BaseAgent`가 이제 `BaseNode`를 상속하고, 작업 흐름 자체인 `Workflow`도 노드다. 그래서 한 그래프 안에 네 종류의 노드를 섞어 넣을 수 있다. LLM을 부르는 `LlmAgent`, 자바 메서드를 감싼 `FunctionNodes`, ADK 도구를 감싼 `ToolNodes.asNode`, 그리고 다른 `Workflow`를 통째로 넣은 하위 작업 흐름이다.

노드 사이로 오가는 값에는 형식이 붙는다. 발표문은 노드의 입력과 출력을 자바 클래스, record, Jackson `TypeReference`로 정할 수 있고, 첫 노드는 사용자 메시지를 `String`으로 바로 받을 수 있다고 설명한다. 각 노드는 반환값을 다음 노드에 직접 넘기므로 세션 상태(session state)에 값을 써 두고 꺼내 쓰는 일이 줄어든다. 구글은 "워크플로를 만들 때 그래프 구조와 연결선의 포트 형식 호환성을 검사한다"고 적었다. 잘못 연결된 그래프는 실행 전에 드러난다는 설명이다. 릴리스 노트의 버그 수정 목록에는 정수(INTEGER) 출력을 실수(NUMBER) 입력에 연결하면 거부하도록 고친 항목도 있다.

만든 그래프는 1.x와 같은 실행기로 돈다. 릴리스 노트에 따르면 앱을 만들 때 에이전트 대신 워크플로를 `rootNode`로 넘기면 되고, `runAsync`는 1.x처럼 RxJava의 `Flowable<Event>`를 돌려준다. 개발용 화면(Dev UI)은 워크플로 그래프를 그려 보여 주고, OpenTelemetry 추적은 워크플로를 `invoke_workflow`, 노드를 `invoke_node`, 모델 호출을 `generate_content` 구간으로 남긴다.

그래프 API는 실험판으로 나오지 않았다. 릴리스 노트의 기능 목록에는 워크플로, 노드, 에이전트 실행 방식 API를 안정(stable) 단계로 올렸다는 항목이 있다. 연결선으로만 순서를 정하는 것도 아니다. 노드는 `Context.runNode`로 다른 노드를 코드 안에서 직접 돌릴 수 있다고 노트는 적었다.

발표문의 구성 요소로 예시 그래프를 그리면 다음과 같다. 사용자 문의를 분류 노드가 갈래로 나누고, 두 갈래가 병렬로 돈 뒤 합류 노드에서 모이며, 답을 보내기 전에 사람 승인 대기에서 멈추는 흐름이다.

*▲ 구글 발표문의 구성 요소로 그린 개념도. 문턱 0.7과 재시도 5회는 발표문 예제의 값이며, 실제 예제 코드의 연결 구조와는 다를 수 있다 | 페블러스 원본 도식*

## 2. ClassifierNode 분기, JoinNode 합류, RetryConfig 재시도, requestInput 사람 승인

분기는 두 방식으로 정한다. 릴리스 노트에 따르면 노드가 코드에서 `ctx.routes(...)`를 불러 다음 갈래를 고르고, 그래프 쪽에서는 `route(r -> r.on("billing").then(billing))`처럼 갈래 이름마다 연결선을 지정한다. 갈래 선택을 LLM에 맡기려면 `ClassifierNode`를 쓴다. 발표문은 이 노드가 `LlmClassifier`를 바탕으로 여러 선택지 중 하나를 고르는 `Question.Choice`와, 문턱값을 넘는지만 보는 `Question.Binary`를 지원한다고 설명한다. 예제는 문의가 긴급한지를 문턱 0.7로 판정한다.

병렬 처리와 반복도 그래프에 적는다. 연결선은 여러 노드로 동시에 갈라질 수 있고, `JoinNode.create(...)`는 갈라진 갈래가 모두 끝날 때까지 기다렸다가 다음으로 넘어간다. 연결선은 앞 노드로 되돌아갈 수도 있다. 발표문 예제의 검토 반복은 `reviewGate(maxRounds = 2)`로 최대 두 바퀴까지만 돈다.

실패 처리는 노드마다 따로 붙인다. 릴리스 노트는 `NodeConfig`로 어느 노드에든 시한과 지수 백오프 방식의 `RetryConfig`를 걸 수 있고, `LlmAgent` 노드도 같다고 적었다. 발표문 예제의 재시도 설정은 최대 5회, 첫 대기 1초다. 시한의 예시 값은 발표문에 나오지 않는다.

사람이 개입하는 자리는 `FunctionNodes.requestInput(...)`로 만든다. 발표문에 따르면 워크플로는 이 노드에서 멈춰 사람이 승인하거나 반려하거나 수정 의견을 줄 때까지 기다린다. 답이 오면 ADK가 세션 이벤트 기록에서 노드 진행 상황을 다시 세우고 멈춘 자리부터 이어 간다. 네 장치를 발표문과 릴리스 노트 기준으로 정리하면 다음과 같다.

| 장치 | 하는 일 | 구글 예제의 설정 |
| --- | --- | --- |
| `ClassifierNode` | LLM 분류기가 다음 갈래를 고른다. 다지선다(`Question.Choice`)와 이진 판정(`Question.Binary`) | 긴급 여부 이진 판정, 문턱 0.7 |
| `JoinNode` | 병렬로 갈라진 갈래가 모두 끝날 때까지 기다린다 | 검토 반복 최대 2바퀴(`maxRounds = 2`)와 함께 사용 |
| `NodeConfig`·`RetryConfig` | 노드별 시한과 지수 백오프 재시도 | 최대 5회, 첫 대기 1초 (시한 값은 미공개) |
| `requestInput` | 사람의 승인·반려·수정 의견을 받을 때까지 멈추고, 세션 이벤트에서 재개한다 | 사람 승인 단계를 둔 예제 |

구글 발표문에 실린 주문 처리(Order Processing) 예제 그래프를 보면, 분류 라우팅과 합류 노드, 사람 승인 재검토 루프가 한 그래프 안에서 실제로 어떻게 얽히는지 드러난다.

![구글 ADK for Java 2.0 발표문의 주문 처리 그래프 예제 — 분류 라우팅, 병렬 합류, 사람 승인 재검토 루프를 보여주는 다이어그램](https://storage.googleapis.com/gweb-developer-goog-blog-assets/images/figure-2-java-order-processing-workflow.original.png)
*▲ Figure 2: Order Processing Workflow. review_gate 노드의 recheck 되돌림 연결선이 재검토 반복을, auto_approve·otherwise 연결선이 분기를 보여 준다 | 출처: [구글 개발자 블로그](https://developers.googleblog.com/announcing-adk-for-java-20-graph-based-workflows-for-production-jvm-agents/)*

하위 에이전트를 부르는 방식도 바뀌었다. 발표문에 따르면 `AgentMode.SINGLE_TURN`으로 설정하고 입력·출력 스키마를 준 `LlmAgent`는 상위 에이전트에게 형식이 정해진 도구로 보이고, 그 하위 에이전트의 도구 호출은 세션 기록에 그대로 남는다. 실행 방식은 한 번 답하는 `SINGLE_TURN`, 맡은 일을 끝낼 때까지 도는 `TASK`, 사용자와 대화하는 `CHAT` 세 가지다.

## 3. ADK 1.x의 SequentialAgent·LoopAgent와 2.0 그래프의 차이

ADK 1.x는 에이전트를 계층으로 쌓았다. 구글 발표문은 `SequentialAgent`·`ParallelAgent`·`LoopAgent` 같은 계층형 구성이 열린 작업을 LLM이 조율하게 할 때 맞는다고 설명했다. 반면 실제 서비스 백엔드는 정책 검사를 빠짐없이 같은 순서로 거치는 것 같은 엄격한 보장이 필요한 경우가 많다고 적었다. 2.0의 그래프는 그 순서를 코드에 박고, LLM의 판단은 분류나 답변 생성처럼 노드 하나 안으로 좁힌다. 발표문은 1.x의 계층형 클래스를 없애거나 사용 중단한다고 밝히지 않았다.

옮겨 가는 비용은 작게 잡혔다. 릴리스 노트에 따르면 루트 에이전트와 하위 에이전트로 짠 1.x 앱은 2.0에서 코드 변경 없이 돈다. 예외는 이번 판이 조인 보안 기본값 네 가지다.

- **파일 주소.** 호출자나 원격 에이전트(A2A)가 보낸 파일 URI는 기본적으로 모델에 전달되지 않고 텍스트 자리표시로 바뀐다. 세션 자체의 아티팩트 참조는 그대로 허용된다. `FileUriPolicy.allowPrefixes(...)`로 믿을 수 있는 위치를 열 수 있다.
- **코드 실행.** `ContainerCodeExecutor`는 실행할 때마다 새 컨테이너를 쓴다. 네트워크 없음, 읽기 전용 루트 파일 시스템(/tmp 64MiB), 메모리 512MiB, 프로세스 128개, 시한 60초, 리눅스 권한(capability) 전부 제거가 기본값이다.
- **YAML 설정 경로.** 에이전트 설정의 `config_path`는 절대 경로, 상위 디렉터리를 벗어나는 상대 경로, 밖을 가리키는 심볼릭 링크를 거부한다.
- **개발 서버.** `adk.agents.confine-to-source-dir` 기본값이 `true`가 됐고, HTTP 클라이언트가 `app:`·`user:` 상태를 쓸 수 없게 됐다.

세 항목에는 예전 동작으로 돌아가는 설정이 있다. 릴리스 노트에 따르면 `FileUriPolicy.allowStandardUris()`는 `gs`·`http`·`https` 주소를 다시 모델에 넘기고, `setNetworkEnabled(true)`는 샌드박스에 네트워크를 열며, `setStrictSandbox(false)`는 예전의 공유 컨테이너로 되돌린다. 개발 서버 설정은 `false`로 바꾸면 된다. YAML 경로만은 되돌리는 설정 없이 상위 설정 파일 기준의 상대 경로로 고쳐야 한다.

세션 저장소에도 조건이 붙는다. 릴리스 노트는 이벤트를 `Event.toJson()` 형태로 통째로 저장하라고 권한다. 구글이 제공하는 `VertexAiSessionService`, `FirestoreSessionService`, `InMemorySessionService`는 이미 이벤트를 통째로 다루므로 손댈 것이 없다고 노트는 밝혔다. 이벤트 필드를 열마다 나눠 담는 자체 저장소가 노드 출력(`output`), 노드 정보(`nodeInfo`), 고른 갈래(`route`) 같은 필드를 빼면, 워크플로는 턴이 바뀔 때 노드 출력과 분기 결정을 잃고 멈춘 워크플로는 처음부터 다시 시작한다고 노트는 경고했다. 1.x 지원 방침도 같은 노트에 있다. 구글은 1.x 사용자가 2.0으로 올라오길 기대하며, 1.x 브랜치에는 특정 버그에 대한 요청이 있을 때만 수정을 넣는다고 밝혔다.

### 3.1. 같은 연재에서 다룬 에이전트 개발 도구와 견주면

AI 에이전트 연재의 앞 글들이 다룬 도구와 나란히 놓으면 설계 방향이 갈린다. 마이크로소프트의 Microsoft Agent Framework는 저장소 설명에 따르면 순차·병렬·작업 넘김·그룹 협업 방식을 지원하는 그래프 기반 워크플로를 갖췄고, Python과 .NET을 지원한다. 오픈AI의 OpenAI Agents SDK 1.0 알파는 기본 실행 루프를 코딩 에이전트 Codex의 컴파일된 엔진에서 가져온다. ADK for Java 2.0은 앞쪽에 가깝다. 실행 순서는 개발자가 그래프로 정하고, 모델의 판단은 노드 안에 둔다. ADK가 JVM 쪽에서 내세우는 차이는 Java 17 문법과 Spring 연동이다. 발표문은 Spring AI의 모델과 도구를 ADK 에이전트 안에서 쓰고, ADK 에이전트를 Spring Boot 앱 안에 넣는 양방향 연동을 소개했다.

## 4. ADK Python·Go·Kotlin에 이은 네 번째 그래프 언어판

구글의 Java판 발표문은 이 그래프 모델을 "ADK Python과 ADK for Kotlin에서 도입한 것과 같은 그래프 기반 조율 모델"이라고 소개했고, Go판은 언급하지 않았다. 그러나 구글은 6월 30일 [ADK Go 2.0](https://developers.googleblog.com/announcing-adk-go-20/)을 발표하며 Go판에도 노드와 연결선으로 이뤄진 그래프와 사람 개입 기능을 넣었다. 12월 9일 [Kotlin 2.0 발표문](https://developers.googleblog.com/announcing-adk-for-kotlin-20-graph-based-workflows-and-production-ready-agents-for-the-jvm/)은 "ADK for Java 2.0이 이 릴리스 바로 뒤를 따를 예정"이라고 예고했다. ppc.land도 Java판을 그래프 모델을 받아들인 "네 언어판 가운데 마지막"이라고 썼다.

네 언어판의 2.0.0 GitHub 릴리스 날짜는 다음과 같다. 날짜는 각 저장소 릴리스 발행일(UTC)이다.

| 언어판 | 2.0.0 GitHub 릴리스 | 비고 |
| --- | --- | --- |
| ADK Python | 2026년 5월 19일 | 첫 알파 2.0.0a1은 3월 18일. ppc.land는 Python 2.0 시점을 3월로 적었다 |
| ADK Go | 2026년 6월 30일 | 같은 날 구글 개발자 블로그 발표 |
| ADK for Kotlin | 2026년 12월 7일 | 12월 9일 발표, Java 2.0을 다음 차례로 예고 |
| ADK for Java | 2026년 12월 14일 | 12월 16일 발표, 12월 18일 2.0.1 |

Java판과 Kotlin판은 서로 맞물려 있다. Java 2.0.0 릴리스 노트에는 Kotlin 연동 모듈을 ADK Kotlin 2.0.0으로 올린 항목과, 텔레메트리 구간 속성을 Python판의 스키마에 맞춘 수정이 들어 있다. ppc.land는 Java판 1.0이 2026년 3월 30일 발표됐다고 전했고, GitHub 기록상 마지막 1.x인 1.16.0은 11월 30일, 2.0.0은 그 2주 뒤에 나왔다.

## 5. google/adk-java, Apache 2.0 라이선스와 Maven 모듈 다섯 개

ADK for Java는 [google/adk-java 저장소](https://github.com/google/adk-java)에 Apache License 2.0으로 공개돼 있다. 저장소 설명은 이 도구를 "AI 에이전트를 만들고 평가하고 배포하는 오픈소스, 코드 우선 자바 툴킷"으로 소개한다. GitHub API 기준으로 12월 27일 별은 1,840개다.

배포는 Maven Central로 한다. 발표문에 따르면 그룹 ID는 `com.google.adk`이고, 필수 모듈은 코어 `google-adk` 하나다. 나머지는 골라 쓴다. 그래프 시각화가 든 개발용 화면 `google-adk-dev`, Spring AI 연동 `google-adk-spring-ai`, 에이전트 간 통신 규격 A2A 연동 `google-adk-a2a`, LangChain4j 어댑터 `google-adk-langchain4j`다. 개발용 화면은 기본적으로 로컬호스트에만 묶이고 `/health`와 `/version` 엔드포인트를 더했다.

모델 쪽 지원도 넓어졌다. 발표문은 앤트로픽 Claude 지원을 갱신해 확장 사고(extended thinking) 블록을 다루게 했고, Gemini 컨텍스트 캐시 관리자와 BigQuery Agent Analytics 로깅을 손봤다고 적었다. ppc.land는 이 가운데 Gemini 캐시와 BigQuery 로깅처럼 구글 서비스에 묶인 기능이 있어, 무료 도구지만 상업적 측면이 있다고 해석했다. 같은 기사는 발표문에 어느 언어판의 도입 규모 수치도 없다고 지적했다.

## 6. 페블러스가 주목하는 이유: 데이터 품질 작업에서 검증 지점과 사람 승인 지점

구글은 ADK for Java 2.0에서 실행 순서를 그래프로 고정하고, LLM의 판단을 분류와 생성 노드 안에 두었다. 형식 검사와 사람 승인 대기가 그래프 정의에 코드로 들어간다. 페블러스는 이 구조가 데이터 품질 관리 작업을 에이전트에 맡길 때 나오는 질문, 곧 어디서 자동으로 검증하고 어디서 사람이 멈춰 세우느냐를 설계 단계에서 정하게 만든다고 본다.

다만 그래프를 만들 때의 검사가 다루는 범위는 좁다. 발표문과 릴리스 노트가 설명하는 검사는 그래프 구조와 연결선의 포트 형식, 곧 정수 출력을 실수 입력에 잇지 않았는지 같은 형식 호환성이다. 결측값, 이상치, 라벨 오류처럼 값 자체가 맞는지 보는 검사는 두 문서에 나오지 않는다. 페블러스는 데이터 검증을 이 도구로 짠다면 그 검사를 `FunctionNodes` 노드로 따로 두고, 결과에 따라 분기하도록 그래프에 적어야 한다고 본다.

### 6.1. 데이터 작업 흐름에 옮길 때 정해 둘 것

그래프는 노드가 어떤 순서로 돌지를 고정할 뿐, 각 노드에 어떤 값을 넣을지는 개발자에게 남긴다. 페블러스는 데이터 품질 작업에서 그 빈칸이 특히 네 군데에서 드러난다고 본다. 아래 넷은 발표문과 릴리스 노트에 적힌 기능을 바탕으로 페블러스가 고른 것이다.

- **분류 문턱을 누가 정하나.** `ClassifierNode`의 이진 판정 문턱(예제 0.7)은 어떤 건이 자동 처리로 가고 어떤 건이 사람 검토로 가는지를 가른다. 문턱 값과 그 근거를 그래프 코드와 함께 기록해 둬야 나중에 판정 비율이 바뀐 이유를 추적할 수 있다.
- **사람 승인 노드를 어디에 두나.** `requestInput`은 승인·반려·수정 의견을 받는다. 데이터를 고치거나 지우는 노드 바로 앞에 두면, 되돌리기 어려운 변경마다 사람의 결정이 세션 기록에 남는다.
- **승인 기록이 저장소에 남나.** 릴리스 노트대로 자체 세션 저장소가 `output`·`nodeInfo`·`route` 필드를 빼면, 멈춘 워크플로가 처음부터 다시 돌고 분기 결정이 사라진다. 이벤트를 JSON 통째로 저장하면 이 문제를 피할 수 있다고 노트는 안내한다. 노트는 값도 쓴 그대로 보존하라고 적었다. 정수 갈래 값이 `3.0`으로 읽혀 돌아오면 해석에 실패하고, 빈 목록과 값 없음도 서로 다르게 다뤄야 한다. 페블러스는 저장 단계의 형식 보존도 검증 항목에 넣어야 한다고 본다.
- **재시도가 같은 데이터를 두 번 바꾸지 않나.** 노드별 재시도(예제 최대 5회)는 외부 호출 실패에 쓰는 장치다. 데이터를 쓰는 노드에 재시도를 걸면, 실패한 줄 알았던 쓰기가 실제로는 끝나 있었는지부터 확인해야 한다.

페블러스는 ADK for Java 2.0을 내려받아 실행해 보지 않았다. 기능과 기본값은 구글 개발자 블로그 발표문, GitHub v2.0.0·v2.0.1 릴리스 노트, ppc.land 보도에 기댔다. 발표문 예제의 문턱과 재시도 횟수는 예제 값이고 권장값으로 제시된 것은 아니다.

### 6.2. 같은 연재의 이전 글

AI 에이전트 연재의 AG-1 갈래는 에이전트를 만드는 도구와 규격의 새 소식을 다룬다.

- [OpenAI Agents SDK 1.0 알파, 기본 엔진은 Codex로 교체](/blog/openai-agents-sdk-1-0-alpha-codex/ko/): 같은 갈래(AG-1)의 앞 글이다. 오픈AI가 에이전트 개발 도구의 기본 실행 루프를 Codex 엔진으로 바꾼 일과 v0에서 달라진 점을 다뤘다.
- [Microsoft Agent Framework 악성판, 설치만으로 키 유출](/blog/microsoft-agent-framework-pypi-credential-theft/ko/): 그래프 기반 워크플로를 갖춘 마이크로소프트 에이전트 개발 도구의 PyPI 악성판 사건을 다뤘다.
- [DecodingTrust-Lab, 과학 AI 에이전트 공격 성공률 최고 60%](/blog/decodingtrust-lab-scientific-agents/ko/): 같은 연재의 최근 글(AG-3)로, 과학 연구용 에이전트의 보안 평가를 다뤘다.

[AI 에이전트 연재](/series/ai-agent/ko/)의 다른 글은 연재 허브에 모여 있다.

## 참고문헌

### 공식 발표·릴리스 노트

- 1.Laforge, G. (2026-12-16). "[Announcing ADK for Java 2.0: Graph-Based Workflows for Production JVM Agents](https://developers.googleblog.com/announcing-adk-for-java-20-graph-based-workflows-for-production-jvm-agents/)." Google Developers Blog.
- 2.Google. (2026-12-14). "[v2.0.0](https://github.com/google/adk-java/releases/tag/v2.0.0)." google/adk-java, GitHub Releases. 그래프 워크플로, 1.x→2.x 이전 안내, 보안 기본값 변경, 세션 저장소 필드.
- 3.Google. (2026-12-18). "[v2.0.1](https://github.com/google/adk-java/releases/tag/v2.0.1)." google/adk-java, GitHub Releases. 세션 저장 관련 버그 수정.
- 4.Google. "[google/adk-java](https://github.com/google/adk-java)." GitHub. Apache License 2.0, 2026-12-27 확인.
- 5.Google. (2026-06-30). "[Announcing ADK Go 2.0](https://developers.googleblog.com/announcing-adk-go-20/)." Google Developers Blog.
- 6.Google. (2026-12-09). "[Announcing ADK for Kotlin 2.0: Graph-Based Workflows and Production-Ready Agents for the JVM](https://developers.googleblog.com/announcing-adk-for-kotlin-20-graph-based-workflows-and-production-ready-agents-for-the-jvm/)." Google Developers Blog.
- 7.Google. (2026-05-19). "[v2.0.0](https://github.com/google/adk-python/releases/tag/v2.0.0)." google/adk-python, GitHub Releases.

### 보도

- 8.PPC Land. (2026-12-17). "[Google's ADK for Java 2.0 gives AI agents a flowchart to follow](https://ppc.land/googles-adk-for-java-2-0-gives-ai-agents-a-flowchart-to-follow/)." ppc.land.
