# SNS 홍보 글: AI 에이전트 기억 시험 DejaVuBench, 성적은 들쭉날쭉

> 소스: blog/dejavubench-agent-memory-benchmark/ko/index.html
> 생성일: 2027-01-02
> URL (KO): https://blog.pebblous.ai/blog/dejavubench-agent-memory-benchmark/ko/
> URL (EN): https://blog.pebblous.ai/blog/dejavubench-agent-memory-benchmark/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

엔비디아 연구진의 에이전트 기억 시험 DejaVuBench에서 외부 기억은 비용을 줄였지만 성공률은 올리지 못했다.

연구진이 2026년 12월 7일 arXiv에 올린 논문은 Claude Opus 5.5·Sonnet 5.5 등 모델 9종을 초장기 과제 묶음 6종에 시드를 바꿔 세 번씩 돌렸다. 데이터 분석 과제 DABStep에서 Sonnet 5.5에 Mem0를 붙이자 과제당 입력 토큰은 약 65% 줄었고, 통과율은 69.8%에서 70.4%로 거의 그대로였다. 기억을 쓴 조건에서는 시드 사이 표준편차가 최대 41점까지 벌어졌고, 기억 없는 대조군은 최대 5점이었다. 저자들은 첫 과제에서 내린 잘못된 결론을 메모에 적고 확인 없이 다시 쓴 것을 원인으로 들었다.

같은 과제를 거듭 푸는 SWE-Marathon에서 통과율을 가른 것은 검증기 피드백의 상세도였다. GPT-6-Astra는 합격 여부만 들을 때 15문항 중 7문항, 실패 내용을 자세히 들을 때 12문항을 풀었다. 전문은 에이전트가 쌓는 메모도 출처와 유효 범위를 따져야 하는 데이터로 짚었다.

다만 시드가 세 개뿐이라, 기억 조건 한 칸의 평균으로 모델이나 기억 방식의 우열을 가리기는 어렵다.

▶ 전문: https://blog.pebblous.ai/blog/dejavubench-agent-memory-benchmark/ko/
#AI에이전트 #에이전트메모리 #DejaVuBench #AI평가 #페블러스

---

## LinkedIn · Facebook (EN)

External memory made AI agents cheaper to run but no more successful in DejaVuBench, a new NVIDIA benchmark for learning from experience.

The paper, posted to arXiv on December 7, 2026, ran nine models, including Claude Opus 5.5 and Sonnet 5.5, through six ultra-long task streams, three times each with different random seeds. On the data analysis stream DABStep, adding Mem0 to Sonnet 5.5 cut input tokens per task by about 65%, while its pass rate barely moved, from 69.8% to 70.4%. With memory switched on, the spread across seeds reached a 41-point standard deviation; without memory it never exceeded five. The authors trace the swings to agents writing an early wrong conclusion into their notes and reusing it unchecked.

On SWE-Marathon, where an agent retries the same task, the deciding factor was how much the verifier said. GPT-6-Astra solved seven of the fifteen tasks when told only pass or fail, and twelve when told what had failed. The full article treats an agent's accumulated notes as data whose origin and scope need checking, like any other dataset.

With just three seeds per condition, a single averaged score is a weak basis for ranking either the models or the memory designs.

▶ Read: https://blog.pebblous.ai/blog/dejavubench-agent-memory-benchmark/en/
#AIAgents #AgentMemory #DejaVuBench #AIEvaluation #Pebblous
