# SNS 홍보 글: 얼굴 인식 데이터 MS1MV3, 중복 지워 학습 23.7% 단축

> 소스: blog/ms1mv3-face-recognition-training-data-audit/ko/index.html
> 생성일: 2026-12-22
> URL (KO): https://blog.pebblous.ai/blog/ms1mv3-face-recognition-training-data-audit/ko/
> URL (EN): https://blog.pebblous.ai/blog/ms1mv3-face-recognition-training-data-audit/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

얼굴 인식 학습 데이터 MS1MV3에서 중복 사진 15.44%를 지우자 원본 성능에 닿는 학습 단계가 23.7% 줄었다.

포르투갈 베이라인테리오르대학교와 Amadeus 연구진은 WACV 2027에 채택된 논문에서 MS1MV3에 남은 결함을 다섯 갈래로 나눴다. 중복 사진, 두 신원으로 갈린 한 사람, 잘못 자른 얼굴, 한 장에 찍힌 여러 얼굴, 사람 사진이 아닌 무효 이미지다. 결함마다 고친 데이터로 같은 모델을 학습해 원본 성능에 닿는 시점을 쟀다. 같은 수의 사진을 무작위로 지운 대조군은 학습이 끝날 때까지 원본 성능에 닿지 못했다.

효과를 가른 것은 지운 양보다 무엇을 지웠는지였다. 중복 기준을 넓혀 더 많이 지우자 단축 효과가 사라졌고, 잘못 자른 얼굴·여러 얼굴·무효 이미지를 한꺼번에 지운 학습은 시드 둘 중 하나만 원본 성능에 닿았다. 정확도는 거의 그대로여서 이득은 대부분 학습 비용 쪽에 있다.

전문은 이 결과를 ISO/IEC 5259-2의 중복 비율 항목에 맞대어 읽었다. 다만 실험은 데이터셋 하나, 모델 구조 하나, 시드 두 개에서 나온 결과다.

▶ 전문: https://blog.pebblous.ai/blog/ms1mv3-face-recognition-training-data-audit/ko/
#얼굴인식 #MS1MV3 #데이터품질 #학습데이터 #페블러스

---

## LinkedIn · Facebook (EN)

Removing 15.44% of the photos in MS1MV3, a widely used face recognition training set, as duplicates cut the training needed to reach baseline accuracy by 23.7%.

Researchers at the University of Beira Interior in Portugal and Amadeus report the result in a paper accepted at WACV 2027. They sorted the flaws left in MS1MV3, itself a cleaned release of Microsoft's withdrawn MS-Celeb-1M, into five kinds: duplicate photos, one person split across two identities, badly cropped faces, several faces in one image, and images that are not photos of people. Each fix got its own training run under identical settings. A control that deleted the same number of photos at random never caught up with the original within the full training run.

What was removed mattered more than how much. A looser duplicate cutoff that deleted more photos erased the saving, and removing bad crops, multi-face images and invalid images together let only one of two seeds reach baseline. Accuracy barely moved, so the gain lies mostly in training cost.

The full article maps the defects onto ISO/IEC 5259-2, where duplicate share already has a defined measure. The evidence comes from one dataset, one architecture and two seeds per variant.

▶ Read: https://blog.pebblous.ai/blog/ms1mv3-face-recognition-training-data-audit/en/
#FaceRecognition #MS1MV3 #DataQuality #TrainingData #Pebblous
