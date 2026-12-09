# SNS 홍보 글: 합성데이터 명세 제안… 원본에서 가져온 규칙을 사람이 검토

> 소스: blog/tabular-synthetic-data-specification/ko/index.html
> 생성일: 2026-12-10
> URL (KO): https://blog.pebblous.ai/blog/tabular-synthetic-data-specification/ko/
> URL (EN): https://blog.pebblous.ai/blog/tabular-synthetic-data-specification/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

개인정보가 든 표로 합성데이터를 만들 때, 합성기가 원본에서 배운 것을 사람이 읽는 규칙으로 꺼내 놓는 방법이 나왔다.

독일 CISPA 헬름홀츠 정보보안센터의 로라 플라인과 알렉시 튀르코트가 11월 27일 arXiv에 공개한 프리프린트(동료 심사 전)다. 저자들은 열마다 값의 범위와 분포, 판별기 나무에서 꺼낸 조건절을 문법으로 적고 이를 명세라고 부른다. 검토자는 원본을 다시 열지 않고 경계값을 넓히거나 조건절을 지운 뒤 데이터를 새로 뽑을 수 있다. 공개 데이터셋 7개에서 효용은 차분 프라이버시 합성기 AIM, MST, DP-CTGAN과 같거나 높았다.

다만 재식별 공격 실험은 저자들의 합성데이터에만 돌렸고, 비교 대상의 위험은 선행연구 인용으로 대신했다. 규칙을 거르는 문턱 탓에 공개되는 합성 표는 원본 행 수의 27~46%에 그친다. 검토자가 명세를 고친 뒤의 효과도, 실제 데이터를 같은 양 더한 비교도 논문에 없다.

합성데이터를 쓰는 팀이 먼저 확인할 것은 하나다. 원본에서 무엇을 가져왔는지 목록으로 말할 수 있는가.

▶ 전문: https://blog.pebblous.ai/blog/tabular-synthetic-data-specification/ko/
#합성데이터 #개인정보보호 #차분프라이버시 #데이터거버넌스 #페블러스

---

## LinkedIn · Facebook (EN)

Two researchers in Germany have proposed a way to make private synthetic tables whose generator leaves behind a readable, editable record of what it learned from the original data.

Laura Plein and Alexi Turcotte of the CISPA Helmholtz Center for Information Security posted the preprint to arXiv on November 27; it has not been peer reviewed. Their method writes each column's bounds and distribution, along with conditions pulled from the trees of a discriminator, into a grammar they call a specification. A reviewer can widen a revealing boundary or delete a rule and regenerate the data without reopening the sensitive source.

Across seven public datasets, a model trained on the synthetic data and scored on real data matched or beat the differentially private generators AIM, MST and DP-CTGAN.

The privacy evidence is thinner. Re-identification attacks were run only on the authors' own output, with risk for the other generators cited from earlier work. Dropping sparse rules leaves the released table at 27–46% of the original row count. The paper does not measure what a reviewer's edits change, and it has no comparison with adding the same amount of real data.

For teams already using synthetic data, the practical test is whether they can list what was taken from the original.

▶ Read: https://blog.pebblous.ai/blog/tabular-synthetic-data-specification/en/
#SyntheticData #DataPrivacy #DifferentialPrivacy #DataGovernance #Pebblous
