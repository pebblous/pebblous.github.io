# SNS 홍보 글: 시계열 시험지 ACU-Bench, 글과 기록의 충돌 라벨 공개

> 소스: blog/acu-bench-multimodal-forecasting-text-conflict
> 생성일: 2026-11-30
> URL (KO): https://blog.pebblous.ai/blog/acu-bench-multimodal-forecasting-text-conflict/ko/
> URL (EN): https://blog.pebblous.ai/blog/acu-bench-multimodal-forecasting-text-conflict/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

시계열 기록과 거기 딸린 글이 서로 맞는지를 라벨로 단 예측 데이터셋 ACU-Bench가 공개됐다.

11월 13일 arXiv에 올라온 프리프린트(동료 심사 전)에서 가나자와대와 버지니아공대 연구진은 날씨 관측소 기온, 금융 시세, 위키백과 접속량의 글과 수치 구간 1,762쌍을 모았다. 쌍마다 글이 최근 추세와 같은 방향인지, 반대인지, 방향을 밝히지 않았는지를 붙였다. 사전학습 모델 10개를 추가 학습 없이 시험하자, 반대 방향의 글을 받은 모델 6개는 글이 없을 때보다 오차가 커졌다.

기록도 글도 각각은 멀쩡한데 함께 넣으면 예측이 흔들린다는 뜻이다. 연구진의 수정 폭 제한 규칙은 Qwen3-8B의 오차를 글을 넣은 예측보다 21.98% 줄였다. 글을 넣지 않은 예측과 비교하면 개선은 2.04%다.

규칙이 한 일의 대부분은 글이 키운 오차를 되돌린 것이다. 충돌 라벨도 글이 틀렸다는 판정이 아니라 과거 추세와 방향이 반대라는 표시여서, 허위 정보 탐지용 정답으로 쓰기는 어렵다.

▶ 전문: https://blog.pebblous.ai/blog/acu-bench-multimodal-forecasting-text-conflict/ko/
#ACUBench #시계열예측 #멀티모달 #데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

A new forecasting dataset, ACU-Bench, labels whether time series records and the text attached to them point the same way.

Researchers at Kanazawa University and Virginia Tech posted the benchmark to arXiv on November 13 as a preprint that has not been peer reviewed. It pairs text with numeric windows from weather station temperatures, financial prices and Wikipedia pageviews, 1,762 pairs in all, and marks each text as aligned with the recent trend, conflicting with it, or silent on direction. Run without any further training, six of the 10 pretrained models tested made larger errors when handed conflicting text than when given no text at all.

Each source can be sound on its own and still pull a forecast off course once the two are combined. The authors' revision-control rule cut Qwen3-8B's error by 21.98% relative to its text-conditioned forecast. Measured against the forecast with no text, the gain is 2.04%, so most of the rule's work is undoing damage the text had done.

A conflicting label marks a text that runs against the past trend, which is different from a text that is false, so the labels are a poor fit for training misinformation filters.

▶ Read: https://blog.pebblous.ai/blog/acu-bench-multimodal-forecasting-text-conflict/en/
#ACUBench #TimeSeriesForecasting #MultimodalAI #DataQuality #Pebblous
