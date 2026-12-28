# SNS 홍보 글: 라벨 수정 기록 학습법 PCL, 1% 검수로 정확도 회복

> 소스: blog/pcl-partially-corrected-labels-human-review/ko/index.html
> 생성일: 2026-12-29
> URL (KO): https://blog.pebblous.ai/blog/pcl-partially-corrected-labels-human-review/ko/
> URL (EN): https://blog.pebblous.ai/blog/pcl-partially-corrected-labels-human-review/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

도쿄대·SB Intuitions 연구진이 검수자가 라벨을 고친 전·후 기록을 학습 신호로 쓰는 방법 PCL을 내놨다.

12월 22일 arXiv에 공개된 논문(동료 심사 전)에 따르면, 학습 데이터의 1%에만 고치기 전·후 기록이 있어도 라벨이 가장 많이 틀린 이미지 데이터 CIFAR-10N Worst의 분류 정확도가 66.72%에서 86.27%로 올랐다. SB Intuitions의 일본어 문제 검수 작업에서는 과거 검수 기록으로 학습한 모델의 안내를 받은 검수자가 틀린 문제를 하나도 놓치지 않았다. 기존 방식으로는 아홉 건을 놓쳤다. 다만 이 시험의 참가자는 검수자 여덟 명이고, 라벨 종류가 많은 상품 분류 데이터에서는 PCL 단독 정확도가 기본 학습보다 낮았다.

검수가 끝나면 고친 라벨만 남고 원래 라벨은 대개 버려진다. 논문은 버려지던 그 쌍을 데이터 전체의 오류 구조를 추정하는 재료로 썼다.

보장에는 조건이 붙는다. 이상해 보이는 것만 골라 고치면 전제가 깨지고, 검수 대상은 무작위나 미리 정한 규칙으로 골라야 한다.

▶ 전문: https://blog.pebblous.ai/blog/pcl-partially-corrected-labels-human-review/ko/
#라벨노이즈 #데이터검수 #데이터품질 #HumanInTheLoop #페블러스

---

## LinkedIn · Facebook (EN)

Researchers at the University of Tokyo and SB Intuitions have proposed PCL, a method that trains on the before-and-after record left behind when reviewers correct labels.

In a preprint posted to arXiv on December 22 and not yet peer reviewed, before-and-after records for just 1% of the training data lifted accuracy on CIFAR-10N Worst, the image set with the most human labeling errors, from 66.72% to 86.27%. In a trial on SB Intuitions' review of Japanese multiple-choice questions, reviewers guided by a model trained on past review logs let no faulty question through; reviewers working the usual way missed nine. The trial involved eight reviewers, and on a product-categorization set with many label classes, PCL alone scored below plain training.

Once a review is finished, the corrected label is usually kept and the original thrown away. The paper uses that discarded pair to estimate how errors are distributed across the whole dataset.

The guarantee carries a condition. Samples must be picked for review at random or by a fixed rule; fixing only what looks suspicious breaks the assumption the proof rests on.

▶ Read: https://blog.pebblous.ai/blog/pcl-partially-corrected-labels-human-review/en/
#LabelNoise #DataCuration #DataQuality #HumanInTheLoop #Pebblous
