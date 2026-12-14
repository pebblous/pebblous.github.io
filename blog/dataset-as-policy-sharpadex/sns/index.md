# SNS 홍보 글: Dataset as Policy, 시연 조각 잇는 로봇 손 성공률 80%

> 소스: blog/dataset-as-policy-sharpadex/ko/index.html
> 생성일: 2026-12-15
> URL (KO): https://blog.pebblous.ai/blog/dataset-as-policy-sharpadex/ko/
> URL (EN): https://blog.pebblous.ai/blog/dataset-as-policy-sharpadex/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

로봇 손 시연 데이터를 다시 학습시키지 않고 잘게 잘라 이어 붙인 방식이 실물 과제 성공률 80%를 냈다.

Sharpa Robotics와 싱가포르 난양공대 연구진은 12월 9일 arXiv에 공개한 프리프린트(동료 심사 전) 「Dataset as Policy」에서 공개 데이터셋 SharpaDex의 시연을 손끝 힘이 걸리고 풀리는 순간마다 잘랐다. 22자유도 손 두 개로 59개 과제를 약 300시간 모은 데이터다. 코딩 에이전트는 새 과제마다 잡기·조작·놓기 조각을 골라 로봇 프로그램으로 엮었다. 같은 데이터로 미세조정한 VLA 모델 π0.5는 실물 시험 50회에서 한 번도 성공하지 못했고, 조각 없이 코드만 짠 같은 에이전트는 18%에 그쳤다.

같은 데이터가 통째로 학습될 때와 접촉 단위로 색인될 때 결과가 갈렸다. 손끝 힘 기록이 영상·관절과 같은 시각 축에 있었기에 조각의 경계를 자동으로 그을 수 있었다.

다만 논문에는 π0.5의 학습 설정이 없어, 0회가 모델 방식의 한계인지 학습 설정 탓인지는 아직 가를 수 없다.

▶ 전문: https://blog.pebblous.ai/blog/dataset-as-policy-sharpadex/ko/
#DatasetAsPolicy #SharpaDex #로봇학습데이터 #피지컬AI #페블러스

---

## LinkedIn · Facebook (EN)

A robot-hand dataset, cut into small contact snippets and stitched together by a coding agent, reached 80% success on real-robot tasks with no retraining.

In "Dataset as Policy," a preprint posted to arXiv on December 9 and not yet peer reviewed, researchers from Sharpa Robotics and Nanyang Technological University in Singapore split the demonstrations in the public SharpaDex dataset wherever fingertip force rises or falls. The dataset holds about 300 hours of teleoperation across 59 tasks, recorded with two 22-degree-of-freedom hands. For each new task, the agent picks grasp, manipulation and release snippets and wires them into a robot program. π0.5, a vision-language-action model fine-tuned on the same data, failed all 50 real-robot trials. The same agent writing control code without snippets managed 18%.

The split came from how the data was indexed. Fingertip force was logged on the same clock as video and joint state, so snippet boundaries could be drawn automatically.

The paper does not report how π0.5 was trained, so it cannot yet say whether its zero reflects the model approach or the training setup.

▶ Read: https://blog.pebblous.ai/blog/dataset-as-policy-sharpadex/en/
#DatasetAsPolicy #SharpaDex #RobotLearning #PhysicalAI #Pebblous
