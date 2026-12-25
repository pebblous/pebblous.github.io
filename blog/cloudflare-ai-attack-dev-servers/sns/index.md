# SNS 홍보 글: 클라우드플레어 AI 해킹 대응 3,000% 급증… 표적은 개발 서버

> 소스: blog/cloudflare-ai-attack-dev-servers/
> 생성일: 2026-12-26
> URL: https://blog.pebblous.ai/blog/cloudflare-ai-attack-dev-servers/ko/
> voice: 회사형 (sns-write v2, references/examples.md)

---

## LinkedIn · Facebook (KO)

클라우드플레어의 사고 대응팀 REACT에 들어온 호출이 12월 1일 이후 3,000% 늘었다.

클라우드플레어는 12월 22일 블로그에서 원인으로 공격을 거의 스스로 진행하는 AI 공격 에이전트를 지목했다. 공격자들은 감시가 느슨한 스테이징·개발·테스트 서버를 먼저 노렸다. 한 사건에서는 읽기 전용 토큰 하나로 약 10시간 동안 28GB가 넘는 데이터가 빠져나갔다. 에이전트는 서버가 돌려준 평범한 오류 응답을 읽고 요청을 고쳐 다시 보냈다.

다만 클라우드플레어는 절대 호출 건수를 밝히지 않았다. REACT는 2025년 10월 출범한 서비스라 비교할 기준 기간도 짧다. 3,000%는 한 대응 조직의 수요 증가율이고, 전체 공격 건수를 센 값은 아니다.

뚫린 개발 환경에는 운영 데이터를 복제한 사본이 들어 있는 경우가 많았다. 학습·검증용으로 데이터를 복사해 둔 팀이 확인할 것은 하나다. 사본의 목록과 각 사본에 접근하는 토큰을 알고 있는가.

▶ 전문: https://blog.pebblous.ai/blog/cloudflare-ai-attack-dev-servers/ko/
#클라우드플레어 #AI보안 #데이터거버넌스 #개발환경 #페블러스

---

## LinkedIn · Facebook (EN)

Calls to Cloudflare's incident response team, REACT, have risen 3,000% since December 1, the company said in a December 22 blog post.

Cloudflare blamed AI attack agents that run most of an intrusion on their own. Attackers went first for staging, development and test servers, which are watched less closely than production. In one case, a single read-only token pulled out more than 28 GB of data in roughly 10 hours. The agents read ordinary error responses from the server and used them to correct the next request.

Cloudflare did not disclose the absolute number of calls, and REACT only launched in October 2025, so the baseline is short. The 3,000% figure measures demand at one response team, not attacks overall.

The breached development environments often held cloned production data. For teams that copy data for training and validation, the practical question is whether they know where every copy sits and which tokens can read it.

▶ Read: https://blog.pebblous.ai/blog/cloudflare-ai-attack-dev-servers/en/
#Cloudflare #Cybersecurity #DataGovernance #AIAgents #Pebblous
