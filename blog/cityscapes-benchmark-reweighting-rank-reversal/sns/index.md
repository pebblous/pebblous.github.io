# SNS 홍보 글: Cityscapes 자율주행 시험, 사진 비중 바꾸자 순위 역전

> 소스: blog/cityscapes-benchmark-reweighting-rank-reversal/ko/index.html
> 생성일: 2026-12-21
> URL (KO): https://blog.pebblous.ai/blog/cityscapes-benchmark-reweighting-rank-reversal/ko/
> URL (EN): https://blog.pebblous.ai/blog/cityscapes-benchmark-reweighting-rank-reversal/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

자율주행 영상 시험 Cityscapes의 모델 순위가 시험 사진의 비중만 조금 바꿔도 뒤집힌다는 분석이 나왔다.

시드니대 연구진은 12월 17일 arXiv에 올린 논문에서 Cityscapes·MUSES·Foggy Driving 세 데이터셋의 세그멘테이션 모델 비교를 다시 계산했다. 예측과 정답은 그대로 두고, 사진 한 장이 다른 사진보다 최대 두 배까지 무겁게 반영되도록만 허용했다. 그러자 모델 135쌍 가운데 40쌍의 순위가 뒤집힐 수 있었다. 도시·날씨 그룹의 비율을 원래대로 묶어 둬도 그중 39쌍은 여전히 뒤집힐 수 있었다.

반례에는 부정행위도 데이터 오염도 없다. 바뀐 것은 사진 각각이 점수에 얼마나 반영되느냐뿐이다. 벤치마크 점수 차의 일부가 모델의 실력보다 시험 데이터의 구성에서 온다는 정량 근거이고, 그룹 칸이 고르게 찼는지보다 칸 안에 어떤 장면이 들어 있는지가 순위를 더 흔든다.

점수 차로 모델 교체를 정하는 팀에게 연구진이 권하는 것은 요구 이득과 가중치 상한을 평가 전에 정해 두고, 결과를 인증·반례·미해결로 나눠 보고하는 일이다.

▶ 전문: https://blog.pebblous.ai/blog/cityscapes-benchmark-reweighting-rank-reversal/ko/
#Cityscapes #벤치마크 #모델평가 #데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

Model rankings on Cityscapes, the standard street-scene test for self-driving perception, can reverse when the weight given to individual test images shifts only slightly.

In a paper posted to arXiv on December 17, researchers at the University of Sydney recomputed segmentation model comparisons on Cityscapes, MUSES and Foggy Driving. Predictions and ground truth stayed fixed. The only change allowed was that any image could count up to twice as much as another. Under that cap, 40 of 135 model pairs could swap places, and locking each city or weather group at its original share still left 39 of those 40 reversible. On Foggy Driving, SegFormer B2's lead over B0 shrank from 3.083 points to 0.602 once individual images were reweighted, below a hypothetical one-point bar for replacing a model.

The counterexamples involve no cheating and no contamination, only a change in how much each image counts. That puts part of a benchmark gap down to how the test set is composed. Evenly filled groups do not settle the question; which scenes fill each group moved the rankings far more.

For teams that decide model swaps on score gaps, the authors recommend fixing the required gain and the weight cap before evaluating, and reporting each claim as certified, counterexample or open.

▶ Read: https://blog.pebblous.ai/blog/cityscapes-benchmark-reweighting-rank-reversal/en/
#Cityscapes #Benchmarking #ModelEvaluation #DataQuality #Pebblous
