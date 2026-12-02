# SNS 홍보 글: MatterGen 등 합성 결정 구조 사전학습, 일곱 과제 모두 개선

> 소스: blog/mattergen-synthetic-crystal-pretraining/ko/index.html
> 생성일: 2026-12-03
> URL (KO): https://blog.pebblous.ai/blog/mattergen-synthetic-crystal-pretraining/ko/
> URL (EN): https://blog.pebblous.ai/blog/mattergen-synthetic-crystal-pretraining/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

조지아공대 연구진이 컴퓨터로 만든 결정 구조만으로 소재 물성 예측 모델을 사전학습해 MatBench 7과제 모두에서 오차를 줄였다.

11월 17일 arXiv에 공개되고 NeurIPS 2026 AI4Mat 워크숍에 채택된 논문은 구조를 세 방식으로 만들었다. 마이크로소프트의 생성 모델 MatterGen, 기존 구조를 흔든 뒤 다시 안정시키는 섭동·완화, 대칭 규칙으로 뼈대를 늘어놓는 프로토구조 열거다. 구조를 안정시키는 단계에는 DFT 계산 대신 머신러닝 퍼텐셜 MACE-MP를 썼다. 실측 데이터와 똑같이 2만 개씩 맞춘 비교에서 MatterGen의 평균 오차 감소율은 31.8%로 실측에 가장 가까웠다. 그러나 모든 과제에서 앞선 합성원은 없었다.

프로토구조를 16.5만 개로 늘리자 실측 기준보다 8과제 중 7과제에서 오차가 낮았다. 다만 학습 에폭을 고정해 연산량도 함께 늘었고, 저자들은 두 효과를 분리하지 못했다고 적었다. 실측 데이터를 같은 양으로 늘린 조건은 논문에 없다.

전문은 합성원을 고를 때 평균 대신 과제별 표를 보고, 데이터 증가와 연산 증가를 나눠 읽어야 한다고 짚었다.

▶ 전문: https://blog.pebblous.ai/blog/mattergen-synthetic-crystal-pretraining/ko/
#MatterGen #합성데이터 #소재AI #사전학습 #페블러스

---

## LinkedIn · Facebook (EN)

Pretraining a materials property model only on computer-made crystal structures beat starting from scratch on all seven MatBench tasks, according to a new paper from the Georgia Institute of Technology.

The preprint, posted to arXiv on November 17 and accepted to the NeurIPS 2026 AI4Mat workshop, built structures three ways: sampling Microsoft's MatterGen generative model, perturbing known structures and letting them relax again, and enumerating protostructures from symmetry rules. Relaxation used the machine-learned potential MACE-MP in place of DFT calculations. With every source held to 20,000 structures, the same size as the real-data set, MatterGen cut average error by 31.8%, the closest of the three to real Materials Project data. No synthetic source won every task.

Scaled up to 165,000, protostructures posted lower error than the real-data reference on seven of eight tasks. Pretraining ran for a fixed number of epochs, so compute grew along with the data, and the authors say the experiment cannot separate the two. The paper has no condition with real data scaled to the same size.

The full analysis argues that a synthetic source should be chosen from the per-task results, and that a scaling gain should be checked for added compute before it is credited to data.

▶ Read: https://blog.pebblous.ai/blog/mattergen-synthetic-crystal-pretraining/en/
#MatterGen #SyntheticData #MaterialsScience #Pretraining #Pebblous
