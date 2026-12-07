# SNS 홍보 글: 초소형 칩 AI의 합성 사전학습, 실제 사진 모자랄 때만 이득

> 소스: blog/synthetic-pretraining-esp32-microcontroller/ko/index.html
> 생성일: 2026-12-08
> URL (KO): https://blog.pebblous.ai/blog/synthetic-pretraining-esp32-microcontroller/ko/
> URL (EN): https://blog.pebblous.ai/blog/synthetic-pretraining-esp32-microcontroller/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

렌더링 이미지로 먼저 학습시키는 합성 사전학습이 ESP32-S3 칩 위의 소형 이미지 분류기에서는 실제 사진을 다 쓰면 이득을 내지 못했다.

호주 RMIT 대학교의 아친티아 야다브가 11월 15일 arXiv에 공개한 단독 저자 프리프린트(동료 심사 전)는 장면 사진 분류 연구를 분류기 5종과 마이크로컨트롤러 두 종(ESP32-S3·RP2040)으로 재현했다. 실제 사진을 모두 쓴 주 모델에서 합성 단계의 효과는 +0.312%포인트였고, 신뢰구간이 0을 포함했다. 저자가 원 연구에서 다시 계산해 기준으로 삼은 이득은 구간 밖에 있었다. 실제 사진을 열에 하나만 쓰자 가장 작은 CNN이 시드 3개 평균 +2.715%포인트 올랐고, 16개 탐색 비교 가운데 다중비교 보정을 통과한 결과는 이것 하나였다.

실제 사진이 적은 같은 조건에서도 MobileNetV2 주 모델은 움직이지 않았다. 합성데이터의 효과가 실제 데이터의 양과 모델 크기라는 두 조건에 묶여 있다는 칩 위 측정이다.

다만 합성 이미지 대신 실제 사진을 같은 양만큼 더한 비교는 논문에 없다.

▶ 전문: https://blog.pebblous.ai/blog/synthetic-pretraining-esp32-microcontroller/ko/
#합성데이터 #합성사전학습 #ESP32 #엣지AI #페블러스

---

## LinkedIn · Facebook (EN)

Pre-training on rendered images did not make small image classifiers on an ESP32-S3 chip any more accurate once all the real photos were in use, a new replication study finds.

In a single-author preprint posted to arXiv on November 15 and not yet peer reviewed, Achintya Yadav of RMIT University in Australia retested an earlier scene-classification result with five classifiers on two microcontrollers, the ESP32-S3 and the RP2040. With every real photo in the training set, the synthetic stage moved the primary model by +0.312 points, and the 95% confidence interval included zero. The benchmark gain the author recomputed from the original study fell outside it. Only when the real photos were cut to a tenth did the smallest CNN improve, by 2.715 points averaged over three seeds, the one result among 16 exploratory comparisons to survive correction for multiple testing.

Under the same scarce-data condition the primary MobileNetV2 did not move, so the benefit depends on both how much real data a team has and how small the model is.

One caveat: the paper never compares the synthetic images against adding the same number of extra real photos.

▶ Read: https://blog.pebblous.ai/blog/synthetic-pretraining-esp32-microcontroller/en/
#SyntheticData #EdgeAI #ESP32 #TinyML #Pebblous
