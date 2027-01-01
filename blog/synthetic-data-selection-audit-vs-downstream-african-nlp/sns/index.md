# SNS 홍보 글: 아프리카 언어 합성데이터 선별, 검사 점수와 성능은 제각각

> 소스: blog/synthetic-data-selection-audit-vs-downstream-african-nlp
> 생성일: 2027-01-02
> URL (KO): https://blog.pebblous.ai/blog/synthetic-data-selection-audit-vs-downstream-african-nlp/ko/
> URL (EN): https://blog.pebblous.ai/blog/synthetic-data-selection-audit-vs-downstream-african-nlp/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

AI 심판이 가장 깨끗하다고 채점한 합성데이터가 아프리카 네 언어 분류기 학습에서는 AlpaGasus식 선별에 밀렸다.

베트남 RMIT 대학과 호찌민시 공과대학 연구진이 arXiv에 올린 프리프린트(동료 심사 전)는 암하라어·하우사어·스와힐리어·요루바어의 뉴스 주제·감성 분류에서 합성 예문 선별기 다섯 종에 같은 예산을 줬다. 심판 LLM이 매긴 라벨 정확도 순위와 분류 성능 순위는 거의 따로 움직였다. 라벨 정확도 1위였던 저자들의 방법 CoSDA-V2는 Macro-F1 평균 0.163으로, 심판 점수 상위만 남긴 AlpaGasus식(0.202)보다 낮았다.

합성데이터 품질의 근거로 가장 먼저 나오는 숫자는 검사 통과율이다. 예문 하나하나가 깨끗한지와 고른 묶음 전체가 모델에 무엇을 가르치는지는 따로 재야 한다는 결과다. 다만 실험은 시드 하나였고, 분류기가 반응하지 않은 세 칸을 빼면 두 순위는 꽤 같은 방향을 본다.

12월 3일 한 보도는 시드 셋으로 다시 학습한 순위까지 전했지만, 그 결과는 논문 어디에도 실려 있지 않다.

▶ 전문: https://blog.pebblous.ai/blog/synthetic-data-selection-audit-vs-downstream-african-nlp/ko/
#합성데이터 #데이터선별 #AlpaGasus #저자원언어 #페블러스

---

## LinkedIn · Facebook (EN)

The synthetic data an AI judge rated cleanest did not train the best classifiers for four African languages, according to a new preprint.

Researchers at RMIT University Vietnam and Ho Chi Minh City University of Technology gave five synthetic-example selectors the same budget for news-topic and sentiment classification in Amharic, Hausa, Swahili and Yoruba. Within each of the eight language-task cells, the selectors' ranking on LLM-judged label correctness barely tracked their ranking on Macro-F1. The authors' own method, CoSDA-V2, topped the audit yet averaged a Macro-F1 of 0.163, behind an AlpaGasus-style selector that simply keeps the highest judge scores (0.202).

Pass rates are usually the first evidence offered for synthetic data quality. The study suggests that whether each example looks clean and what the selected set as a whole teaches a model are separate properties that need separate measurement. The caveats are real: one random seed, and once three cells where the classifier barely reacted are removed, the two rankings line up far more closely.

A December 3 press report described multi-seed retraining results, with CoSDA-V2 falling to last place, that appear nowhere in the paper itself.

▶ Read: https://blog.pebblous.ai/blog/synthetic-data-selection-audit-vs-downstream-african-nlp/en/
#SyntheticData #DataSelection #AlpaGasus #LowResourceNLP #Pebblous
