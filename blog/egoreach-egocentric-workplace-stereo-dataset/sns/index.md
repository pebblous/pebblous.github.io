# SNS 홍보 글: 로봇 학습 데이터 EgoREACH, 일터 영상 433시간 공개

> 소스: blog/egoreach-egocentric-workplace-stereo-dataset/ko/index.html
> 생성일: 2026-12-19
> URL (KO): https://blog.pebblous.ai/blog/egoreach-egocentric-workplace-stereo-dataset/ko/
> URL (EN): https://blog.pebblous.ai/blog/egoreach-egocentric-workplace-stereo-dataset/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

UT 댈러스와 NVIDIA 등 연구진이 37개 직장 유형 작업자가 찍은 1인칭 스테레오 영상 433시간을 EgoREACH라는 이름으로 내놓았다.

12월 10일 올라온 프리프린트(동료 심사 전)에 따르면 작업자들은 카메라 두 대가 달린 헤드셋을 쓰고 공장 조립, 자동차 정비, 미용 같은 평소 일을 했다. 미터 단위 카메라 궤적과 양손 3D 자세, 깊이 라벨은 자동 파이프라인 StereoREACH가 만들었다. 외부 카메라 여러 대로 손을 따로 복원한 실험실 촬영과 대조하니 손 관절 위치 오차가 평균 15.7mm였다. 비교한 단안 추정법 여섯 가운데 가장 나은 값은 21.6mm였다.

저자들은 단안 추정이 헤드셋 화면에서는 맞아 보여도 손을 엉뚱한 깊이에 놓는 경우가 많다고 적었다. 이 데이터 약 57시간으로 사전학습한 로봇 정책은 시뮬레이션의 방해물 조건에서 평균 성공률 38.3%로, 비교한 두 정책보다 높았다.

다만 손 정확도는 실험실 탁자 작업 53분에서만 쟀고, 일터 433시간 본체의 라벨 오차는 측정되지 않았다. 전체 데이터셋의 라이선스도 12월 18일까지 적혀 있지 않다. 로봇 학습 데이터를 고를 때 확인할 것은 라벨을 무엇에 대 보고 맞다고 했는가다.

▶ 전문: https://blog.pebblous.ai/blog/egoreach-egocentric-workplace-stereo-dataset/ko/
#EgoREACH #피지컬AI #로봇학습데이터 #데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

Researchers at UT Dallas, NVIDIA, Cornell and elsewhere have released EgoREACH, 433 hours of stereo first-person video shot by workers in 37 types of workplace.

In a preprint posted on December 10 and not yet peer reviewed, the team describes workers wearing two-camera headsets on assembly lines, in auto repair shops and in hair salons. Metric camera trajectories, 3D hand poses and depth come from StereoREACH, an automatic pipeline the authors checked against a lab setup in which external cameras rebuilt the hands independently. Its average hand-joint error was 15.7mm, against 21.6mm for the best of six single-camera methods.

The authors write that single-camera estimates often look right in the headset view while placing the hand at the wrong depth. A robot policy pretrained on about 57 hours of the data reached a 38.3% average success rate in simulation once unfamiliar clutter was added, ahead of the two policies it was compared with.

Hand accuracy, however, was measured on 53 minutes of tabletop recordings; label error across the 433 hours of workplace footage was never measured. As of December 18, no license had been published for the full dataset. For teams buying or collecting robot training data, the question to ask is what the labels were checked against.

▶ Read: https://blog.pebblous.ai/blog/egoreach-egocentric-workplace-stereo-dataset/en/
#EgoREACH #PhysicalAI #RobotLearning #DataQuality #Pebblous
