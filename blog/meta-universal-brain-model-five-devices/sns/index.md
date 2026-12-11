# SNS 홍보 글: 메타 Universal Brain Model, 뇌 장비 다섯 종 통합 해독

> 소스: blog/meta-universal-brain-model-five-devices/ko/index.html
> 생성일: 2026-12-12
> URL (KO): https://blog.pebblous.ai/blog/meta-universal-brain-model-five-devices/ko/
> URL (EN): https://blog.pebblous.ai/blog/meta-universal-brain-model-five-devices/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

메타 FAIR가 뇌파와 fMRI 등 다섯 가지 뇌 측정 장비의 기록을 한 모델로 읽는 Universal Brain Model을 공개했다.

12월 9일 GitHub에 올라온 논문(동료 심사 전)에 따르면 이 모델은 공개 연구 526편에서 모은 뇌 기록 11만 3천 시간으로 학습했다. 과제 74개로 된 평가 묶음 NeuralBench에서 비교 모델 60개를 제치고 다섯 장비 모두 종합 1위를 했다. 다만 1위 성적은 공개되지 않은 Large 모델의 것이다. 내려받을 수 있는 작은 모델 넷은 논문 실험과 다른 설정으로 학습됐다.

학습 시간의 91%는 두개내 뇌파와 두피 뇌파다. 뇌자도와 fNIRS는 각각 1,600시간과 1,500시간에 그친다. 연구진은 표본 추출 비율을 조정해 이 편중을 줄였지만, 그래도 원본 기록이 늘어나지는 않는다.

전문은 같은 1위라도 장비마다 근거의 두께가 다르다고 짚었다. 기록이 가장 적은 fNIRS에서 나온 1위와 두개내 뇌파에서 나온 1위는 같은 무게로 읽을 수 없다.

▶ 전문: https://blog.pebblous.ai/blog/meta-universal-brain-model-five-devices/ko/
#UniversalBrainModel #뇌기초모델 #메타FAIR #학습데이터 #페블러스

---

## LinkedIn · Facebook (EN)

Meta FAIR has released Universal Brain Model, a single model that reads brain recordings from five kinds of devices, from scalp EEG and MEG to fMRI.

The paper, posted to GitHub on December 9 and not yet peer reviewed, says the model was trained on recordings pooled from 526 public studies. On NeuralBench, a 74-task evaluation suite, it ranked first on every device against 60 comparison models. Those first-place scores belong to a Large model that was not released; the four smaller models on Hugging Face were trained with a different setup from the paper's experiments.

Intracranial and scalp EEG make up 91% of the training hours. MEG has 1,600 hours and fNIRS 1,500. The researchers rebalanced sampling to reduce the skew, so the model sees the same small pool of MEG and fNIRS recordings more often.

The full analysis reads the "first on all five" result against that data table. A lead earned on fNIRS, the device with the least data, rests on thinner evidence than one earned on intracranial EEG.

▶ Read: https://blog.pebblous.ai/blog/meta-universal-brain-model-five-devices/en/
#UniversalBrainModel #BrainFoundationModel #MetaFAIR #TrainingData #Pebblous
