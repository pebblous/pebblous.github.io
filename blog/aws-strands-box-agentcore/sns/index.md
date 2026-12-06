# SNS 홍보 글: Strands Box, AI 에이전트 접근을 규칙 파일로 통제

> 소스: blog/aws-strands-box-agentcore/ko/index.html
> 생성일: 2026-12-07
> URL (KO): https://blog.pebblous.ai/blog/aws-strands-box-agentcore/ko/
> URL (EN): https://blog.pebblous.ai/blog/aws-strands-box-agentcore/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

AWS가 12월 1일 오픈소스 에이전트 샌드박스 Strands Box를 Amazon Bedrock AgentCore Runtime에서 돌릴 수 있게 했다.

AWS 발표에 따르면 Strands Box는 에이전트가 여는 파일, 실행하는 명령, 보내는 HTTP 요청, 부르는 MCP 도구를 정책과 하나씩 대조하고 허용 목록에 없는 요청은 거부한다. 정책은 오픈소스 정책 언어 Dogwood로 쓰며 직전 이력도 조건으로 건다. Strands 블로그의 예에서 상담 에이전트는 같은 주문의 자격 확인 응답이 300초 안에 없으면 교체품 발송을 요청할 수 없다. API 키는 게이트웨이가 허용된 요청에만 넣어 주고, 판정은 건마다 CloudWatch Logs에 남는다.

단서는 공식 문서에 있다. AgentCore 문서는 세션에 붙인 저장소 안의 파일 접근을 정책이 제한하지 않는다고 적는다. AWS는 다음 날 macOS판의 경로 검사 허점을 보안 공지로 알렸고 0.2.0에서 고쳤다.

전문은 규칙 파일이 있다는 사실과 데이터가 실제로 그 범위 안에서만 쓰였다는 사실을 따로 확인해야 한다고 짚었다.

▶ 전문: https://blog.pebblous.ai/blog/aws-strands-box-agentcore/ko/
#StrandsBox #AgentCore #AI에이전트 #데이터접근통제 #페블러스

---

## LinkedIn · Facebook (EN)

AWS has made Strands Box, its open-source agent sandbox, available as a preview on Amazon Bedrock AgentCore Runtime, the company announced on December 1.

According to AWS, Strands Box checks each file an agent opens, each command it runs, each HTTP request it sends and each MCP tool it calls against a written policy, and refuses anything the policy does not allow. Policies are written in Dogwood, an open-source policy language, and can depend on what the agent has just done. In an example on the Strands blog, a support agent cannot request a replacement shipment unless an eligibility check for the same order succeeded within the last 300 seconds. A gateway inserts API keys only into requests that pass, and every allow or deny decision is written to CloudWatch Logs.

The documentation spells out the gaps. AgentCore's guide says the policy does not restrict file access inside storage attached to a session, and a day after the launch AWS disclosed a path-check flaw in the macOS build, fixed in version 0.2.0.

The full analysis treats a rule file and proof that data stayed within it as two separate things to verify.

▶ Read: https://blog.pebblous.ai/blog/aws-strands-box-agentcore/en/
#StrandsBox #AgentCore #AIAgents #DataGovernance #Pebblous
