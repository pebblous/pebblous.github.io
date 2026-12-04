# SNS 홍보 글: 휴머노이드 데이터셋 HuGEM, '어느 손' 지시 이행은 절반

> 소스: blog/hugem-humanoid-instruction-dataset/ko/index.html
> 생성일: 2026-12-05
> URL (KO): https://blog.pebblous.ai/blog/hugem-humanoid-instruction-dataset/ko/
> URL (EN): https://blog.pebblous.ai/blog/hugem-humanoid-instruction-dataset/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

휴머노이드 데이터셋 HuGEM의 두 지시문을 섞어 배운 로봇이 손 순서 시험에서 과제는 다 끝내고도 지시한 손 순서는 절반만 지켰다.

ETRI·UST 연구진이 12월 3일 arXiv에 올린 논문(동료 심사 전)은 유니트리 G1으로 모은 시연마다 지시문을 두 벌 달았다. "사과를 바구니에 담아라" 같은 목표 지시와, 어느 손으로 집고 건네줄지까지 적은 실행 지시다. 연구진은 엔비디아 GR00T N1.7을 붙이는 지시문만 바꿔 네 방식으로 학습시켰다. 두 지시를 섞어 배운 정책은 왼손을 먼저 쓰라는 지시를 16.7%만 따랐다.

실행 지시로만 배운 정책은 손 순서를 양손 모두 고르게 지켰다. 대신 목표 지시를 받자 성공률이 27.5%로 떨어졌다. 과제 성공률로 줄을 세우면 혼합 정책이 앞서고, 지시대로 했는지까지 세면 실행 지시만 배운 정책이 앞선다. 저자들은 시연의 60.6%가 오른손으로 시작하는 편향이 정책에 옮겨 갔다고 본다. 데이터셋은 아직 내려받을 수 없고, 실험은 로봇 한 종과 모델 한 종으로 했다.

전문은 이 결과를 지시문 라벨도 영상·관절 기록과 같은 무게로 점검해야 할 데이터 품질 항목이라는 근거로 짚었다.

▶ 전문: https://blog.pebblous.ai/blog/hugem-humanoid-instruction-dataset/ko/
#휴머노이드 #로봇학습데이터 #피지컬AI #데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

A robot trained on both instruction types in HuGEM, a new Korean humanoid dataset, finished every hand-order trial yet followed the requested hand order only half the time.

The ETRI and UST preprint, posted to arXiv on December 3 and not yet peer reviewed, pairs every Unitree G1 demonstration with two instructions. One is a goal instruction such as "put the apple in the basket." The other also names the picking hand and any handover. The team fine-tuned NVIDIA's GR00T N1.7 four ways, changing only the attached instructions. On left-hand-first instructions, the mixed policy complied just 16.7% of the time.

The policy trained only on execution instructions showed the opposite profile. It kept to the hand order equally well on both sides, yet its success rate fell to 27.5% on plain goal instructions. Ranked by task success, the mixed policy leads; counted by whether the robot did what it was told, the execution-only policy does. The authors trace the left-hand failures to the data, where 60.6% of demonstrations begin with the right hand. The dataset is not yet downloadable, and tests used one robot and one model.

The full article reads the result as evidence that instruction labels need the same quality checks as the video and joint records they describe.

▶ Read: https://blog.pebblous.ai/blog/hugem-humanoid-instruction-dataset/en/
#Humanoid #RobotLearning #PhysicalAI #DataQuality #Pebblous
