# SNS 홍보 글: 구글 ADK for Java 2.0 공개, 에이전트 작업 순서를 그래프로 고정

> 소스: blog/adk-for-java-2-0-graph-workflows/ko/index.html
> 생성일: 2026-12-28
> URL (KO): https://blog.pebblous.ai/blog/adk-for-java-2-0-graph-workflows/ko/
> URL (EN): https://blog.pebblous.ai/blog/adk-for-java-2-0-graph-workflows/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

구글이 에이전트 개발 도구 ADK for Java 2.0을 내놓고, LLM 에이전트와 자바 함수, 도구를 한 그래프의 노드로 묶어 실행 순서를 고정하게 했다.

구글 개발자 블로그는 12월 16일 이 판을 발표했고, 코드는 이틀 앞서 GitHub에 Apache 2.0 라이선스로 올라왔다. 노드 사이로 오가는 값에는 형식이 붙고, 연결이 맞는지는 그래프를 만들 때 검사된다. LLM이 다음 갈래를 고르는 분류 노드, 노드별 재시도와 시한, 사람이 승인할 때까지 멈췄다가 이어 가는 대기 노드가 함께 들어갔다. GitHub 릴리스 기록으로는 Python, Go, Kotlin에 이어 그래프 방식을 받아들인 네 번째 언어판이다.

순서는 코드가 정하고 LLM의 판단은 노드 하나 안으로 좁히는 설계다. 데이터 작업을 에이전트에 맡기는 팀이라면 어디서 자동으로 검증하고 어디서 사람이 멈춰 세울지를 설계 단계에서 정하게 된다.

다만 그래프를 만들 때의 검사는 값의 형식만 본다. 결측값이나 라벨 오류처럼 값 자체가 맞는지는 개발자가 노드로 따로 넣어야 한다.

▶ 전문: https://blog.pebblous.ai/blog/adk-for-java-2-0-graph-workflows/ko/
#구글ADK #AI에이전트 #자바 #데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

Google has released ADK for Java 2.0, letting developers wire LLM agents, plain Java functions and tools into a single graph that fixes the order in which an agent's steps run.

The release was announced on the Google Developers Blog on December 16, two days after the code went up on GitHub under the Apache 2.0 licence. Values passed between nodes are typed, and the wiring is checked when the graph is built. The toolkit adds a classifier node that lets an LLM choose the next branch, per-node retries and timeouts, and a node that pauses the workflow until a person signs off, then resumes from the session history. GitHub release records make Java the fourth language edition to adopt the graph model, after Python, Go and Kotlin.

The design hands control of sequence to code and confines model judgment to individual nodes. For teams putting agents to work on data pipelines, that moves two decisions to design time: where checks run automatically, and where a person has to approve before anything changes.

The build-time check has limits. It covers the types flowing between nodes, so whether the data values themselves are right, from missing fields to label errors, still needs a validation node the developer writes.

▶ Read: https://blog.pebblous.ai/blog/adk-for-java-2-0-graph-workflows/en/
#GoogleADK #AIAgents #Java #DataQuality #Pebblous
