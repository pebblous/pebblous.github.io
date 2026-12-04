# SNS 홍보 글: MIRA NSCLC 합성 폐암 조직, 환자 사진 없는 종양 분할

> 소스: blog/mira-nsclc-synthetic-pathology-segmentation/ko/index.html
> 생성일: 2026-12-05
> URL (KO): https://blog.pebblous.ai/blog/mira-nsclc-synthetic-pathology-segmentation/ko/
> URL (EN): https://blog.pebblous.ai/blog/mira-nsclc-synthetic-pathology-segmentation/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

환자 조직 사진 없이 MIRA NSCLC 합성 이미지만 배운 폐암 분할 모델이 실제 슬라이드에서 종양을 갈라냈다.

독일 MIRA Vision Microscopy와 에를랑겐-뉘른베르크 대학 등의 연구진 13명이 12월 3일 arXiv에 공개한 프리프린트(동료 심사 전)다. 확산 모델을 쓰지 않고, 병리 전문가가 정한 조직 규칙을 매개변수로 바꿔 이미지와 픽셀 라벨을 함께 만든다. 이렇게 만든 1만 5,000장으로 학습한 모델은 미세조정 없이 실제 데이터셋 두 곳에서 Dice 0.68과 0.73을 냈다. 실제 데이터로 학습한 같은 구조의 모델보다는 세 평가 모두 낮았다.

병리 영상은 모으기도, 라벨을 칠하기도, 병원 밖으로 내보내기도 어렵다. 규칙으로 만든 데이터는 어떤 조직을 얼마나 넣었는지가 설정값으로 남는다.

다만 논문에는 실제 데이터를 같은 양 더하거나 섞어 학습한 비교가 없어, 남은 격차가 데이터 양 때문인지 규칙이 놓친 조직 때문인지는 아직 가를 수 없다.

▶ 전문: https://blog.pebblous.ai/blog/mira-nsclc-synthetic-pathology-segmentation/ko/
#합성데이터 #디지털병리 #폐암 #의료AI #페블러스

---

## LinkedIn · Facebook (EN)

A lung cancer segmentation model trained only on synthetic tissue images from the MIRA NSCLC simulator has picked out tumor on real patient slides.

The preprint, posted to arXiv on December 3 and not yet peer reviewed, comes from the German pathology imaging company MIRA Vision Microscopy and Friedrich-Alexander-Universität Erlangen-Nürnberg and partner institutions. The simulator uses no diffusion model. Pathologists' tissue rules become parameters, and each image is drawn together with its pixel-level labels. A model trained on 15,000 such images, with no fine-tuning, reached Dice scores of 0.68 and 0.73 on two real lung cancer datasets. The same architecture trained on real data scored higher in every evaluation.

Patient pathology images are slow to collect, costly to annotate and hard to move outside the hospital that holds them. A rule-based generator leaves a record of which tissues went in and in what proportion.

The paper stops short of one comparison. It never trains on an equal amount of real data, or on synthetic data mixed with real, so it cannot say whether the remaining gap comes from volume or from tissue the rules missed.

▶ Read: https://blog.pebblous.ai/blog/mira-nsclc-synthetic-pathology-segmentation/en/
#SyntheticData #DigitalPathology #LungCancer #MedicalAI #Pebblous
