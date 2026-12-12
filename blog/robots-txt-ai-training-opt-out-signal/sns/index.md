# SNS 홍보 글: AI 학습 거부 robots.txt, 구글 등 네 회사 지원

> 소스: blog/robots-txt-ai-training-opt-out-signal/ko/index.html
> 생성일: 2026-12-13
> URL (KO): https://blog.pebblous.ai/blog/robots-txt-ai-training-opt-out-signal/ko/
> URL (EN): https://blog.pebblous.ai/blog/robots-txt-ai-training-opt-out-signal/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

구글·마이크로소프트·오픈AI·앤트로픽이 robots.txt 한 줄로 AI 학습을 거부하는 공용 신호를 지원하겠다고 밝혔다.

네 회사는 10월 30일 각자 블로그와 도움말 문서로 이 계획을 알렸다. 사이트가 robots.txt에 User-Agent: __usage_ai-training 그룹을 두면 생성형 AI 학습 거부로 읽는다. 명세는 앤트로픽의 케빈 켈리가 IETF에 낸 개인 초안이고, 11월 16일 나온 개정판은 스스로 공식 지위가 없다고 적었다. 지금 이 신호를 읽는 곳은 앤트로픽뿐이다. 마이크로소프트는 2027년 2월 1일을 밝혔고, 구글은 2027년을 목표로 잡았으며, 오픈AI는 "앞으로 몇 달 안"이라고만 했다.

네 발표 어디에도 이미 학습에 쓴 데이터를 어떻게 할지는 없다. 초안은 페이지를 가져온 시점에 유효하던 robots.txt가 그 페이지의 선호를 정한다고 적었다. 사이트는 이 파일을 언제든 고칠 수 있어서, 몇 달 뒤 내려받은 파일로는 수집 당시 상태를 알 수 없다.

웹 데이터로 학습하는 팀이 지금 확인할 것은 하나다. 수집할 때의 robots.txt를 데이터셋과 함께 남겨 두고 있는가.

▶ 전문: https://blog.pebblous.ai/blog/robots-txt-ai-training-opt-out-signal/ko/
#robotstxt #AI학습데이터 #데이터출처 #IETF #페블러스

---

## LinkedIn · Facebook (EN)

Google, Microsoft, OpenAI and Anthropic say they will honour a single robots.txt line that tells AI developers not to train on a site's content.

Each company announced the plan in its own blog post or help page on October 30. A site that adds a User-Agent: __usage_ai-training group to its robots.txt is read as refusing generative AI training. The specification is an individual IETF Internet-Draft by Anthropic's Kevin Kelley, and its November 16 revision states that it has "no formal standing." Only Anthropic reads the signal today. Microsoft has set February 1, 2027, Google aims for some point in 2027, and OpenAI says only "in the coming months."

None of the four announcements says what happens to data already used for training. Under the draft, the robots.txt in effect when a page was retrieved decides that page's preference, and a site can change the file at any time. A copy downloaded months later says nothing about what it said at collection.

The question for teams training on web data is whether their datasets kept the robots.txt from the moment each page was collected.

▶ Read: https://blog.pebblous.ai/blog/robots-txt-ai-training-opt-out-signal/en/
#robotstxt #AITrainingData #DataProvenance #IETF #Pebblous
