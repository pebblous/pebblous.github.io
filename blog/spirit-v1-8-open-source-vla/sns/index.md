# SNS 홍보 글: 로봇 모델 Spirit v1.8, 500시간 데이터로 전작 추월

> 소스: blog/spirit-v1-8-open-source-vla/ko/index.html
> 생성일: 2026-12-13
> URL (KO): https://blog.pebblous.ai/blog/spirit-v1-8-open-source-vla/ko/
> URL (EN): https://blog.pebblous.ai/blog/spirit-v1-8-open-source-vla/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

베이징 스타트업 스피릿 AI가 로봇 제어 모델 Spirit v1.8을 오픈소스로 공개했다.

회사는 12월 2일 연구 페이지에서 500시간으로 사전학습한 v1.8의 동작 예측 오차가 5,000시간으로 학습한 전작 v1.5보다 낮았다고 밝혔다. 코드는 깃허브에 MIT, 가중치는 허깅페이스에 Apache 2.0 라이선스로 올라 있다. 휴머노이드 Moz1이 처음 보는 66개 장면에서 치른 제로샷 시험의 성공률은 40.4%로, π0.5의 12.0%를 앞섰다.

회사는 그 근거로 모델 크기보다 데이터 손질을 든다. 로봇마다 다른 좌표계를 맞추고, 자동 검사로 프레임 누락과 지시에 어긋난 동작을 걸러 냈다. 학습 중에는 데이터 출처별 샘플링 비율도 고쳤다. 성적은 모두 회사가 자기 로봇에서 잰 값이고, 외부 기관이 다시 돌린 결과는 아직 없다.

자동 검사를 통과한 데이터의 95%가 사람 검토에서 품질 기준을 충족했다지만, 처음 모은 데이터 가운데 자동 검사에서 버려진 비율은 공개되지 않았다.

▶ 전문: https://blog.pebblous.ai/blog/spirit-v1-8-open-source-vla/ko/
#피지컬AI #로봇모델 #VLA #데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

Beijing startup Spirit AI has open-sourced Spirit v1.8, a robot control model it says learns more from less data.

On December 2 the company reported that v1.8, pre-trained on 500 hours of data, showed lower action-prediction error than its predecessor v1.5, which was trained on ten times as much. The code is on GitHub under the MIT license and the weights are on Hugging Face under Apache 2.0. In a zero-shot test across 66 scenes the Moz1 humanoid had never seen, v1.8 succeeded 40.4% of the time, against π0.5's 12.0%.

Spirit AI credits data handling over model size. It aligned coordinate frames that differ from robot to robot, ran automated checks for dropped frames and motions that stray from the instruction, and retuned the sampling mix across data sources during training. Every score was measured by the company on its own robots, and no outside group has yet rerun the tests.

The company says 95% of the data that survived its automated checks met its quality bar on human review, but it has not said how much of the original collection those checks threw out.

▶ Read: https://blog.pebblous.ai/blog/spirit-v1-8-open-source-vla/en/
#PhysicalAI #RobotLearning #VLA #DataQuality #Pebblous
