# SNS 홍보 글: 로봇 화면 편집 모델 샤오미 U1, 낯선 배치 성공률 82%

> 소스: blog/xiaomi-robotics-u1-embodied-editing/
> 생성일: 2026-12-07
> URL (KO): https://blog.pebblous.ai/blog/xiaomi-robotics-u1-embodied-editing/ko/
> URL (EN): https://blog.pebblous.ai/blog/xiaomi-robotics-u1-embodied-editing/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

샤오미 로보틱스의 화면 편집 모델 U1로 고친 시연을 섞어 배운 로봇이 처음 보는 배치에서 성공률을 11.1%에서 82.2%로 올렸다.

연구진이 12월 1일 arXiv에 공개하고 이튿날 2판으로 바꾼 프리프린트(동료 심사 전)에 따르면, U1은 로봇 머리와 양 손목 카메라 세 화면을 함께 받아 시점끼리 어긋나지 않게 고쳐 그린다. 연구진은 배경, 식탁보, 조명, 방해 물체만 바꾼 화면을 원본과 반반 섞어 자사 정책 XR-1을 학습시켰다. 시연 1~8시간짜리 실물 과제 5종에서 낸 결과다. 시뮬레이션 벤치마크 RoboDojo 12과제에서는 같은 조건의 성공률이 16.3%에 그쳤다.

새 시연을 모으지 않고 이미 찍은 화면만 바꿔 다양성을 채운 방식이다. 크게 오른 칸은 정책이 가장 약했던 처음 보는 배치였고, 이미 본 배치는 덜 움직였다. 편집 화면은 정책에 넣기 전에 따로 거르지 않았다. 전문은 U1이 원본 보존 항목에서 2위였던 만큼 출력 단계의 불량률을 따로 재 둘 필요가 있다고 짚었다.

다만 편집 화면 대신 실제 시연을 같은 양 더 모아 학습한 비교는 논문에 없어, 편집이 시연을 얼마만큼 대신하는지는 아직 답할 수 없다.

▶ 전문: https://blog.pebblous.ai/blog/xiaomi-robotics-u1-embodied-editing/ko/
#샤오미U1 #로봇학습데이터 #합성데이터 #데이터증강 #페블러스

---

## LinkedIn · Facebook (EN)

Xiaomi Robotics trained a robot policy on demonstrations partly redrawn by its new U1 editing model, and success on table layouts the robot had never seen rose from 11.1% to 82.2%.

The work appeared on arXiv as a preprint on December 1, was revised the next day, and has not been peer reviewed. U1 takes the views from a robot's head and wrist cameras and redraws them together, keeping all three consistent. The team mixed views with new backgrounds, tablecloths, lighting or distractor objects half-and-half with the originals to train its XR-1 policy on five real-world tasks, each with one to eight hours of demonstrations. On the 12-task RoboDojo simulation benchmark, the same recipe reached only 16.3%.

The approach adds variety without collecting new demonstrations. Success jumped where the policy had been weakest, while layouts it had already seen moved less. The edited views went into training without a second filter, and the full article argues that, since U1 placed second on preserving untouched pixels, the defect rate of its output deserves its own measurement.

What the paper leaves open is the comparison that matters for data budgets: no policy was trained on the same amount of extra real demonstrations in place of the edited views.

▶ Read: https://blog.pebblous.ai/blog/xiaomi-robotics-u1-embodied-editing/en/
#XiaomiRobotics #RobotLearning #SyntheticData #DataAugmentation #Pebblous
