# SNS 홍보 글: [위클리 데이터 인사이트] 엔비디아 Cosmos Data Factory 공개, 피지컬 AI 합성데이터 생성 가속 ('26년 49주)

> 소스: blog/weekly-synthetic-data-2026-12-04
> 생성일: 2026-12-04
> URL (KO): https://blog.pebblous.ai/blog/weekly-synthetic-data-2026-12-04/ko/
> URL (EN): https://blog.pebblous.ai/blog/weekly-synthetic-data-2026-12-04/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

엔비디아가 프롬프트 두 번으로 로봇과 자율주행차의 학습 데이터셋을 만드는 도구 묶음 Cosmos Data Factory를 공개했다.

엔비디아 개발자 블로그에 따르면 도구는 블루프린트 다섯 종과 스킬 여섯 종으로 짜였고, 코드는 Apache-2.0 라이선스로 열렸다. 엔비디아는 결함 이미지 데이터셋 조립이 최대 60배 빨라지고, 자율주행 합성 클립의 연산비가 도로 수집보다 약 45배 싸다고 밝혔다. 다만 공개된 하루 서버 비용을 하루 산출량으로 나눈 값은 발표된 클립당 단가와 맞지 않는다.

arXiv에 공개된 실험에서는 FLUX.1-Fill로 만든 합성 이미지를 물체 검출 데이터셋 여섯 곳에 더하자 정확도가 네 곳에서 오르고 두 곳에서 내렸다. 베를린 공과대학교 연구진은 합성데이터로 학습한 분류 모델이 실제 데이터에서도 통하는 수학적 조건을 증명했다. 이번 호에는 버몬트대 모델 붕괴 논문과 조지아공대 합성 결정 구조 사전학습까지 일곱 소식이 따로 실렸다.

엔비디아 발표에는 합성데이터로 학습한 모델과 실데이터로 학습한 모델을 견준 결과가 없고, FLUX.1-Fill 실험과 베를린 공대 논문에도 실제 데이터를 같은 양 더한 비교 조건은 없다.

▶ 전문: https://blog.pebblous.ai/blog/weekly-synthetic-data-2026-12-04/ko/
#위클리데이터인사이트 #합성데이터 #피지컬AI #엔비디아 #페블러스

---

## LinkedIn · Facebook (EN)

NVIDIA has released Cosmos Data Factory, a toolkit that builds training datasets for robots and self-driving cars from two prompts.

According to NVIDIA's developer blog, the toolkit is made of five blueprints and six skills, and its code is open under the Apache-2.0 license. NVIDIA said assembling a defect-image dataset becomes up to 60 times faster, and that a synthetic self-driving clip costs about 45 times less in compute than road collection. Dividing the published daily server cost by daily output, however, does not reproduce the company's own per-clip figure.

In a separate arXiv experiment, adding FLUX.1-Fill synthetic images to six object detection datasets raised accuracy on four and lowered it on two. Researchers at Technische Universität Berlin proved the conditions under which a classifier trained on synthetic data also works on real data. The issue's seven stories also include a University of Vermont paper on model collapse and Georgia Tech's pretraining on synthetic crystal structures.

NVIDIA published no comparison between models trained on synthetic data and models trained on real data, and neither the FLUX.1-Fill experiment nor the TU Berlin paper includes a condition that adds the same amount of real data.

▶ Read: https://blog.pebblous.ai/blog/weekly-synthetic-data-2026-12-04/en/
#WeeklyDataInsight #SyntheticData #PhysicalAI #NVIDIA #Pebblous
