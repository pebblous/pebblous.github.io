# SNS 홍보 글: GPT-6가 환자 기록 없이 짠 뇌졸중 예측 모델, 정확도는 거의 동일

> 소스: blog/gpt-6-astra-stroke-model-without-patient-data/ko/index.html
> 생성일: 2027-01-02
> URL (KO): https://blog.pebblous.ai/blog/gpt-6-astra-stroke-model-without-patient-data/ko/
> URL (EN): https://blog.pebblous.ai/blog/gpt-6-astra-stroke-model-without-patient-data/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

GPT-6 Astra가 환자 기록을 한 건도 보지 않고 쓴 뇌졸중 예측 공식이 실제 환자 기록으로 적합한 모델과 거의 같은 성적을 냈다.

12월 25일 arXiv에 공개된 프리프린트(동료 심사 전)에서 연구진은 국제뇌졸중시험(IST)의 변수 정의 25개만 모델에 주고 공식을 쓰게 했다. 공식은 결과를 보기 전에 저장소에 커밋해 고정했고, 시험 후기에 등록된 환자들로 한 번만 채점했다. 6개월 사망 또는 의존을 가려내는 C 통계량은 0.788로, 훈련 세트 환자 기록으로 적합한 로지스틱 모델의 0.794에 근접했고 시험 연구진의 기존 예후 모델보다 높았다.

논문은 이 성적을 환자 1,912명 분량으로 환산했다. 학습 곡선에서 보간한 추정치이고 주 결과에만 해당한다. 저자들은 기록이 부족한 병원에서 공식을 먼저 쓰고 고정한 뒤 검증하는 순서를 저렴한 출발점으로 제안한다.

다만 모델이 가정한 결과 발생률은 IST 논문에 발표된 값과 거의 같았고, IST 데이터는 2011년부터 공개돼 있었다. 저자들도 이를 유리한 검증 조건이라 적고, 한 번도 발표되지 않은 데이터로 다시 시험해야 한다고 밝혔다.

▶ 전문: https://blog.pebblous.ai/blog/gpt-6-astra-stroke-model-without-patient-data/ko/
#GPT6 #의료AI #뇌졸중 #예측모델 #페블러스

---

## LinkedIn · Facebook (EN)

GPT-6 Astra wrote a stroke prognosis formula without seeing a single patient record, and it came close to matching a model trained on real patients.

In a preprint posted to arXiv on December 25 and not yet peer reviewed, two researchers gave the model only the definitions of 25 variables from the International Stroke Trial. Its formula was committed to a repository and frozen before any outcomes were opened, then scored once on 7,578 patients enrolled later in the trial. Its C-statistic for death or dependency at six months was 0.788. A logistic model fit to 11,707 training patients reached 0.794, and the trial investigators' own prognostic model scored below both.

The paper puts the model's prior knowledge at the equivalent of 1,912 patients, an estimate interpolated from a learning curve that applies only to the primary outcome. The authors pitch the write-freeze-validate sequence as a cheap starting point for hospitals short on records.

The catch is that the outcome rates the model assumed were almost identical to those published from the trial, whose data has been public since 2011. The authors call that a favorable test condition and say the method still has to be tried on data that has never been published.

▶ Read: https://blog.pebblous.ai/blog/gpt-6-astra-stroke-model-without-patient-data/en/
#GPT6 #MedicalAI #Stroke #PredictionModels #Pebblous
