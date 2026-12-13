# SNS 홍보 글: 실물 로봇 시험장 PhAIL, 시뮬레이터 순위와 다른 성적표

> 소스: blog/phail-real-robot-benchmark/ko/index.html
> 생성일: 2026-12-14
> URL (KO): https://blog.pebblous.ai/blog/phail-real-robot-benchmark/ko/
> URL (EN): https://blog.pebblous.ai/blog/phail-real-robot-benchmark/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

로봇 데이터로 따로 학습하지 않은 OpenAI GPT-6.2 Astra가 실물 로봇 벤치마크 PhAIL에서 과제의 81.1%를 끝냈다.

Positronic Robotics 연구진은 12월 10일 프리프린트(동료 심사 전)로 이 결과를 내놓았다. Franka 로봇팔에서 시행 3,788회를 돌려 로봇 정책 8종과 언어모델 4종, 사람 원격조종을 한 완료율 척도에 올렸다. 사람은 95.6%였다. 시스템마다 시행이 100회에서 522회까지 달라, 연구진은 과제 난이도와 그날의 세팅 편차를 실력과 따로 추정하는 통계 모형으로 점수를 보정했다.

같은 정책 아홉 개를 공개 시뮬레이터 순위와 견주자 순서가 어긋났다. 한 세대 앞 모델인 GPT-6 Astra는 시뮬레이터 9위에서 실물 5위로 올라왔다. 저자들은 모델이 응답을 기다리는 동안에도 시뮬레이터 시계가 흐르는 규칙을 원인 중 하나로 꼽았다. 전문은 시뮬레이터를 아래쪽 후보를 거르는 데 쓰고 마지막 선택은 실물 시험으로 하는 편이 이 결과와 맞는다고 짚었다. 실물 시험은 한 연구실의 로봇팔 한 기종에서만 했다.

로봇 모델을 고르는 팀이 공급사 성공률을 받으면 먼저 볼 것은 시행 수와 제한 시간이 함께 적혀 있는가다.

▶ 전문: https://blog.pebblous.ai/blog/phail-real-robot-benchmark/ko/
#PhAIL #로봇벤치마크 #피지컬AI #시뮬레이터 #페블러스

---

## LinkedIn · Facebook (EN)

OpenAI's GPT-6.2 Astra, with no robot-specific training, completed 81.1% of tasks on PhAIL, a benchmark run on physical robot arms rather than in simulation.

Positronic Robotics released the results on December 10 in a preprint that has not been peer reviewed. The team ran close to four thousand graded trials on a Franka arm, scoring eight robot policies, four general-purpose language models and human teleoperators on a single completion rate. Humans finished 95.6%. Because each system got between 100 and 522 trials on uneven tasks and setups, the authors used a statistical model that separates skill from task difficulty and day-to-day setup variation.

The real-robot order did not match public simulator leaderboards for the same nine policies. GPT-6 Astra, the previous generation, sat 9th in simulation and 5th on the real robot. The authors blame partly a simulator clock that keeps running while a slow model is still thinking. The full analysis reads the result as favouring simulators for screening out weak candidates and physical trials for the final pick, with the caveat that every trial ran on one model of arm in one lab.

When a vendor quotes a robot success rate, the first thing to check is whether the trial count and time limit come with it.

▶ Read: https://blog.pebblous.ai/blog/phail-real-robot-benchmark/en/
#PhAIL #RobotBenchmark #PhysicalAI #Simulation #Pebblous
