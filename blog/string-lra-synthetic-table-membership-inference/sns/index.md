# SNS 홍보 글: LLM 합성 표 속 원본 개인정보 찾는 공격 String-LRA

> 소스: blog/string-lra-synthetic-table-membership-inference/ko/index.html
> 생성일: 2026-12-24
> URL (KO): https://blog.pebblous.ai/blog/string-lra-synthetic-table-membership-inference/ko/
> URL (EN): https://blog.pebblous.ai/blog/string-lra-synthetic-table-membership-inference/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

LLM이 원본 표를 보고 만든 합성 표에서 원본 기록이 샜는지 가려내는 공격법 String-LRA가 나왔다.

UCLA·뉴욕대·유타대 연구진은 12월 1일 arXiv에 올린 논문에서, LLM이 표를 글자로 쓰면서 원본의 범주값과 숫자 자릿수를 그대로 베끼거나 살짝 바꿔 내놓는 점을 노렸다. 생성기 9종과 데이터셋 34개에서 평균 AUC 0.688을 기록해, 기존 문자열 공격과 특징 공간 공격 10종의 최강 기준선을 아홉 생성기 모두에서 앞섰다. 채점은 CPU 1초 안팎이면 끝난다.

합성 표의 개인정보 감사는 흔히 DCR처럼 원본과 가까운 행을 거리로 찾는다. 논문은 숫자를 조금 바꾼 복사가 이 감사를 비켜 가고, 원본 표가 작을수록 유출이 컸다고 보고했다. 숫자 값만 고치는 사후 편집은 AUC를 최대 0.045 낮추는 데 그쳤다.

다만 실험은 원본 표를 프롬프트에 넣는 생성만 다뤘고, 파인튜닝한 생성기와 방어를 아는 공격자는 시험하지 않았다.

▶ 전문: https://blog.pebblous.ai/blog/string-lra-synthetic-table-membership-inference/ko/
#합성데이터 #멤버십추론 #개인정보보호 #StringLRA #페블러스

---

## LinkedIn · Facebook (EN)

A new attack called String-LRA can tell whether real records leaked into a synthetic table that a large language model wrote after seeing the original.

Researchers at UCLA, New York University and the University of Utah posted the paper to arXiv on December 1. They target a habit of LLMs: because a model writes a table out as text, it tends to copy the original's category values and digit patterns verbatim or with small edits. Across nine generators and 34 datasets, String-LRA averaged an AUC of 0.688, ahead of an earlier string attack and the strongest of ten feature-space attacks on every generator. Scoring takes about one CPU second.

Privacy audits of synthetic tables usually look for rows that sit too close to originals in feature space, as DCR does. The paper finds that slightly altered copies slip past that check, and that every generator leaked more when the original table was smaller. Post-hoc edits that only change numeric values lowered AUC by 0.045 at most; protections applied during generation cut leakage sharply but also hurt models trained on the output.

The results come with limits. The experiments cover only generation with the original table in the prompt, and neither fine-tuned generators nor attackers who know about the defense were tested.

▶ Read: https://blog.pebblous.ai/blog/string-lra-synthetic-table-membership-inference/en/
#SyntheticData #MembershipInference #DataPrivacy #TabularData #Pebblous
