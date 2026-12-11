# SNS 홍보 글: 로봇 학습 데이터 RoboCap-10k, 일터 손 작업 1만 시간 공개

> 소스: blog/robocap-10k-egocentric-work-dataset/ko/index.html
> 생성일: 2026-12-11
> URL (KO): https://blog.pebblous.ai/blog/robocap-10k-egocentric-work-dataset/ko/
> URL (EN): https://blog.pebblous.ai/blog/robocap-10k-egocentric-work-dataset/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

11개국 노동자가 근무 중 모자형 카메라로 찍은 손 작업 1만 시간이 RoboCap-10k라는 이름으로 공개됐다.

Grounded Superintelligence와 BitRobot 연구진은 11월 20일 arXiv에 프리프린트(동료 심사 전)를 올리고 데이터를 Hugging Face에 풀었다. 논문에 따르면 착용자는 배우나 크라우드워커가 아니라 협력 기업의 기존 직원이다. 이들은 유급 근무 중에 대본 없이 재봉, 수확, 조립 같은 평소 일을 했다. 영상마다 머리 궤적, 양손 관절 위치, 문장 캡션이 붙었고 라이선스는 상업 이용을 허용하는 CC BY 4.0이다.

논문은 라벨 정확도를 수치로 앞세웠다. 손 관절 위치 오차는 모션캡처 시험에서 4.5mm, 회사 내부 시험에서 9.2mm다. 다만 두 값은 별도 시험 영상에서 잰 것이고, 본체의 3D 라벨은 모두 모델이 추정했다. 캡션은 Gemini 3.8 Flash가 달았고, 논문 안에 이 데이터로 로봇 정책을 학습시킨 실험은 없다.

전문은 일터 1인칭 데이터를 들일 때 확인할 것으로 둘을 짚었다. 라벨 오차를 본체와 같은 조건에서 쟀는가, 그리고 착용자 동의서 문안과 녹화 거부 절차를 제공자가 직접 밝혔는가.

▶ 전문: https://blog.pebblous.ai/blog/robocap-10k-egocentric-work-dataset/ko/
#RoboCap10k #피지컬AI #로봇학습데이터 #데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

A new open dataset, RoboCap-10k, holds 10,000 hours of hand work filmed by employees in 11 countries during their regular paid shifts.

Researchers at Grounded Superintelligence and BitRobot released the data on Hugging Face alongside a preprint posted to arXiv on November 20, which has not yet been peer reviewed. The wearers were existing staff at partner companies rather than actors or crowdworkers. They wore a 250g cap fitted with six cameras while sewing, harvesting, cutting food or assembling parts, with no script. Each clip carries head trajectory, joint positions for both hands and text captions, under a CC BY 4.0 license that allows commercial use.

The paper leads with label accuracy. Hand-joint error was 4.5mm on a motion-capture test set and 9.2mm on an internal company test. Both figures come from separate test footage, however, and every 3D label in the main dataset is a model estimate. Gemini 3.8 Flash wrote the captions, and the paper contains no experiment that trains a robot policy on the data.

The full analysis sets out what buyers of workplace video should check: whether label error was measured under the same conditions as the main footage, and whether the provider publishes the consent form and the process for wearers to refuse recording.

▶ Read: https://blog.pebblous.ai/blog/robocap-10k-egocentric-work-dataset/en/
#RoboCap10k #PhysicalAI #RobotLearning #DataQuality #Pebblous
