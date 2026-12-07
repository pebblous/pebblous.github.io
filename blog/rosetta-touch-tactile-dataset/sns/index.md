# SNS 홍보 글: Rosetta Touch 공개… 같은 기종 새 촉각 센서엔 실패

> 소스: blog/rosetta-touch-tactile-dataset
> 생성일: 2026-12-08
> URL (KO): https://blog.pebblous.ai/blog/rosetta-touch-tactile-dataset/ko/
> URL (EN): https://blog.pebblous.ai/blog/rosetta-touch-tactile-dataset/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

촉각 데이터셋 Rosetta Touch로 학습한 인코더가 센서 기종은 넘나들었지만 같은 기종의 다른 DIGIT에서는 힘을 읽지 못했다.

이탈리아 기술연구소(IIT)와 토리노 공과대학 연구진은 11월 30일 arXiv에 공개한 프리프린트(동료 심사 전)에서 힘 제어 로봇으로 촉각 센서 DIGIT, GelSight Mini, Daimon을 같은 힘 궤적으로 눌렀다. 센서 일곱 대에 걸쳐 65,805회를 누른 기록마다 가한 힘과 접촉 위치가 붙어 있다. 이 데이터로 학습한 인코더에서는 한 센서에 맞춘 판독기가 다른 기종에서도 거의 같은 성적을 냈다. 그러나 학습에 쓰지 않은 DIGIT 두 대에서는 정상력 R²가 0.95에서 0.62와 -0.02로 떨어졌다.

저자들은 인코더가 학습에 쓴 그 한 개체를 익힌 것으로 보인다고 적었다. 현장에서는 닳은 센서를 같은 모델의 새 제품으로 바꾸고, 라벨에는 기종 이름만 남는다. 같은 이름 아래 모델에게는 다른 기기의 기록이 섞일 수 있다.

촉각 데이터를 모으는 팀이 지금 확인할 것은 하나다. 기록마다 센서의 개체 번호와 교체 날짜가 남아 있는가.

▶ 전문: https://blog.pebblous.ai/blog/rosetta-touch-tactile-dataset/ko/
#RosettaTouch #촉각데이터셋 #촉각센서 #피지컬AI #페블러스

---

## LinkedIn · Facebook (EN)

An encoder trained on IIT's new Rosetta Touch tactile dataset read force across three sensor models, then failed on other units of the same model.

In a preprint posted to arXiv on November 30 and not yet peer reviewed, researchers at the Italian Institute of Technology and Politecnico di Torino describe a force-controlled robot pressing DIGIT, GelSight Mini and Daimon sensors along identical force trajectories. The dataset logs 65,805 presses across seven sensor units, each tagged with the applied force and contact point. After fine-tuning on it, a force readout fitted on one sensor worked on the others almost as well as their own.

Two DIGIT units held out of training told a different story. Normal-force R² fell to 0.62 on one and -0.02 on the other, worse than always guessing the mean. The authors write that the encoder appears to have learned the single unit it was trained on rather than the sensor model.

Labs routinely replace a worn sensor with a new one of the same model, and the data label usually records only the model name. Under that one name, a model may be looking at recordings from what amount to different devices.

For teams building tactile datasets, the check is whether each recording carries the unit serial number and replacement date.

▶ Read: https://blog.pebblous.ai/blog/rosetta-touch-tactile-dataset/en/
#RosettaTouch #TactileSensing #PhysicalAI #RobotData #Pebblous
