# SNS 홍보 글: 1인칭 영상 손 라벨 시험 EHLE 공개… 첫 관문은 손 찾기

> 소스: blog/ehle-egocentric-hand-annotation-benchmark/ko/index.html
> 생성일: 2026-12-07
> URL (KO): https://blog.pebblous.ai/blog/ehle-egocentric-hand-annotation-benchmark/ko/
> URL (EN): https://blog.pebblous.ai/blog/ehle-egocentric-hand-annotation-benchmark/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

Ropedia가 공개한 손 라벨 시험 EHLE에서 자동 주석 도구들은 손을 찾는 첫 단계부터 흔들렸다.

싱가포르의 1인칭 데이터 기업 Ropedia 연구팀은 12월 3일 심사 전 기술 보고서와 함께 로봇 학습용 5초 스테레오 영상 3,600개를 내놓았다. 손 교차, 장갑, 옆 사람 손처럼 까다로운 조건 13가지로 나눈 영상이다. 자사 제품 둘을 뺀 외부 도구 7종 가운데 가장 많이 놓친 도구는 촬영자 손의 35.8%를 찾지 못했다. 손을 찾은 뒤에도 누구 손인지, 어느 쪽 손인지는 따로 틀렸다. 공개 도구 EgoHand는 손이 엇갈리는 클립에서 5초 전체로 재면 좌우를 15.5% 잘못 붙였고, 손이 실제로 엇갈리는 1초 미만의 순간만 떼어 재면 31.0% 잘못 붙였다.

전문은 이 결과를 근거로, 라벨이 붙은 로봇 영상을 사는 쪽이 평균 정확도보다 손이 엇갈리거나 한 손만 보이는 순간의 정확도를 물어야 한다고 짚었다.

다만 시험을 만든 회사가 1위 제품도 만들었고, 정답 라벨은 그 제품의 출력을 사람이 고쳐 만든 것이다.

▶ 전문: https://blog.pebblous.ai/blog/ehle-egocentric-hand-annotation-benchmark/ko/
#EHLE #1인칭영상 #데이터라벨링 #데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

Automatic hand-labeling tools for first-person robot video still stumble at the first step, finding the hand, according to EHLE, a new exam released by Ropedia.

Ropedia, a Singapore company that collects egocentric data, published the benchmark on December 3 alongside a technical report on arXiv that has not been peer reviewed. Its five-second stereo clips are sorted into 13 hard conditions, from crossed hands and gloves to a bystander's hand reaching into view. Of the seven outside pipelines, the one that missed most failed to find 35.8% of the camera wearer's hands, and locating a hand did not mean a tool knew whose it was or which side it belonged to. EgoHand, a public tool, swapped left and right 15.5% of the time when scored across entire hand-crossing clips, and 31.0% when scored only on the fraction of a second in which the hands actually cross.

The full analysis takes this as a reason for buyers of labeled robot video to ask how accurate the labels are at the moments when hands cross or only one hand is visible, instead of settling for an overall accuracy figure.

One caveat: Ropedia built both the exam and its top-ranked pipeline, and the reference labels began as that pipeline's output before people corrected them.

▶ Read: https://blog.pebblous.ai/blog/ehle-egocentric-hand-annotation-benchmark/en/
#EHLE #EgocentricVideo #DataLabeling #DataQuality #Pebblous
