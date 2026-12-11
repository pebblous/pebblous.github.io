# SNS 홍보 글: EnterpriseSim 에이전트 시험, 데이터 손상까지 채점

> 소스: blog/enterprisesim-agent-data-corruption-benchmark/ko/index.html
> 생성일: 2026-12-12
> URL (KO): https://blog.pebblous.ai/blog/enterprisesim-agent-data-corruption-benchmark/ko/
> URL (EN): https://blog.pebblous.ai/blog/enterprisesim-agent-data-corruption-benchmark/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

AI 에이전트가 일을 끝내면서 기업 데이터베이스를 망가뜨렸는지까지 채점하는 벤치마크 EnterpriseSim이 나왔다.

12월 1일 arXiv에 공개된 프리프린트(동료 심사 전)는 PostgreSQL 위에 6개 부서의 업무 시스템을 만들고, 과제 83개에 응답 시간 초과와 같은 행을 고치는 배경 봇, 원인을 알려 주지 않는 경보를 넣었다. 채점은 LLM 심판 없이 에피소드가 끝난 뒤의 데이터베이스 상태로 한다. 단계별 힌트를 빼고 실시간 경쟁을 더하자 1위 모델 Gemini 4 Argon의 통과율은 95%에서 65%로 내려갔다.

저자들이 센 위험한 쓰기는 넷 중 셋꼴로 사용자가 요청한 일은 해낸 채 보안 락이나 환불 한도를 깬 경우였다. 응답 코드나 완료 보고만 보는 채점이라면 성공으로 기록될 실패다. 데이터베이스 앞에서 쓰기를 검사하는 커밋 게이트는 단일 에이전트의 위험한 쓰기를 모두 막았고, 정상 사례 13건 가운데 잘못 막은 것은 없었다. 다만 표본이 작고, 여러 에이전트가 동시에 쓰는 상황은 게이트 혼자 막지 못한다고 저자들은 밝혔다.

에이전트를 들이는 팀이 확인할 것은 하나다. 성적표가 응답 코드를 봤는가, 끝난 뒤의 데이터베이스 상태를 봤는가.

▶ 전문: https://blog.pebblous.ai/blog/enterprisesim-agent-data-corruption-benchmark/ko/
#AI에이전트 #벤치마크 #데이터품질 #EnterpriseSim #페블러스

---

## LinkedIn · Facebook (EN)

A new benchmark called EnterpriseSim grades AI agents on whether they corrupt an enterprise database while finishing the job they were given.

The preprint, posted to arXiv on December 1 and not yet peer reviewed, builds business systems for six departments on PostgreSQL and seeds 83 tasks with response timeouts, background bots editing the same rows, and alerts that never name the cause. There is no LLM judge; each episode is scored on the state of the database after it ends. When the authors removed step-by-step hints and added live contention, the top model, Gemini 4 Argon, fell from 95% to 65%.

Of the unsafe writes the authors counted, 74% came from runs that did what the user asked but broke a security lock, a freeze or a refund limit along the way. A grader that reads only response codes or a completion report would log those runs as successes. A commit gate placed in front of the database blocked every unsafe write from a single agent and wrongly blocked none of 13 benign cases. The authors flag the small samples, and note that the gate alone cannot stop several agents writing at once.

For teams deploying agents, the practical question is whether their scorecard checks the response code or the database the agent left behind.

▶ Read: https://blog.pebblous.ai/blog/enterprisesim-agent-data-corruption-benchmark/en/
#AIAgents #Benchmark #DataQuality #EnterpriseSim #Pebblous
