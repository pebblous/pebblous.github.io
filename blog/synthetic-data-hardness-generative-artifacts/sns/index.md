# SNS 홍보 글: 합성데이터 난이도 점수, 어려운 샘플과 생성 결함의 구분 불가

> 소스: blog/synthetic-data-hardness-generative-artifacts/ko/index.html
> 생성일: 2026-12-17
> URL (KO): https://blog.pebblous.ai/blog/synthetic-data-hardness-generative-artifacts/ko/
> URL (EN): https://blog.pebblous.ai/blog/synthetic-data-hardness-generative-artifacts/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

확산 모델 EDM과 GAN 계열 StyleGAN2-ADA가 만든 학습용 합성 이미지는 실제 이미지보다 분류기가 맞히기 어려운 쪽에 몰렸다.

포즈난 생명과학대, 브루노 케슬러 재단, 퀸메리 런던대 연구진이 12월 16일 arXiv에 올린 논문이다. 저자들은 CIFAR-100과 Tiny ImageNet으로 생성 모델을 학습시키며 체크포인트마다 난이도 분포를 실제와 견줬다. 합성 이미지를 난이도 순으로 묶어 분류기를 학습시키자, 클래스마다 가장 쉬운 200장으로 배운 분류기의 시험 정확도가 가장 어려운 묶음의 거의 두 배였다. 저자들은 분류기 기반 난이도 점수가 경계 근처의 유익한 예시와 비현실적인 생성 결함을 함께 "어렵다"고 매긴다고 해석한다.

모델이 약한 사례를 겨냥해 합성하고 분류기 점수로 겨냥을 확인하는 팀이라면, 높은 점수를 받은 샘플 일부가 결함일 수 있다.

다만 분류기 실험은 CIFAR-100 한 곳에서만 했고, 결함을 직접 센 결과나 실제 이미지를 같은 양 더한 비교는 논문에 없다.

▶ 전문: https://blog.pebblous.ai/blog/synthetic-data-hardness-generative-artifacts/ko/
#합성데이터 #확산모델 #데이터품질 #AI학습데이터 #페블러스

---

## LinkedIn · Facebook (EN)

Synthetic training images from the diffusion model EDM and the GAN StyleGAN2-ADA skew toward samples that classifiers find harder than real ones, according to a paper posted to arXiv on December 16.

Researchers at Poznań University of Life Sciences, Fondazione Bruno Kessler and Queen Mary University of London tracked how difficult the generated images were at each checkpoint of generator training on CIFAR-100 and Tiny ImageNet. When the images were sorted by difficulty and used to train classifiers, the one trained on the easiest 200 images per class reached nearly twice the test accuracy of the one trained on the hardest 200. The authors argue that classifier-based hardness scores mark informative boundary cases and unrealistic generator flaws alike as "hard."

Teams that generate data aimed at a model's weak spots, and confirm the aim with a classifier score, may be counting some flaws as hits.

The caveat: the classifier tests ran on CIFAR-100 alone, the paper never counts flaws directly, and it includes no comparison with adding the same amount of real data.

▶ Read: https://blog.pebblous.ai/blog/synthetic-data-hardness-generative-artifacts/en/
#SyntheticData #DiffusionModels #DataQuality #AITrainingData #Pebblous
