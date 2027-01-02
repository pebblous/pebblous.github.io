# SNS 홍보 글: 로봇 모델 OpenLAM, 라벨 없는 영상 2만2천 시간 학습

> 소스: blog/openlam-latent-action-robot-model/ko/index.html
> 생성일: 2027-01-03
> URL (KO): https://blog.pebblous.ai/blog/openlam-latent-action-robot-model/ko/
> URL (EN): https://blog.pebblous.ai/blog/openlam-latent-action-robot-model/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

로봇 회사 Primotion과 중국 연구진이 행동 라벨 없는 영상 21,968시간으로 학습한 로봇 모델 OpenLAM을 공개했다.

12월 30일 arXiv에 올라온 프리프린트(동료 심사 전)에 따르면 OpenLAM은 영상의 두 장면을 비교해 그 사이의 움직임을 벡터로 뽑는다. 학습 데이터는 사람 1인칭 영상이 절반을 넘고, 나머지는 로봇 시연과 시뮬레이션이다. 연구진은 1B부터 14B까지 네 크기를 학습시키고 코드를 공개했다.

학습 초반에는 모델이 클수록 모든 시험에서 앞섰다. 데이터를 한 바퀴 다 돌리자 영상으로 행동을 맞히는 시험에서 1B와 14B의 정확도 차가 0.84%p로 줄었다. 같은 인코더로 실물 로봇팔 정책을 학습시킨 시험에서는 반대로 14B가 78.75%로 1B(67.5%)와의 차를 벌렸다. 실물 시험은 로봇팔 한 기종에서 과제 넷을 스무 번씩 시도한 결과다.

전문은 영상 예측 지표만 보고 모델 크기를 정했다면 실물에서 가장 잘한 14B를 고르지 못했을 것이라고 짚었다.

▶ 전문: https://blog.pebblous.ai/blog/openlam-latent-action-robot-model/ko/
#OpenLAM #피지컬AI #로봇학습 #잠재행동 #페블러스

---

## LinkedIn · Facebook (EN)

Robotics company Primotion and a group of Chinese researchers have released OpenLAM, a robot model trained on 21,968 hours of video with no action labels.

According to a preprint posted to arXiv on December 30 and not yet peer reviewed, OpenLAM compares two frames of the same video and encodes the motion between them as a vector. Other robot policies and video generators then use that vector as a training signal. Human first-person footage makes up most of the data, with robot demonstrations and simulation filling the rest. The team trained four sizes, from 1B to 14B parameters, and published the code.

Early in training, bigger was better on every test. After one full pass over the data, the accuracy gap between the smallest and largest models on an offline test that infers actions from video shrank to under a point. On a real robot arm, the same encoders pulled apart instead: the 14B version helped a policy succeed 78.75% of the time, against 67.5% for 1B. That arm test covered four tasks at twenty trials each on a single robot.

The full analysis notes that a team choosing model size from the video-prediction metric alone would have passed over the 14B encoder that did best on the physical robot.

▶ Read: https://blog.pebblous.ai/blog/openlam-latent-action-robot-model/en/
#OpenLAM #PhysicalAI #RobotLearning #LatentAction #Pebblous
