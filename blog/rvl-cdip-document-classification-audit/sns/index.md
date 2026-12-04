# SNS 홍보 글: 문서 분류 시험 RVL-CDIP 감사… 라벨 열에 하나 오류

> 소스: blog/rvl-cdip-document-classification-audit/ko/index.html
> 생성일: 2026-11-30
> URL (KO): https://blog.pebblous.ai/blog/rvl-cdip-document-classification-audit/ko/
> URL (EN): https://blog.pebblous.ai/blog/rvl-cdip-document-classification-audit/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

문서 분류 벤치마크 RVL-CDIP의 라벨 가운데 약 10.5%가 틀렸다는 전수 감사 결과가 나왔다.

미시간대학교의 Stefan Larson과 Kevin Leach는 10월 23일 arXiv에 공개한 프리프린트(동료 심사 전)에서 이 데이터셋의 문서를 한 장도 빼지 않고 검토한 결과를 내놓았다. 학부 연구원 일곱 명이 약 2년 동안 본 작업이다. 시험 세트의 35.2%는 학습 세트와 같거나 거의 같은 문서였다. 페이지 구석에 찍힌 소송용 식별 코드만 보는 분류기도 범주를 상당수 맞혔고, 생년월일·주소 같은 개인정보가 남은 문서도 나왔다.

이 벤치마크에서 보고된 최고 정확도는 98.8%다. 저자들은 "모델은 채점 기준인 라벨보다 더 자주 맞을 수 없다"고 적고, 상위 모델 사이의 점수 차이를 분류 능력의 차이로 곧바로 읽기 어렵다고 밝혔다. 라벨을 고치고 중복 문서와 식별 코드를 걷어 다시 학습하자 13개 모델이 모두 올랐다.

다만 최고 점수를 낸 모델은 재학습 대상에 들지 않았고, 시험 세트만 따로 잰 라벨 오류율은 논문에 없다.

▶ 전문: https://blog.pebblous.ai/blog/rvl-cdip-document-classification-audit/ko/
#RVLCDIP #데이터품질 #라벨오류 #문서AI #페블러스

---

## LinkedIn · Facebook (EN)

About 10.5% of the labels in RVL-CDIP, the standard benchmark for document image classification, are wrong, according to a page-by-page audit of the dataset.

Stefan Larson and Kevin Leach of the University of Michigan posted the audit to arXiv on October 23 as a preprint that has not yet been peer reviewed. Seven undergraduate researchers spent about two years checking every page. They also found that 35.2% of the test set is identical or nearly identical to training documents, that a classifier reading only the litigation ID codes stamped in page margins could guess the category most of the time, and that thousands of pages still carry birth dates, home addresses and Social Security numbers.

The best accuracy reported on the benchmark is 98.8%. "A model cannot be correct more often than the labels against which it is scored," the authors write, and they argue that gaps among the top models cannot be read straight as differences in skill. After the labels were corrected, the codes erased and overlapping test pages dropped, every one of the 13 models they retrained scored higher.

The model behind the top score, however, was not among those retrained, and the paper gives no label error rate for the test set alone.

▶ Read: https://blog.pebblous.ai/blog/rvl-cdip-document-classification-audit/en/
#RVLCDIP #DataQuality #LabelErrors #DocumentAI #Pebblous
