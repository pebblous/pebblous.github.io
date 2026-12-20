# SNS 홍보 글: OpenAI Agents SDK 1.0 알파, 기본 엔진은 Codex로 교체

> 소스: blog/openai-agents-sdk-1-0-alpha-codex/ko/index.html
> 생성일: 2026-12-21
> URL (KO): https://blog.pebblous.ai/blog/openai-agents-sdk-1-0-alpha-codex/ko/
> URL (EN): https://blog.pebblous.ai/blog/openai-agents-sdk-1-0-alpha-codex/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

오픈AI가 에이전트 개발 도구 Agents SDK 1.0 알파에서 기본 실행 엔진을 코딩 에이전트 Codex로 바꿨다.

GitHub 릴리스 노트에 따르면 12월 2일 나온 alpha.3부터 openai_agents의 Agent·Runner는 Codex CLI와 같은 에이전트 루프를 파이썬 프로세스 안에서 돌린다. 기존 파이썬 루프는 openai_agents.classic 모듈로 옮겨졌다. 결과 텍스트를 읽는 필드도 final_output에서 output_text로 바뀌었고, 12월 9일 alpha.6은 모델 호출 기본 한도 10회를 없앴다. 알파는 GitHub로만 배포되고, PyPI의 안정판은 12월 18일 나온 v0.28.0이다. SDK 저장소는 MIT 라이선스로 공개돼 있다.

두 판은 배포 이름 openai-agents를 함께 쓴다. 패키지 이름만 남긴 실행 기록으로는 어느 엔진이 돌았는지 알 수 없다. 전문은 이 점이 실행 기록을 평가 데이터로 쓰는 팀에 바로 걸린다고 본다. 종료 규칙과 결과 필드가 다른 기록을 섞어 성공률이나 비용을 비교하게 되기 때문이다.

오픈AI의 이전 안내서도 세션 ID마다 SDK 판과 루프를 기록하라고 권한다.

▶ 전문: https://blog.pebblous.ai/blog/openai-agents-sdk-1-0-alpha-codex/ko/
#OpenAI #AgentsSDK #Codex #AI에이전트 #페블러스

---

## LinkedIn · Facebook (EN)

OpenAI has made Codex, its coding agent, the default engine in the 1.0 alpha of its Agents SDK for Python.

According to the GitHub release notes, starting with alpha.3 on Dec. 2 the Agent and Runner in openai_agents run the same agent loop as the Codex CLI inside the Python process, and the existing Python loop has moved to openai_agents.classic. Result text now sits in result.output_text instead of result.final_output. On Dec. 9, alpha.6 removed the default limit of 10 model calls per run. The alphas ship only as GitHub releases; the stable line on PyPI is v0.28.0, released Dec. 18. The SDK repository is MIT-licensed.

Both lines share the distribution name openai-agents, so a run log that records only the package name cannot show which engine produced a result. The full analysis argues this lands directly on teams that use agent run records as evaluation data: pooled records mix different stopping rules and result fields when success rates or costs are compared.

OpenAI's own migration guide tells developers to record the SDK version and loop with every session ID.

▶ Read: https://blog.pebblous.ai/blog/openai-agents-sdk-1-0-alpha-codex/en/
#OpenAI #AgentsSDK #Codex #AIAgents #Pebblous
