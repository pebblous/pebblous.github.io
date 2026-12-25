# SNS 홍보 글: 데이터 품질을 높이면 AI 성능은 얼마나 좋아질까?

> 소스: blog/data-to-performance-modeling-survey/ko/index.html
> 생성일: 2026-12-23 · 개정 2026-12-25 (이슈 #3819: 제목·요약 개정에 맞춰 다시 씀)
> URL (KO): https://blog.pebblous.ai/blog/data-to-performance-modeling-survey/ko/
> URL (EN): https://blog.pebblous.ai/blog/data-to-performance-modeling-survey/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

데이터 품질을 높이면 AI 성능은 얼마나 좋아질까? 데이터를 고치는 팀이 학습 전에 가장 알고 싶은 답이다.

알루미늄 부품의 기공 결함을 찾는 공장을 떠올려 보자. 사진을 더 찍을지, 라벨을 고칠지, 결함 사진을 합성할지 정해야 한다. 평균 정확도만 보면 틀리기 쉽다. 한 연구에서는 데이터 증강 하나로 평균 정확도는 올랐는데, 특정 클래스 정확도는 68%에서 46%로 떨어졌다. 공장이 실제로 지켜야 하는 것은 결함을 놓치지 않는 재현율과 정상품을 결함으로 잘못 부르는 오탐률, 그리고 예산이다.

논문 259편을 인용 관계로 엮어 지도를 그려 보니, 연구는 단계마다 잘 풀려 있었다. 작은 실험으로 데이터 혼합의 효과를 예측하고, 같은 데이터로 다시 학습해도 결과가 흔들린다는 것을 측정하고, 목표 성능에 필요한 데이터 양을 계획한다. 다만 이 단계들이 서로 이어져 있지 않았다. 조사 범위 안에서는 데이터 개선 하나가 여러 현장 지표를 함께 맞출지 학습 전에 예측하고, 그 결과를 비용 결정까지 잇는 연구를 확인하지 못했다.

이 글은 그 빈자리를 지도와 최근 연구로 짚고, 페블러스가 데이터 그린하우스에서 이어 갈 연구 방향을 적었다.

▶ 전문: https://blog.pebblous.ai/blog/data-to-performance-modeling-survey/ko/
#페블러스 #데이터클리닉 #데이터품질 #데이터중심AI #합성데이터

---

## LinkedIn · Facebook (EN)

If you fix the data, how much better does AI get? It is the question every team that cleans or adds data wants answered before training.

Picture a factory that inspects machined aluminium parts for porosity. It has to choose between taking more photos, fixing labels or synthesizing defect images. Average accuracy is a poor guide. In one study a single augmentation raised average accuracy while one class fell from 68% to 46%. What the factory has to hold is defect recall, the false-positive rate and a budget.

We mapped 259 papers through their citations. Each step is well studied: small proxy runs predict the effect of a data mixture, variance studies show that retraining on the same data gives different results, and learning-curve work plans how much data a target needs. The steps rarely connect. Within the scope we examined, we did not find work that predicts, before training, whether one data change will meet several field metrics at once and carries that through to a cost decision.

The article maps that gap, lists recent work at its edge, and sets out the research Pebblous plans to pursue in the Data Greenhouse.

▶ Read: https://blog.pebblous.ai/blog/data-to-performance-modeling-survey/en/
#DataQuality #DataCentricAI #SyntheticData #MachineLearning #Pebblous
