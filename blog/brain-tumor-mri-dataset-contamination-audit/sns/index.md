# SNS 홍보 글: 뇌종양 MRI 데이터셋, 시험 사진 28.8%가 학습용과 판박이

> 소스: blog/brain-tumor-mri-dataset-contamination-audit/ko/index.html
> 생성일: 2027-01-02
> URL (KO): https://blog.pebblous.ai/blog/brain-tumor-mri-dataset-contamination-audit/ko/
> URL (EN): https://blog.pebblous.ai/blog/brain-tumor-mri-dataset-contamination-audit/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

가장 널리 쓰이는 뇌종양 MRI 데이터셋 Nickparvar의 시험 사진 28.8%가 학습 쪽에 사실상 같은 사진을 두고 있었다.

미주리대 등 연구진이 9월 30일 arXiv에 공개한 프리프린트(동료 심사 전)는 캐글의 뇌종양 MRI 데이터셋 3종을 사진 중복, 환자 중복, 출처와 정답의 얽힘이라는 세 층으로 감사했다. 환자 번호를 되살릴 수 있었던 시험 사진 201장 가운데 95.5%는 같은 환자의 다른 단면이 학습 분할에 있었다. 해부 정보 없이 파일 크기·해상도·압축 설정만 읽은 모델도 종양 유무를 균형정확도 0.959로 갈랐다.

그런데 겹친 사진 460장을 빼고 9개 모델을 다시 채점하자 점수가 떨어진 모델은 하나도 없었다. 평균은 오히려 조금 올랐다. 저자들은 중복 제거가 점수는 고쳐도 벤치마크는 고치지 못한다고 결론지었다. 환자 누출과 출처 얽힘은 중복을 지운 분할에도 그대로 남기 때문이다.

의료 영상 모델을 만드는 팀이라면 시험 분할을 사진 단위로 나눴는지 환자 단위로 나눴는지부터 볼 일이다.

▶ 전문: https://blog.pebblous.ai/blog/brain-tumor-mri-dataset-contamination-audit/ko/
#뇌종양MRI #데이터셋오염 #의료AI #데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

In Nickparvar, the most widely used brain tumor MRI dataset, 28.8% of test images have a near-identical copy in the training split, according to a new audit.

The preprint, posted to arXiv on September 30 by researchers led from the University of Missouri and not yet peer reviewed, examined three Kaggle brain tumor MRI datasets for duplicate images, shared patients and entanglement between image source and label. Of the 201 test images whose patient IDs could be recovered, 95.5% had another slice from the same patient in training. A model that read only file size, resolution and compression settings, with no anatomy at all, separated tumor from no tumor at a balanced accuracy of 0.959.

Yet when the 460 duplicates were removed and nine models rescored, no model lost ground; the average edged up. The authors conclude that deduplication can fix a score without fixing the benchmark, since patient leakage and source entanglement survive in the cleaned split.

For teams building medical imaging models, the first thing to check is whether the test split was drawn by patient or by image.

▶ Read: https://blog.pebblous.ai/blog/brain-tumor-mri-dataset-contamination-audit/en/
#BrainTumorMRI #DatasetContamination #MedicalAI #DataQuality #Pebblous
