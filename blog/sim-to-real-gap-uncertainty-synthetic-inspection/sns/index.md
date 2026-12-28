# SNS 홍보 글: 공장 AI의 sim-to-real gap, 불확실성이 못 잡는 편향

> 소스: blog/sim-to-real-gap-uncertainty-synthetic-inspection/ko/index.html
> 생성일: 2026-12-29
> URL (KO): https://blog.pebblous.ai/blog/sim-to-real-gap-uncertainty-synthetic-inspection/ko/
> URL (EN): https://blog.pebblous.ai/blog/sim-to-real-gap-uncertainty-synthetic-inspection/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

합성 이미지로만 배운 부품 탐지 AI 100개가 실제 영상에서 정확도를 크게 잃었지만, 모델끼리의 의견 차는 거의 늘지 않았다.

독일 RWTH 아헨공대 공작기계연구소(WZL) 연구진이 11월 arXiv에 공개한 프리프린트(동료 심사 전)의 결과다. 연구진은 공개 데이터셋 T-LESS의 합성 이미지로 YOLOv8 네 가지 크기를 25개씩 학습시킨 뒤 실제 영상에 돌렸다. 가장 작은 모델은 정확도가 35.38포인트 떨어졌는데, 25개 모델 사이의 점수 편차는 2.72포인트 늘었을 뿐이다. 크기별로 보면 정확도 하락은 편차 증가의 열세 배에서 서른네 배였다.

현장 영상에는 정답 라벨이 없어, 모델들의 의견이 갈리는 정도를 위험 신호로 쓰자는 제안이 있다. 저자들은 설명되지 않은 하락을 체계적 편향 탓으로 본다. 같은 합성 이미지로 배운 모델들은 같은 쪽으로 틀리고, 그래서 편차가 작게 나온다.

다만 과제는 결함 검사보다 단순한 부품 탐지였고, 실제 데이터를 섞어 학습한 모델과의 비교는 논문에 없다.

▶ 전문: https://blog.pebblous.ai/blog/sim-to-real-gap-uncertainty-synthetic-inspection/ko/
#합성데이터 #SimToReal #제조AI #비전검사 #페블러스

---

## LinkedIn · Facebook (EN)

A hundred part-detection models trained only on synthetic images lost heavily on real factory video, yet barely disagreed with one another more than before.

Researchers at RWTH Aachen University's Laboratory for Machine Tools and Production Engineering (WZL) posted the preprint to arXiv in November; it has not been peer reviewed. They trained 25 copies each of four YOLOv8 sizes on synthetic images from T-LESS, a public dataset of industrial parts, then ran every model on frames from real video. The smallest model lost 35.38 accuracy points, while the spread between its copies grew by just 2.72. Across the four sizes, the accuracy drop was roughly 13 to 34 times the growth in spread.

Real footage carries no ground-truth labels, so disagreement within an ensemble has been proposed as a warning signal before deployment. The authors attribute the unexplained loss to systematic bias: models trained on the same synthetic images learn the same mismatch and fail together, which keeps their spread small.

The task was part detection, simpler than defect inspection, and the paper includes no comparison with models trained on a mix of real data.

▶ Read: https://blog.pebblous.ai/blog/sim-to-real-gap-uncertainty-synthetic-inspection/en/
#SyntheticData #SimToReal #ManufacturingAI #ComputerVision #Pebblous
