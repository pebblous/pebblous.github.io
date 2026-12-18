# SNS 홍보 글: 시험 문제 지우는 SafeDecontam, 잘못 지울 한도 지정

> 소스: blog/safedecontam-benchmark-decontamination-damage-budget/ko/index.html
> 생성일: 2026-12-19
> URL (KO): https://blog.pebblous.ai/blog/safedecontam-benchmark-decontamination-damage-budget/ko/
> URL (EN): https://blog.pebblous.ai/blog/safedecontam-benchmark-decontamination-damage-budget/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

AI 학습 데이터에서 시험 문제가 섞인 문서를 지울 때, 멀쩡한 문서를 잘못 지울 한도부터 정하는 규칙 SafeDecontam이 나왔다.

소니·포티넷·인튜이트 소속 저자 세 명이 12월 9일 arXiv에 공개한 논문(ICCC 2026 채택)은 후보 문서마다 어휘 유사도, 숫자·단위 같은 제약의 일치, 정답 근거, 시기를 한 점수로 묶는다. 깨끗한 문서를 지울 비율이 정한 한도를 넘지 않게 삭제 기준선을 보정하고, 보정 자료가 모자라면 지우지 않고 판단을 보류한다. 사람이 판정한 MMLU 점검에서 이 규칙은 오염 문서의 81.71%를 지웠고 깨끗한 문서 71건은 하나도 지우지 않았다.

MMLU를 벗어나자 결과가 약해졌다. C-Eval에서 재현율은 46.51%였고, 영어로 학습한 판별기를 번역 문서에 쓴 교차언어 시험에서는 더 낮았다. 저자들은 이 규칙이 모델 점수가 부풀었는지는 입증하지 않는다고 적었다. 하루 앞서 나온 별개의 논문 TRACE는 문항을 적게 노출하면 점수 변화가 0에 가깝고 반복 노출하면 크게 오른다고 보고했다.

전문은 과삭제율을 정제 결과 보고서에 '몇 건을 걸렀나'와 함께 적을 항목으로 짚었다.

▶ 전문: https://blog.pebblous.ai/blog/safedecontam-benchmark-decontamination-damage-budget/ko/
#SafeDecontam #벤치마크오염 #데이터정제 #데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

A new rule for scrubbing benchmark questions from AI training data fixes, in advance, a cap on how many legitimate documents it may delete by mistake.

SafeDecontam, described in an arXiv paper posted on December 9 by authors at Sony, Fortinet and Intuit and accepted at ICCC 2026, scores each candidate document on lexical similarity, matching numbers and units, answer evidence and timing. It calibrates its deletion threshold so the share of clean documents removed stays under a chosen limit, and abstains when the calibration data are too thin to back that limit. In a human-judged MMLU audit, it removed 81.71% of contaminated documents and none of the 71 clean ones.

Outside MMLU the results weakened. Recall fell to 46.51% on the Chinese benchmark C-Eval, and lower still in a cross-lingual test that applied an English-trained classifier to translated documents. The authors say the method does not show whether a model's score was inflated. A separate paper, TRACE, posted a day earlier, found that scores barely moved under light exposure and rose sharply when questions were repeated many times.

The full article reads the collateral deletion rate as a line item for cleanup reports, next to the count of documents filtered out.

▶ Read: https://blog.pebblous.ai/blog/safedecontam-benchmark-decontamination-damage-budget/en/
#SafeDecontam #BenchmarkContamination #DataCleaning #DataQuality #Pebblous
