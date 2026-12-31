# SNS 홍보 글: [위클리 데이터 인사이트] 해킹 탐지 데이터 CIC-IDS2017 시각 누출… 탐지율 데이터마다 정반대 ('27년 53주)

> 소스: blog/weekly-data-quality-2027-01-01/ko/index.html
> 생성일: 2027-01-01
> URL (KO): https://blog.pebblous.ai/blog/weekly-data-quality-2027-01-01/ko/
> URL (EN): https://blog.pebblous.ai/blog/weekly-data-quality-2027-01-01/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

CIC-IDS2017 계열 침입 탐지 데이터에서 지운 패킷 시각이 다른 열에 남아 새 공격 탐지 성적을 비틀었다.

그랜드밸리주립대의 Kamrul Hasan이 12월 23일 arXiv에 올린 논문에 따르면, 흐름 측정 도구 NTLFlowLyzer의 결함 탓에 패킷 시각이 '패킷 사이 시간 간격' 칸에 남았다. 결함만 고치자 훈련에 없던 공격의 탐지율은 BCCC-CIC-IDS2017에서 58.6%가 13.7%로 내려갔고, cPacket-IDS-2026에서는 거꾸로 네 배 가까이 올랐다. 저자는 이 데이터로 낸 결과를 재실험으로만 바로잡을 수 있다고 적었다.

이번 호는 아홉 소식을 다룬다. 미국 NIST의 데이터셋 문서 초안 NIST AI 300-1은 일곱 항목 가운데 식별 정보만 필수로 두고 품질 평가를 선택으로 남겼다. 결핵 엑스레이 분류기가 질병 대신 촬영 출처를 배웠다는 감사 논문도 나왔다. 뉴욕 AI 학습 데이터 투명성법의 첫 공개 시한 전날에는 CASRAI가 뉴욕 대학 연구소 모델카드 89개 가운데 34개가 학습 데이터 칸을 비워 뒀다고 집계했다.

다만 CASRAI는 이 집계가 카드에 적힌 내용을 센 것일 뿐 법 위반을 뜻하지 않는다고 밝혔다.

▶ 전문: https://blog.pebblous.ai/blog/weekly-data-quality-2027-01-01/ko/
#침입탐지 #데이터셋문서화 #AI학습데이터 #데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

Packet capture times deleted from the CIC-IDS2017 family of intrusion detection datasets survive in other columns, and they distort how well models seem to catch new attacks.

According to a paper Kamrul Hasan of Grand Valley State University posted to arXiv on December 23, a bug in the flow meter NTLFlowLyzer leaves packet times in the inter-arrival time fields. Fixing that bug alone cut detection of attacks missing from training from 58.6% to 13.7% on BCCC-CIC-IDS2017, while on cPacket-IDS-2026 it nearly quadrupled. Since the hidden times can inflate scores as well as depress them, results built on this data have to be rerun rather than adjusted.

This week's issue covers nine stories. NIST's draft dataset documentation standard, NIST AI 300-1, makes only identification mandatory among its seven items and leaves quality evaluation optional. A medical imaging audit found a tuberculosis X-ray classifier that had learned where images came from instead of the disease. And the day before the first disclosure deadline under New York's AI Training Data Transparency Act, CASRAI counted 34 of 89 model cards from New York university labs that left the training data field blank.

CASRAI says the count reflects what the cards state and does not mean the law has been broken.

▶ Read: https://blog.pebblous.ai/blog/weekly-data-quality-2027-01-01/en/
#IntrusionDetection #DatasetDocumentation #AITrainingData #DataQuality #Pebblous
