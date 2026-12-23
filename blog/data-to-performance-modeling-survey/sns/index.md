# SNS 홍보 글: 데이터 품질과 AI 성능, 연구는 어디까지 예측하나

> 소스: blog/data-to-performance-modeling-survey/ko/index.html
> 생성일: 2026-12-23
> URL (KO): https://blog.pebblous.ai/blog/data-to-performance-modeling-survey/ko/
> URL (EN): https://blog.pebblous.ai/blog/data-to-performance-modeling-survey/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

데이터를 고치면 AI 성능이 얼마나 오르는지 다룬 논문 259편을 인용망으로 엮어 보니, 데이터 개입에서 현장 지표와 예산까지 한 번에 잇는 연구는 없었다.

지도는 사람이 고른 대표 논문 58편에서 출발해 Semantic Scholar 인용망을 거슬러 올라가며 넓혔고, 군집화하자 여섯 학파가 나왔다. 고리 하나하나는 꽤 잘 풀려 있다. 작은 실험으로 데이터 혼합의 효과를 예측하고, 같은 데이터로 학습한 모델이 시드마다 갈린다는 사실을 측정하고, 비용 안에서 필요한 데이터 양을 계획한다. 그러나 결과의 흔들림을 다룬 핵심 논문 6편과 스케일링·수집 학파 29편 사이에는 직접 인용이 한 건도 없다.

데이터를 고칠지 정하는 팀에게는 이 끊김이 곧 위험이다. 평균 손실만 예측하는 도구는 틀린 처방을 낼 수 있다. 개입의 효과가 실행 간 흔들림보다 작을 수 있고, 한 클래스의 오류를 다른 클래스로 옮겨 놓을 수도 있다. 초록이 있는 215편 가운데 재현율이나 오탐률로 성과를 말한 논문은 한 편도 없었다.

다만 '없다'는 모두 이 259편 안에서의 말이고, 지도는 2024년 이후 연구를 거의 보지 못한다.

▶ 전문: https://blog.pebblous.ai/blog/data-to-performance-modeling-survey/ko/
#데이터품질 #데이터중심AI #스케일링법칙 #문헌지도 #페블러스

---

## LinkedIn · Facebook (EN)

A citation map of 259 papers on how training data shapes model performance finds no study that runs the whole chain, from a data intervention through to field metrics and a budget.

The map starts from 58 hand-picked core papers and grows outward through the Semantic Scholar citation graph. Louvain clustering splits it into six schools. Each link in the chain is reasonably well covered. Small proxy runs predict how a data mixture changes loss, variance studies show that models trained on the same data diverge across seeds, and learning-curve work plans how much data a target needs within a cost. Yet six core papers on run-to-run variance share no direct citation with the 29-paper scaling and collection school.

For teams deciding which data to fix, that gap is a practical risk. A tool that predicts only average loss can prescribe the wrong change: the effect may be smaller than run-to-run noise, or it may move errors from one class to another. Of the 215 papers with abstracts, none reports results in terms of recall, false-positive rate, sensitivity or specificity.

The caveat is scope. Every "none" here means none among these 259 papers, and the map barely sees work published after 2024.

▶ Read: https://blog.pebblous.ai/blog/data-to-performance-modeling-survey/en/
#DataQuality #DataCentricAI #ScalingLaws #MachineLearning #Pebblous
