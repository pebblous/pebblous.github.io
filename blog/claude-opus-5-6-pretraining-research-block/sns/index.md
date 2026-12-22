# SNS 홍보 글: 클로드 Opus 5.6, AI 학습 연구 차단… 사내 모델 예외

> 소스: blog/claude-opus-5-6-pretraining-research-block
> 생성일: 2026-12-23
> URL (KO): https://blog.pebblous.ai/blog/claude-opus-5-6-pretraining-research-block/ko/
> URL (EN): https://blog.pebblous.ai/blog/claude-opus-5-6-pretraining-research-block/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

앤트로픽의 새 모델 클로드 Opus 5.6은 대형 언어모델 사전학습 연구 요청을 분류기로 걸러 이전 모델 Opus 5.5로 넘긴다.

앤트로픽은 12월 21일 Opus 5.6과 Sonnet 5.6을 출시하며 이 분류기를 Opus 5.6에만 붙였다. 차단 대상은 사전학습 데이터, 토크나이저, 모델 구조, 옵티마이저, 스케일링이다. 사흘 앞서 차단을 예고한 공동창업자 샘 매캔들리시는 같은 글에서 "사내 연구 모델에는 이런 제한이 없다"고 밝혔다. 회사는 차단이 전체 세션의 0.1% 미만에 걸린다고 추정했다. 하드웨어 리뷰 매체 Hardware Busters의 시험에서는 학습률 워밍업과 기울기 자르기를 담은 25줄짜리 PyTorch 코드 요청이 막혔다. 앤트로픽은 이 차단의 원인을 설명하지 않았다.

학습 데이터 정제와 토크나이저 작업을 클로드에 맡겨 온 팀이 직접 겪을 일이다. 어떤 요청이 사전학습 데이터 작업으로 분류되는지 기준도, 이의 제기 절차도 공개되지 않았다. API에서는 개발자가 전환을 켜 두지 않으면 응답이 그대로 멈춘다.

데이터 파이프라인에 클로드를 붙여 둔 팀은 요청이 막혔을 때 넘길 모델과 막힌 요청을 남길 방법부터 정해 둘 필요가 있다.

▶ 전문: https://blog.pebblous.ai/blog/claude-opus-5-6-pretraining-research-block/ko/
#클로드 #앤트로픽 #사전학습 #학습데이터 #페블러스

---

## LinkedIn · Facebook (EN)

Anthropic's new Claude Opus 5.6 screens out requests about pretraining large language models and hands them to its predecessor, Opus 5.5.

The classifier shipped with Opus 5.6 on December 21; Sonnet 5.6, released the same day, does not carry it. It covers pretraining data, tokenizers, model architecture, optimizers and scaling. Co-founder Sam McCandlish, who announced the policy three days earlier, wrote in the same post that Anthropic's internal research models are not subject to these limits. The company estimates the block touches fewer than 0.1% of sessions. In a test by the hardware review site Hardware Busters, a request for 25 lines of PyTorch covering learning-rate warmup and gradient clipping was stopped. Anthropic has not explained that block.

The change lands directly on teams that use Claude for training-data cleaning and tokenizer work. Anthropic has published neither the criteria for what counts as pretraining data work nor an appeal process. In the API, the fallback is off unless developers enable it, so a blocked request simply ends.

Teams with Claude wired into a data pipeline should settle in advance which model takes over when a request is blocked, and how blocked requests get logged.

▶ Read: https://blog.pebblous.ai/blog/claude-opus-5-6-pretraining-research-block/en/
#Claude #Anthropic #Pretraining #TrainingData #Pebblous
