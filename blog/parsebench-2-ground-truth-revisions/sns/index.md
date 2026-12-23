# SNS 홍보 글: 문서 판독 시험 ParseBench-2, 6주간 정답 열일곱 번 수정

> 소스: blog/parsebench-2-ground-truth-revisions/ko/index.html
> 생성일: 2026-12-24
> URL (KO): https://blog.pebblous.ai/blog/parsebench-2-ground-truth-revisions/ko/
> URL (EN): https://blog.pebblous.ai/blog/parsebench-2-ground-truth-revisions/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

LlamaIndex의 문서 판독 시험 ParseBench-2가 공개 6주 만에 정답지를 열일곱 번 고쳤다.

LlamaIndex는 11월 11일 허깅페이스에 이 데이터셋을 올렸고, 12월 23일 v2.17까지 판을 거듭했다. 데이터셋의 변경 기록 파일은 판마다 어느 쪽의 어떤 정답을 왜 고쳤는지 적는다. 12월 18일 v2.14는 정부 양식의 선택 항목 정답 110건을, 12월 22일 v2.16은 표 정답 36건을 고쳤다. 두 판 모두 저장해 둔 결과를 다시 채점해야 점수를 비교할 수 있다고 안내했다.

평가 데이터셋도 정답지에 결함이 있고, 정답을 고치면 점수가 바뀐다. 판 번호 없이 적은 점수는 다른 판의 점수와 나란히 놓을 수 없다. 순위표 1위 제품 LlamaParse는 시험을 운영하는 LlamaIndex의 것이고, 1위를 알린 11월 12일 블로그 글의 점수에는 그 뒤의 수정이 하나도 반영되지 않았다.

사내 평가셋은 지금 몇 판이고, 누가 언제 어떤 정답을 고쳤는가.

▶ 전문: https://blog.pebblous.ai/blog/parsebench-2-ground-truth-revisions/ko/
#ParseBench #문서파싱 #평가데이터셋 #데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

ParseBench-2, LlamaIndex's benchmark for how well AI systems read PDF documents, has corrected its answer key seventeen times in the six weeks since release.

LlamaIndex posted the dataset to Hugging Face on 11 November and had reached v2.17 by 23 December. A change log in the repository records, release by release, which answers on which pages were changed and why. On 18 December, v2.14 corrected 110 checkbox and option answers on government forms. On 22 December, v2.16 fixed 36 table answers. Both releases tell users to rescore saved results before comparing them.

Evaluation sets are datasets too, and their answer keys carry errors. Each fix moves the scores, so a result reported without a dataset version cannot be set against one from another release. The leaderboard leader, LlamaParse, belongs to LlamaIndex itself, and the 12 November blog post that announced its first place predates every one of those corrections.

For any team running an in-house evaluation set, the same record is worth asking for: which version is current, and who changed which answers, and when.

▶ Read: https://blog.pebblous.ai/blog/parsebench-2-ground-truth-revisions/en/
#ParseBench #DocumentParsing #EvaluationData #DataQuality #Pebblous
