# SNS 홍보 글: Jev와 LLM 심판, 데이터 선별 실력 대등… 확신은 과장

> 소스: blog/jev-llm-judge-data-selection-calibration
> 생성일: 2026-12-05
> URL (KO): https://blog.pebblous.ai/blog/jev-llm-judge-data-selection-calibration/ko/
> URL (EN): https://blog.pebblous.ai/blog/jev-llm-judge-data-selection-calibration/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

학습 데이터를 골라 주는 자동 판정기 19종이 모두 자기가 고른 데이터의 품질을 사람 기준보다 높게 매겼다.

뱅가드 연구진은 12월 1일 arXiv에 공개한 프리프린트(동료 심사 전)에서 Jev식 판정 모델과 대형 LLM 심판에게 HelpSteer2·MultiPref 두 데이터셋의 상위 4분의 1을 고르게 했다. 사람이 여러 번 채점한 문항 100건으로 점수를 다시 보정하자 모든 판정기의 선택 보정 오차가 0.05 밑으로 내려갔다. 판정기 사이 54개 비교 가운데 유의한 차이는 3개만 남았다.

저자들은 호스팅 Jev가 대형 심판의 약 5분의 1 비용으로 데이터를 골랐다고 밝히면서도, 그 절감은 결정용 미세조정보다 한 번에 점수를 내는 방식에서 나온다고 봤다. 고치지 않은 오픈 모델의 확률만 읽어도 비슷하게 골랐기 때문이다. 전문은 이 결과를 판정기 교체보다 보정 문항 확보가 먼저라는 신호로 짚었다.

다만 논문은 고른 데이터로 다시 학습한 모델의 성능은 재지 않았다.

▶ 전문: https://blog.pebblous.ai/blog/jev-llm-judge-data-selection-calibration/ko/
#LLM심판 #데이터선별 #모델보정 #데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

Nineteen automated judges asked to pick training data all rated their own picks above what human graders found.

In a preprint posted to arXiv on December 1 and not yet peer reviewed, researchers at The Vanguard Group had Jev-style decision models and a large LLM judge select the top quarter of two public datasets, HelpSteer2 and MultiPref. Recalibrating each judge's scores on 100 items graded by several people pushed every judge's selection calibration error below 0.05. Of 54 comparisons between judges, three remained statistically significant.

The authors report that TypeSafe's hosted Jev selected data at least as well as the large judge MiMo-V2.6-Flash for roughly a fifth of the cost. They credit single-pass scoring for the saving, since unmodified open models whose answer probabilities were simply read off performed similarly without any decision fine-tuning.

The full analysis reads the result as a sign that teams filtering data with automated judges should secure a small, multiply graded calibration set before shopping for a different judge. One caveat stands: the paper never trains a model on the selected data, so the downstream effect is unmeasured.

▶ Read: https://blog.pebblous.ai/blog/jev-llm-judge-data-selection-calibration/en/
#LLMasJudge #DataSelection #Calibration #DataQuality #Pebblous
