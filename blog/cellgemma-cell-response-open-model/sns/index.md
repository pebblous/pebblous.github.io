# SNS 홍보 글: 구글 CellGemma 공개, GPU 한 장에서 도는 세포 반응 예측 모델

> 소스: blog/cellgemma-cell-response-open-model
> 생성일: 2026-12-04
> URL (KO): https://blog.pebblous.ai/blog/cellgemma-cell-response-open-model/ko/
> URL (EN): https://blog.pebblous.ai/blog/cellgemma-cell-response-open-model/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

구글 딥마인드가 약물이나 유전자 교정을 받은 세포가 어떻게 달라질지 예측하는 오픈 모델 CellGemma를 공개했다.

12월 1일 아파치 2.0 라이선스로 허깅페이스에 올라왔고, 기반은 Gemma 4 계열의 E4B다. 구글은 워크스테이션 그래픽카드 한 장에서 돌아간다고 밝혔다. 모델 카드에 따르면 데이터셋 열 종에서 떼어 둔 시험 서른두 칸 전부에서, 평균 반응을 그대로 예측값으로 쓰는 기준을 넘겼다. 같은 날 공개된 기술보고서를 보면 함께 돌린 기존 공개 모델의 최고 회복률은 31%로, 기준선 32.7%에도 닿지 못했다. 평균을 이기는 일 자체가 아직 풀리지 않은 문제였다는 뜻이다.

보고서에는 학습 데이터를 줄여 가며 다시 학습시킨 실험도 실려 있다. 같은 조건의 관측 횟수만 줄였을 때는 성적이 거의 그대로였지만, 처리 종류나 세포주를 줄이자 떨어졌고 유전자 교란 칸에서는 평균 반응 기준선 아래로 내려갔다. 예측 성능의 상한을 정하는 것은 데이터 용량보다 처리와 세포 맥락 조합의 폭이라는 뜻이다.

전문은 모델이 고른 약물로 갑상선암 세포주의 표면 항원을 끌어올린 실험도 짚었다. 항원이 오른 세포주 셋 가운데 CAR-T 살상까지 좋아진 곳은 둘이다.

▶ 전문: https://blog.pebblous.ai/blog/cellgemma-cell-response-open-model/ko/
#CellGemma #구글딥마인드 #단일세포 #AI학습데이터 #페블러스

---

## LinkedIn · Facebook (EN)

Google DeepMind has released CellGemma, an open model that predicts how a cell changes after a drug or a gene edit.

It went up on Hugging Face on December 1 under the Apache 2.0 licence, built on E4B from the Gemma 4 family, and Google says it runs on a single workstation GPU. The model card reports that it cleared the baseline of simply predicting the mean response on every one of the held-out splits drawn from ten datasets. The technical report, published the same day, puts that in context: among the methods run alongside it, the best existing open model with broad coverage reached 31%, short of the 32.7% mean-response baseline. Beating the average has itself been an open problem in this field.

The report also retrains the model on reduced data. Cutting the number of observations per condition left the score almost untouched, while cutting the range of treatments or cell lines dragged it down, below the mean-response baseline on gene perturbation splits. What caps prediction quality is the breadth of treatment and cell-context combinations, more than the volume of data.

The article also covers the wet-lab case, where a drug picked by the model raised a surface antigen on thyroid cancer cells. Of the three lines where the antigen rose, CAR-T killing improved in two.

▶ Read: https://blog.pebblous.ai/blog/cellgemma-cell-response-open-model/en/
#CellGemma #GoogleDeepMind #SingleCell #AITrainingData #Pebblous
