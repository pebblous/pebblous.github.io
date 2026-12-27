# SNS 홍보 글: 인도어 안전 시험 IndicDetX, 공개 탐지기 다수가 키워드 규칙에 패배

> 소스: blog/indicdetx-indian-language-detection-benchmarks/ko/index.html
> 생성일: 2026-12-28
> URL (KO): https://blog.pebblous.ai/blog/indicdetx-indian-language-detection-benchmarks/ko/
> URL (EN): https://blog.pebblous.ai/blog/indicdetx-indian-language-detection-benchmarks/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

인도어 탐지기 시험 IndicDetX에서 공개 도구 실행 22회 가운데 15회가 개발용 문장 780건으로 맞춘 단순 단어 규칙에 졌다.

CobuildX AI 연구진은 12월 23일 arXiv에 논문을 내고 허깅페이스에 시험 6종을 공개했다. 힌디어·벵골어·타밀어 등 인도 언어 12개와 인도 영어로 개인정보·비밀번호·프롬프트 주입·피싱·유해 글·감정 탐지를 시험하며, 공개분은 29,535건이다. 문장은 모두 Claude Haiku 5.5가 썼고, 라벨도 사람 검토 없이 언어 모델이 붙였다. 논문에 따르면 기본 설정 그대로 쓴 도구 18개 중 7개는 정상 입력의 절반 넘게를 막았고, 15개는 모델 카드에 적힌 언어에서 점수가 더 높았다. 인도어를 로마자로 쓴 문장이 가장 어려웠다.

한글·로마자·영어가 섞여 들어오는 한국어 서비스에도 같은 물음이 걸린다. 모델 카드의 '지원 언어' 목록은 그 언어의 어떤 표기에서 시험했는지까지 알려 주지 않는다.

다만 실제 악성 댓글로 다시 시험하자 안전 검사기 순위는 재현되지 않았고, 감정 실데이터에서는 단어 규칙의 점수가 절반 가까이 떨어졌다.

▶ 전문: https://blog.pebblous.ai/blog/indicdetx-indian-language-detection-benchmarks/ko/
#IndicDetX #AI가드레일 #다국어AI #데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

A simple keyword rule tuned on 780 development sentences beat public detectors in 15 of 22 runs on IndicDetX, a new suite of Indian-language safety tests.

CobuildX AI released the six benchmarks on Hugging Face alongside a December 23 arXiv paper. They cover personal data, passwords and other secrets, prompt injection, phishing, harmful content and emotion across 12 Indian languages plus Indian English, with 29,535 public items. Claude Haiku 5.5 wrote every sentence, and language models assigned the labels with no human review.

The detectors struggled in other ways too. At default settings, 7 of 18 tools flagged more than half of normal inputs as unsafe, according to the paper, and 15 of 18 scored higher in the languages listed on their own model cards. Indian languages written in Latin letters were the hardest case.

That matters well beyond India. Korean services see Hangul, romanized Korean and English in the same stream of user input, and a "supported languages" line on a model card does not say which writing styles a guardrail was tested on.

The synthetic results come with a caveat. When the authors re-ran the safety checkers on 3,000 real abusive comments, the ranking did not hold, and on real emotion data the keyword rule's score fell by nearly half.

▶ Read: https://blog.pebblous.ai/blog/indicdetx-indian-language-detection-benchmarks/en/
#IndicDetX #AIGuardrails #MultilingualAI #DataQuality #Pebblous
