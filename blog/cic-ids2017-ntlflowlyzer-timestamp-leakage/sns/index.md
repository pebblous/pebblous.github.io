# SNS 홍보 글: 해킹 탐지 데이터 CIC-IDS2017, 지운 시각이 다른 열로 누출

> 소스: blog/cic-ids2017-ntlflowlyzer-timestamp-leakage/ko/index.html
> 생성일: 2026-12-26
> URL (KO): https://blog.pebblous.ai/blog/cic-ids2017-ntlflowlyzer-timestamp-leakage/ko/
> URL (EN): https://blog.pebblous.ai/blog/cic-ids2017-ntlflowlyzer-timestamp-leakage/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

침입 탐지 연구에 널리 쓰이는 CIC-IDS2017 계열 공개 데이터는 타임스탬프 열을 지워도 패킷 시각이 다른 특징값에 남아 있었다.

그랜드밸리주립대의 Kamrul Hasan은 12월 23일 arXiv에 올린 프리프린트(동료 심사 전)에서 공개 데이터 6종을 감사했다. 원인은 흐름 측정 도구 NTLFlowLyzer다. 한 방향에 패킷이 하나뿐이면 이 도구는 패킷 사이 시간 간격(IAT) 칸에 그 패킷의 절대 시각을 적는다. 캐나다 BCCC 연구소가 이 도구로 배포한 4종은 흐름의 38~75%가 영향을 받았다.

결함만 고치고 같은 모델로 다시 재자, 훈련에 없던 공격의 탐지율은 BCCC-CIC-IDS2017에서 58.6%가 13.7%로 내려갔다. cPacket-IDS-2026에서는 거꾸로 네 배 가까이 올랐다.

누출이 성적을 부풀리기도 깎기도 하니 공개된 결과는 숫자를 고쳐 쓸 수 없고 실험을 다시 돌려야 한다. 저자가 이 도구로 만든 데이터를 쓴 논문 25편을 읽었더니, IAT 열을 뺐다고 밝힌 논문은 한 편도 없었다.

지운 열을 남은 특징값으로 되살릴 수 있는지 재 보지 않았다면, 열 단위 정제로 끝났다고 말하기는 이르다.

▶ 전문: https://blog.pebblous.ai/blog/cic-ids2017-ntlflowlyzer-timestamp-leakage/ko/
#침입탐지 #CICIDS2017 #데이터누출 #데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

Public intrusion detection datasets in the CIC-IDS2017 family still carry each packet's capture time in their features after the timestamp column is deleted, a new audit finds.

Kamrul Hasan of Grand Valley State University checked six public datasets in a preprint posted to arXiv on December 23 and not yet peer reviewed. The cause is the flow meter NTLFlowLyzer. When a direction holds a single packet, it writes that packet's absolute time into the inter-arrival time (IAT) fields. Four datasets released with the tool by Canada's BCCC lab carry the defect in 38–75% of their flows.

Fixing only the bug, with the same splits and models, moved the detection of attacks held out of training in opposite directions. On BCCC-CIC-IDS2017 it fell from 58.6% to 13.7%. On cPacket-IDS-2026 it nearly quadrupled.

Because the hidden time signal can inflate scores as easily as it deflates them, published results cannot be adjusted after the fact; the experiments have to be rerun. Of 25 detection papers the author read that used NTLFlowLyzer-based data, none said it had dropped the IAT columns.

For teams training on derived features, the test worth running before calling a dataset clean is whether the deleted columns can be predicted back from the ones that remain.

▶ Read: https://blog.pebblous.ai/blog/cic-ids2017-ntlflowlyzer-timestamp-leakage/en/
#IntrusionDetection #CICIDS2017 #DataLeakage #DataQuality #Pebblous
