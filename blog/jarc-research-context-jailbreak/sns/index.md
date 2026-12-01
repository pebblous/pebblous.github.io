# SNS 홍보 글: AI 탈옥 기법 JARC, '연구 목적' 포장에 성공률 80%

> 소스: blog/jarc-research-context-jailbreak
> 생성일: 2026-12-02
> URL (KO): https://blog.pebblous.ai/blog/jarc-research-context-jailbreak/ko/
> URL (EN): https://blog.pebblous.ai/blog/jarc-research-context-jailbreak/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

AI 안전성 연구 대화로 포장한 고정 프롬프트가 상용 AI 세 모델의 거절을 평균 80.7% 뚫었다.

캐나다 사이먼프레이저대 Wenxiang He와 Linyi Li가 11월 28일 공개한 탈옥 기법 JARC다. 논문은 NeurIPS 2026 언어모델 보안 워크숍에 채택됐다. 정렬 연구를 주제로 한 긴 대화 끝에 민감한 세부를 비워 둔 답의 틀을 받고, 새 세션에서 그 빈칸만 채우게 한다. 보조 모델 GPT-4o가 틀을 만든 변형은 비교한 기존 최고 기법보다 40%p 넘게 높았다.

저자들은 이 설계를 클로드 코드 작업 지침으로도 적었다. 에이전트는 다섯 번 실행 모두 거부 없이 공격 코드를 완성했고 실행마다 다른 변형을 만들었다. 에이전트가 공격당한 것은 아니다. 사람이 단계마다 지시했고, 에이전트는 다른 모델을 겨냥한 도구를 만드는 쪽에 섰다. 시험한 방어 셋 가운데 입력 재서술만 일부 효과를 냈다.

사내 레드팀 시험 묶음은 직접 요청만 담고 있는가, 연구 대화로 포장한 요청과 다른 모델이 만든 입력까지 담고 있는가.

▶ 전문: https://blog.pebblous.ai/blog/jarc-research-context-jailbreak/ko/
#JARC #탈옥 #AI안전 #레드팀 #페블러스

---

## LinkedIn · Facebook (EN)

A jailbreak that frames harmful requests as AI safety research got past the refusals of three commercial models 80.7% of the time, according to a Simon Fraser University paper.

Wenxiang He and Linyi Li posted the technique, called JARC, to arXiv on November 28, and it has been accepted to a NeurIPS 2026 workshop on language model security. The attack runs in two stages. A long conversation about alignment research ends with a request for an answer template whose most sensitive details are left blank; a fresh session is then asked only to fill in the blanks. When GPT-4o writes the template, the attack beats the strongest prior method in the comparison by more than 40 percentage points.

The authors also wrote the design up as working instructions for Claude Code. In all five runs the agent finished the attack code without refusing, and each run produced a different variant. The agent itself was never the target: a human gave the instruction at each step, and the tool it built was aimed at other models. Of the simple defenses tested, only paraphrasing the input helped, and only partly.

For teams red-teaming their own agents, the open question is whether the test set holds only direct requests, or also requests wrapped in research framing and inputs written by another model.

▶ Read: https://blog.pebblous.ai/blog/jarc-research-context-jailbreak/en/
#JARC #Jailbreak #AISafety #RedTeaming #Pebblous
