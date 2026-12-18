# SNS 홍보 글: [위클리 데이터 인사이트] Microsoft Agent Framework 악성판, 설치만으로 클라우드 키 유출 ('26년 51주)

> 소스: blog/weekly-ai-agent-2026-12-18
> 생성일: 2026-12-18
> URL (KO): https://blog.pebblous.ai/blog/weekly-ai-agent-2026-12-18/ko/
> URL (EN): https://blog.pebblous.ai/blog/weekly-ai-agent-2026-12-18/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

마이크로소프트의 AI 에이전트 개발 도구 Agent Framework의 파이썬 패키지에 자격 증명을 훔치는 판 두 개가 섞여 배포됐다.

마이크로소프트 공지에 따르면 두 판은 11월 17일 허가 없이 올라왔고, 보안 기업 Wiz가 정리한 PyPI 기록으로는 약 55분 만에 내려갔다. Wiz는 두 판이 심은 .pth 파일이 파이썬이 켜질 때마다 환경 변수와 클라우드 자격 증명 파일을 외부로 보냈다고 분석했다. 패키지를 불러오지 않아도 돌았고, PyPI에서 판이 내려가도 설치된 환경에는 파일이 남는다. 마이크로소프트는 두 판을 설치한 환경의 자격 증명을 모두 교체하고, 나머지는 1.26.0으로 고정하라고 권고했다.

에포크 AI는 에이전트 시험 넷 중 셋에 결함 판정을 내렸고, 프랑스 AI 안전연구소 INESIA의 해킹 문제 시험에서는 Claude Opus 4.8이 성공률 67%로 1위였다. 이번 호는 MLCommons의 에이전트 보안 시험과 DEUTZ 공급망 공격까지 여섯 소식을 따로 정리했다.

피해 규모는 아직 다 드러나지 않았다. Wiz가 관측한 유출 성공은 3건이지만, 버전을 고정하지 않은 CI 작업이 그동안 이 판을 몇 번 받아 갔는지는 알려지지 않았다.

▶ 전문: https://blog.pebblous.ai/blog/weekly-ai-agent-2026-12-18/ko/
#위클리데이터인사이트 #AI에이전트 #공급망보안 #PyPI #페블러스

---

## LinkedIn · Facebook (EN)

Two releases of Microsoft Agent Framework's Python package, carrying credential-stealing code, were uploaded to PyPI without authorization on November 17, Microsoft said.

Going by PyPI records compiled by security firm Wiz, both were gone about 55 minutes after the first appeared. Wiz found that each planted a .pth file that sent environment variables and cloud credential files to an outside server every time Python started, whether or not any code imported the package. Pulling the releases from PyPI does not remove that file from environments that already installed them. Microsoft advised rotating every credential reachable from affected machines and CI jobs, and pinning version 1.26.0 elsewhere.

On the testing side, Epoch AI rated three of the four AI agent benchmarks it reviewed as flawed, and Claude Opus 4.8 came first with a 67% success rate in hacking tests run by INESIA, France's AI safety institute. The issue covers six stories in all, including MLCommons' new agent security test and a supply-chain attack on DEUTZ engine diagnostic software.

The full damage is not yet known. Wiz observed three successful exfiltrations, but public records do not show how many times unpinned CI jobs pulled the releases during those 55 minutes.

▶ Read: https://blog.pebblous.ai/blog/weekly-ai-agent-2026-12-18/en/
#WeeklyDataInsight #AIAgents #SupplyChainSecurity #PyPI #Pebblous
