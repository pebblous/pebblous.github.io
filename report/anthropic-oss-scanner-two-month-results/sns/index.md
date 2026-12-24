# SNS 홍보 글: 앤트로픽 OSS Scanner 두 달, AI 취약점 보고서 넷 중 하나 수정

> 소스: report/anthropic-oss-scanner-two-month-results
> 생성일: 2026-12-25
> URL (KO): https://blog.pebblous.ai/report/anthropic-oss-scanner-two-month-results/ko/
> URL (EN): https://blog.pebblous.ai/report/anthropic-oss-scanner-two-month-results/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

앤트로픽 OSS Scanner가 사람 검토 없이 보낸 AI 취약점 보고서는 두 달 동안 넷 중 하나꼴로 고쳐졌다.

앤트로픽 프런티어 레드팀이 12월 22일 공개한 중간 보고에 따르면 10월 15일부터 12월 15일까지 가입 프로젝트 594개에 보고가 나갔다. 스캐너가 고위험·치명으로 매긴 보고의 수정률은 36%로, 연구 회사가 사람 손으로 검증해 보내던 4~10월 보고의 약 37%와 비슷했다. 같은 버전을 같은 코드에 다시 돌리면 찾아낸 건수가 11% 안팎 달라진다는 사실도 보고서가 스스로 밝혔다.

수정률의 모집단은 가입 심사와 처리 역량 조건을 거쳐 스스로 가입한 프로젝트이고, 미처리 보고가 쌓이면 스캔이 멈춘다. 수정 시간 중앙값도 고친 보고만으로 계산했다.

두 실행이 같은 취약점을 찾는지, 고치지 않은 보고가 얼마나 오래 열려 있는지는 아직 공개되지 않았다.

▶ 전문: https://blog.pebblous.ai/report/anthropic-oss-scanner-two-month-results/ko/
#앤트로픽 #OSSScanner #오픈소스보안 #AI데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

One in four of the AI-written vulnerability reports that Anthropic's OSS Scanner sent to open-source maintainers without human review was fixed within two months.

Anthropic's Frontier Red Team published the interim results on December 22. Between October 15 and December 15, the service sent reports to 594 enrolled projects. Among reports the scanner rated high or critical severity, 36% were fixed, close to the roughly 37% for reports that research firms verified by hand between April and October. The same post discloses that running the same version against the same code shifts the number of findings by about 11%.

The fix rates come from a filtered pool. Projects passed an eligibility review, met a capacity requirement and chose to opt in, and scans pause when unaddressed reports pile up. The median time to fix is computed only from reports that were fixed.

Anthropic has yet to disclose whether two runs find the same vulnerabilities, or how long unfixed reports stay open. Until it does, the headline fix rate is hard to call either a result or noise.

▶ Read: https://blog.pebblous.ai/report/anthropic-oss-scanner-two-month-results/en/
#Anthropic #OSSScanner #OpenSourceSecurity #AIDataQuality #Pebblous
