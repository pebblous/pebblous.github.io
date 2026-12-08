# SNS 홍보 글: 클로드, 불변 부분공간 문제 반례 공개… 수학계 검증 대기

> 소스: blog/invariant-subspace-problem-claude-counterexample/ko/index.html
> 생성일: 2026-12-09
> URL (KO): https://blog.pebblous.ai/blog/invariant-subspace-problem-claude-counterexample/ko/
> URL (EN): https://blog.pebblous.ai/blog/invariant-subspace-problem-claude-counterexample/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

앤트로픽이 사내 클로드 연구 모델이 찾은 불변 부분공간 문제의 반례를 논문과 Lean 4 형식 증명으로 공개했다.

12월 2일 깃허브 저장소 anthropics/formal-math에 올라온 논문은 힐베르트 공간 ℓ² 위에서 닫힌 불변 부분공간이 {0}과 전체뿐인 유계 작용소를 구성했다. 약 3,700줄의 Lean 증명은 Lean 커널과 따로 작성된 두 번째 커널 nanoda의 검사를 모두 통과했다. 저장소 README는 기계가 보지 않는 부분도 적었다. 38줄짜리 명제 파일 Statement.lean이 논문과 같은 질문을 담았는지는 사람이 읽어 대조해야 한다. 증명이 논문과 다른 길로 간 곳은 DEVIATIONS.md에 12항목으로 따로 정리돼 있다.

외부 수학자의 공개 검증과 학술지 심사는 아직 없다. 이 결론은 2023년 엔플로와 네빌이 arXiv에 올린 프리프린트와 정반대여서 둘이 함께 참일 수는 없다.

전문은 DEVIATIONS.md를 AI 산출물의 검증 범위를 문서로 남기는 본보기로 짚었다.

▶ 전문: https://blog.pebblous.ai/blog/invariant-subspace-problem-claude-counterexample/ko/
#불변부분공간문제 #형식검증 #Lean4 #AI수학 #페블러스

---

## LinkedIn · Facebook (EN)

Anthropic has published a counterexample to the invariant subspace problem, found by an internal Claude research model, together with a Lean 4 formal proof.

The paper, posted on December 2 to the anthropics/formal-math repository on GitHub, builds a bounded operator on the Hilbert space ℓ² whose only closed invariant subspaces are {0} and the whole space. Its roughly 3,700-line Lean proof passes both Lean's own kernel and nanoda, a second, independently written kernel. The repository README is explicit about what the machines leave unchecked. Whether the 38-line statement file, Statement.lean, asks the same question as the paper is for a person to confirm by reading it. The places where the proof takes a different route from the paper are listed separately, as 12 items in DEVIATIONS.md.

No outside mathematician has published a review, and the paper has not been through journal refereeing. Its conclusion is the opposite of 2023 arXiv preprints by Per Enflo and C. W. Neville, so both sides cannot be right.

The full analysis reads DEVIATIONS.md as a model for documenting how far the checking of an AI-produced result actually reaches.

▶ Read: https://blog.pebblous.ai/blog/invariant-subspace-problem-claude-counterexample/en/
#InvariantSubspaceProblem #FormalVerification #Lean4 #AIMath #Pebblous
