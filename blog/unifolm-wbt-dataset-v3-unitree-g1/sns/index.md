# SNS 홍보 글: 유니트리 G1 조작 데이터 UnifoLM-WBT V3, 300시간 공개

> 소스: blog/unifolm-wbt-dataset-v3-unitree-g1
> 생성일: 2026-12-21
> URL (KO): https://blog.pebblous.ai/blog/unifolm-wbt-dataset-v3-unitree-g1/ko/
> URL (EN): https://blog.pebblous.ai/blog/unifolm-wbt-dataset-v3-unitree-g1/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

유니트리가 휴머노이드 G1의 전신 조작 데이터 UnifoLM-WBT-Dataset V3.0을 허깅페이스에 공개했다.

유니트리는 12월 17일 발표 글에서 300시간 이상, 과제 213개, 침실·주방·물류·매장 등 장면 여덟 곳을 담았다고 밝혔다. 사람이 원격으로 G1을 조종하며 모은 기록이고, 프레임마다 카메라 4대 영상과 관절 상태, 조종자 자세(SMPL)가 함께 들어 있다. 과제마다 저장소가 따로 있어 필요한 과제만 스트리밍으로 받을 수 있다.

전문은 저장소 213개의 설정 파일과 데이터 카드를 모두 열어 셌다. 라이선스는 전부 Apache 2.0으로 상업적 이용이 허용된다. 기록은 모두 초당 30프레임인데, 발표 글 댓글란에는 전신 제어기 SONIC이 50Hz로 돈다는 지적이 달렸다. 앞선 판을 학습에 쓴 VioLA 연구진도 이 데이터를 50Hz로 변환해 썼다. 손끝 장치별 분량은 BrainCo 손이 64.6%, Dex1 집게가 2.7%로 한쪽에 몰려 있다.

데이터 카드 어디에도 성공·실패 표시나 에피소드를 거른 기준은 없다. 실패한 시도가 섞였는지는 받는 쪽이 영상을 표본으로 열어 봐야 안다.

▶ 전문: https://blog.pebblous.ai/blog/unifolm-wbt-dataset-v3-unitree-g1/ko/
#유니트리 #휴머노이드 #로봇데이터셋 #피지컬AI #페블러스

---

## LinkedIn · Facebook (EN)

Unitree has released UnifoLM-WBT-Dataset V3.0, a whole-body manipulation dataset for its G1 humanoid, on Hugging Face.

Announced on December 17, the release covers more than 300 hours of teleoperation across 213 tasks in eight settings, from bedrooms and kitchens to warehouses and shops. Each frame ties video from four cameras to the robot's joint state and the operator's body pose in SMPL format. Every task sits in its own repository, so users can stream only the tasks they need.

The full article opens the config files and dataset cards of all 213 repositories. Every one carries an Apache 2.0 license, which allows commercial use. Every one is also recorded at 30 frames per second, while a commenter under the release post pointed out that the SONIC whole-body controller runs at 50Hz. The VioLA team, which trained on an earlier version, converted the data to 50Hz first. Coverage is lopsided by end-effector: the BrainCo hand accounts for 64.6% of the hours and the Dex1 gripper for 2.7%.

No dataset card marks success or failure or says how episodes were filtered. Whether failed attempts are mixed in can only be settled by sampling the video.

▶ Read: https://blog.pebblous.ai/blog/unifolm-wbt-dataset-v3-unitree-g1/en/
#Unitree #Humanoid #RobotDatasets #PhysicalAI #Pebblous
