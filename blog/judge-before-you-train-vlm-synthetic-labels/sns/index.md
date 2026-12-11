# SNS 홍보 글: Judge Before You Train, 틀린 합성 이미지 거르는 VLM 심판

> 소스: blog/judge-before-you-train-vlm-synthetic-labels/ko/index.html
> 생성일: 2026-12-12
> URL (KO): https://blog.pebblous.ai/blog/judge-before-you-train-vlm-synthetic-labels/ko/
> URL (EN): https://blog.pebblous.ai/blog/judge-before-you-train-vlm-synthetic-labels/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

생성 모델 BOB가 그린 항공기 학습 그림의 29%는 라벨과 다른 기종으로 판정됐다.

아마존 프라임 비디오와 텔아비브대·히브리대 연구진이 12월 6일 공개한 프리프린트 「Judge Before You Train」(동료 심사 전)의 측정이다. 연구진은 필요한 양보다 많이 그린 뒤, 공개 시각언어모델(VLM)에게 그림마다 의도한 품종이 맞는지 채점하게 했다. 그 점수를 다양성과 함께 따져 학습 예산만큼만 남긴다. 클래스당 실제 사진이 2장일 때 ResNet-50 분류기는 무작위로 고른 그림으로 학습할 때보다 정확도가 3.1점 높았다. VLM을 분류기로 쓰면 실제 사진 1장 조건에서 4.7점 올랐다.

합성 데이터를 받는 팀이 먼저 알아야 할 숫자는 라벨이 틀린 비율이다. 전문은 저자들이 심판이 약해질 수 있다고 든 산업 결함과 의료 영상을 짚었다. 좁게 겨냥한 합성 데이터가 가장 많이 쓰이는 분야다.

다만 이득은 모두 무작위 합성 그림과 견준 값이다. 실제 사진을 그만큼 더 모았을 때와는 견주지 않았다.

▶ 전문: https://blog.pebblous.ai/blog/judge-before-you-train-vlm-synthetic-labels/ko/
#합성데이터 #VLM #라벨오류 #학습데이터 #페블러스

---

## LinkedIn · Facebook (EN)

Of the aircraft training images drawn by the generator BOB, 29% showed a different aircraft type from the one on their label, according to new work from Amazon Prime Video, Tel Aviv University and the Hebrew University of Jerusalem.

The preprint, "Judge Before You Train," went up on December 6 and has not been peer reviewed. The generator itself stays untouched. The authors produce more images than the training budget allows, have an open vision-language model score whether each one shows its intended class, weigh that against the variety of the chosen set, and keep only the budget.

Against random picks from the same pool, the curated sets came out ahead in every setting. With two real photos per class, a ResNet-50 classifier gained 3.1 points of accuracy; a VLM fine-tuned as the classifier gained 4.7 points with one. In 7 of 12 ResNet-50 settings, a smaller curated set outscored the whole unfiltered pool.

The full analysis flags where the method is weakest by the authors' own account: industrial defect detection and medical imaging, the fields that lean hardest on narrowly targeted synthetic data.

One caveat applies throughout. Every gain is relative to random synthetic images, and the paper never tests what the same number of extra real photos would have done.

▶ Read: https://blog.pebblous.ai/blog/judge-before-you-train-vlm-synthetic-labels/en/
#SyntheticData #VLM #LabelNoise #TrainingData #Pebblous
