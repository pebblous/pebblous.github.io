# SNS 홍보 글: 합성데이터 학습 성공 조건 증명… 실제 오답 99% 반례 제시

> 소스: blog/synthetic-data-training-transfer-conditions/ko/index.html
> 생성일: 2026-12-01
> URL (KO): https://blog.pebblous.ai/blog/synthetic-data-training-transfer-conditions/ko/
> URL (EN): https://blog.pebblous.ai/blog/synthetic-data-training-transfer-conditions/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

합성 이미지는 0.5%만 틀리고 실제 사진은 99.25%를 틀리는 분류 모델을 베를린 공과대학교 연구진이 만들어 보였다.

오둔라미·리들링거·고트샬크는 10월 20일 arXiv에 공개한 프리프린트(동료 심사 전)에서 합성데이터로 배운 모델이 실제에서도 통하는 조건을 증명했다. 모델에 립시츠 조건을 걸면 실제 오류의 상한은 실제 표본이 합성 학습 데이터의 도달 범위 밖에 놓일 확률로 정해진다. 반례에는 ImageNet 사진에 하나씩 짝을 맞춘 합성 이미지 3만 2,200장을 썼다.

합성 데이터로만 점수를 매기면 이 모델의 실패는 드러나지 않는다. 저자들은 합성 데이터를 많이 만들고 실제 데이터로 철저히 검증하라고 권한다. 이런 모델이 정상 학습에서 나올 가능성은 거의 없다는 점도 함께 밝혔다. 전문은 오류 상한을 정하는 것이 합성 데이터의 양보다 실제 데이터가 놓인 자리를 얼마나 덮느냐라고 짚었다.

다만 실제 데이터를 같은 양 더해 학습한 비교 실험은 이 논문에 없다.

▶ 전문: https://blog.pebblous.ai/blog/synthetic-data-training-transfer-conditions/ko/
#합성데이터 #합성데이터학습 #AI학습데이터 #ImageNet #페블러스

---

## LinkedIn · Facebook (EN)

Researchers at Technische Universität Berlin have built an image classifier that gets 0.5% of synthetic images wrong and 99.25% of real photos wrong.

Leroy Odunlami, Tobias Riedlinger and Hanno Gottschalk posted the work to arXiv on October 20 as a preprint, not yet peer reviewed. It sets out when a model trained on synthetic data provably carries over to real data. Under a Lipschitz condition, the excess real error is capped by the probability that a real sample lands outside the reach of the synthetic training set. The counterexample was built from 32,200 synthetic images, each paired with a real ImageNet photo.

A team that picks models on synthetic validation scores alone would never see that failure. The authors stress that such a model is very unlikely to emerge from ordinary training, and their advice is to generate synthetic data in large volumes and validate thoroughly on real data. The full article reads the bound as a question of how completely synthetic data covers the places real data lives, rather than how much of it there is.

One gap remains: the paper never tests what happens when the same amount of real data is added to the training set.

▶ Read: https://blog.pebblous.ai/blog/synthetic-data-training-transfer-conditions/en/
#SyntheticData #MachineLearning #ImageNet #AITrainingData #Pebblous
