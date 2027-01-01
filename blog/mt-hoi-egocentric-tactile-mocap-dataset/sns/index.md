# SNS 홍보 글: 손 접촉 데이터셋 MT-HOI 발표… 실패 장면도 수록

> 소스: blog/mt-hoi-egocentric-tactile-mocap-dataset/ko/index.html
> 생성일: 2027-01-02
> URL (KO): https://blog.pebblous.ai/blog/mt-hoi-egocentric-tactile-mocap-dataset/ko/
> URL (EN): https://blog.pebblous.ai/blog/mt-hoi-egocentric-tactile-mocap-dataset/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

메이퇀 연구진이 1인칭 영상·촉각 장갑·모션캡처를 한 시계에 맞춰 약 100시간 녹화한 손 접촉 데이터셋 MT-HOI를 공개했다.

12월 arXiv에 올라온 논문에 따르면 과제는 454종, 물체는 219종이다. 카메라에서는 손가락이 물체 뒤로 숨기 쉽다. 그래서 사람 주석자가 영상과 장갑 압력, 모션캡처 손 자세를 함께 보고 손과 물체 한 쌍마다 닿은 구간을 표시했다. 물체가 손에서 미끄러지는 장면처럼 일부러 연출한 조작 실패도 넣었다. 논문이 견준 기존 데이터셋 14종 가운데 실패 장면을 따로 표시한 것은 MT-HOI 하나다.

라벨 품질을 판단할 숫자는 아직 없다. 논문은 주석자 수와 주석자끼리의 일치율을 밝히지 않았고, 이 데이터로 학습한 모델도 없다. 프로젝트 페이지의 데이터 링크는 1월 1일 기준 비어 있다.

다만 실패 장면은 연출한 것이라, 현장에서 저절로 일어나는 실패와 분포가 다를 수 있다.

▶ 전문: https://blog.pebblous.ai/blog/mt-hoi-egocentric-tactile-mocap-dataset/ko/
#MTHOI #촉각센서 #로봇데이터 #피지컬AI #페블러스

---

## LinkedIn · Facebook (EN)

Researchers at Meituan have released MT-HOI, a hand-contact dataset that records about 100 hours of object handling with head-mounted cameras, tactile gloves and motion capture running on a shared clock.

According to the paper, posted to arXiv in December, the recordings cover 454 tasks and 219 objects. Cameras often lose fingers behind the object they are holding, so human annotators reviewed video, glove pressure and motion-capture hand poses together and marked each span where a hand touched an object. The team also staged manipulation failures, such as an object slipping from the grip. Of the 14 existing datasets the paper compares against, MT-HOI is the only one that marks failure events.

The paper gives no figures for judging label quality. It does not say how many annotators worked on the data or how closely their labels agreed, and it trains no model on the dataset. As of January 1, the data link on the project page led nowhere.

The failures were also staged, and may not match the way grasps go wrong on their own outside the lab.

▶ Read: https://blog.pebblous.ai/blog/mt-hoi-egocentric-tactile-mocap-dataset/en/
#MTHOI #TactileSensing #RobotData #PhysicalAI #Pebblous
