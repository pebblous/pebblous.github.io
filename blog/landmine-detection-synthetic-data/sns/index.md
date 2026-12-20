# SNS 홍보 글: 드론 지뢰 탐지 합성데이터, 실제 영상 절반까지 대체 가능

> 소스: blog/landmine-detection-synthetic-data/ko/index.html
> 생성일: 2026-12-20
> URL (KO): https://blog.pebblous.ai/blog/landmine-detection-synthetic-data/ko/
> URL (EN): https://blog.pebblous.ai/blog/landmine-detection-synthetic-data/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

드론 지뢰 탐지 모델의 실제 학습 영상 절반을 3D 렌더로 바꿔도 정확도는 2포인트 안팎만 떨어졌다.

미국 조지메이슨대 연구진은 11월 arXiv에 공개한 논문에서 실제·합성 비율이 다른 학습셋 16개로 탐지 모델 두 종을 훈련하고, 모두 같은 실제 영상 1,320장으로 시험했다. 합성 영상은 Blender 렌더, GAN으로 겉모습을 바꾼 실사, 같은 GAN을 다시 입힌 렌더의 세 경로로 만들었다. 마지막 경로로 절반을 바꾸면 손실이 20포인트 가까이로 커졌다. 저자들은 실제 센서와의 사이에 생성 단계가 두 번 끼어 분포 차이가 쌓였다고 설명한다.

GAN 보정은 실제 영상과의 분포 거리를 5분의 1 아래로 줄였지만, 그 보정을 입힌 렌더가 세 경로 중 정확도가 가장 낮았다. 전문은 겉보기 유사도를 합성데이터의 품질 기준으로 삼으면 학습에 해로운 데이터를 고를 수 있다고 짚었다.

다만 실제 전량에 합성을 모두 더하자 YOLOv11은 4.92포인트 올랐고 RF-DETR은 3.33포인트 내려갔다. 실제 영상을 같은 양 더한 비교군은 논문에 없다.

▶ 전문: https://blog.pebblous.ai/blog/landmine-detection-synthetic-data/ko/
#합성데이터 #지뢰탐지 #물체탐지 #데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

Swapping half the real images in a drone landmine detector's training set for 3D renders cost only about two points of accuracy, according to a George Mason University study.

In a paper posted to arXiv in November, the researchers trained two detection models on 16 training sets with different real-to-synthetic ratios and tested every one on the same 1,320 real drone images. They made synthetic images three ways: Blender renders, real photos restyled by a GAN, and Blender renders passed through that same GAN. Using the third route for the half swap pushed the loss to nearly twenty points. The authors trace the gap to two generation steps stacked between those images and a real sensor.

The GAN step cut the measured distribution distance to real imagery to under a fifth, yet the GAN-styled renders gave the lowest accuracy of the three routes. The full article reads this as a warning against treating surface similarity as a quality filter for synthetic data.

Pooling every real and synthetic image lifted YOLOv11 by 4.92 points and lowered RF-DETR by 3.33. The paper has no control that adds the same amount of real imagery instead.

▶ Read: https://blog.pebblous.ai/blog/landmine-detection-synthetic-data/en/
#SyntheticData #LandmineDetection #ObjectDetection #DataQuality #Pebblous
