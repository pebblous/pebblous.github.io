# SNS 홍보 글: Echo-RoboWorld 월드 모델, 생성 영상은 20%까지만 이득

> 소스: blog/echo-roboworld-world-model-robot-data/ko/index.html
> 생성일: 2026-12-20
> URL (KO): https://blog.pebblous.ai/blog/echo-roboworld-world-model-robot-data/ko/
> URL (EN): https://blog.pebblous.ai/blog/echo-roboworld-world-model-robot-data/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

월드 모델 Echo-RoboWorld의 생성 영상을 시뮬레이터 화면의 20%에 섞자 로봇 정책 성적이 올랐고, 더 섞자 떨어졌다.

홍콩대와 JD 산하 연구소 등이 참여한 연구진은 12월 11일 arXiv에 공개한 논문에서 이 모델을 로봇 데이터 공급원으로 제안했다. 모델은 머리 카메라 첫 화면과 양팔 끝의 궤적을 받아 그다음 장면을 영상으로 그린다. 저자들은 생성 영상을 원래 명령 행동과 묶어 다른 정책의 학습 데이터로 쓴다. RoboTwin 시뮬레이터 실험에서 20% 비율은 장면을 그대로 둔 조건의 Elo 점수를 52 올렸고, 그보다 높은 비율은 모두 기준선 아래로 내려갔다.

조명과 배경을 무작위로 바꾼 조건에서는 60%까지 점수가 계속 올랐다. 합성 로봇 데이터를 섞는 팀에게 적정 비율은 정책이 일할 환경에 따라 달라진다는 기록이다.

다만 비율 실험은 시뮬레이터 안에서만 했고, 생성 영상으로 배운 정책을 실물 로봇에서 잰 성공률은 논문에 없다.

▶ 전문: https://blog.pebblous.ai/blog/echo-roboworld-world-model-robot-data/ko/
#월드모델 #로봇데이터 #합성데이터 #피지컬AI #페블러스

---

## LinkedIn · Facebook (EN)

Mixing video from the Echo-RoboWorld world model into 20% of a robot's simulator training frames improved its policy score; mixing in more made it worse.

The model, released on arXiv on December 11 by a team including the University of Hong Kong and a JD research lab, takes a head-camera frame and the planned path of both arm tips, then renders the scene that follows as video. The authors pair that video with the original commands and propose it as training data for other robot policies.

In their RoboTwin simulator experiment, the 20% share lifted the policy's Elo score by 52 in an unperturbed scene. Every higher share pushed it below the baseline. When lighting and backgrounds were randomized, the score kept climbing up to a 60% share.

For teams blending synthetic robot data into training, the result suggests the right share depends on how closely test conditions match where the policy will work. Each generated clip also ships in an audit unit that records its commands and source but always leaves task success marked unknown.

The ratio tests ran only in simulation, and the paper reports no success rate for a policy trained on generated video running on a real robot.

▶ Read: https://blog.pebblous.ai/blog/echo-roboworld-world-model-robot-data/en/
#WorldModels #RobotLearning #SyntheticData #PhysicalAI #Pebblous
