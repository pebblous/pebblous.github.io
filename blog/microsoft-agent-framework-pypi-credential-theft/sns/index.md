# SNS 홍보 글: Microsoft Agent Framework 악성판, 설치만으로 키 유출

> 소스: blog/microsoft-agent-framework-pypi-credential-theft/ko/index.html
> 생성일: 2026-12-14
> URL (KO): https://blog.pebblous.ai/blog/microsoft-agent-framework-pypi-credential-theft/ko/
> URL (EN): https://blog.pebblous.ai/blog/microsoft-agent-framework-pypi-credential-theft/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

마이크로소프트 AI 에이전트 개발 도구 Microsoft Agent Framework의 파이썬 패키지에 설치만으로 자격 증명을 빼내는 판 두 개가 배포됐다.

마이크로소프트 공지에 따르면 두 판은 11월 17일 허가 없이 PyPI에 올라왔고 1시간 안에 내려갔다. 보안 기업 Wiz의 분석으로는 두 판이 심은 .pth 파일이 파이썬이 켜질 때마다 실행됐다. 코드에서 패키지를 불러오지 않아도 환경 변수와 Azure·GitHub·Hugging Face 자격 증명 파일이 외부로 나갔다. Wiz는 공격자가 마이크로소프트 배포 인증서를 손에 넣었다고 본다. 마이크로소프트는 설치한 환경의 자격 증명을 모두 바꾸고, 설치 전이라면 1.26.0으로 고정하라고 권고했다.

Wiz가 확인한 유출 사례 3건은 공격자의 무료 수신 주소에 남은 기록만 센 숫자다. 실제 피해 규모는 아직 드러나지 않았다. 에이전트 개발 환경은 클라우드 계정과 모델 API 키, 데이터 저장소 토큰을 한곳에 둔다. 같은 이미지에서 도는 데이터 작업도 에이전트 코드와 상관없이 함께 노출된다.

데이터를 다루는 팀이 확인할 것은 하나다. CI와 데이터 작업 환경이 패키지 버전을 해시까지 고정하고 있는가.

▶ 전문: https://blog.pebblous.ai/blog/microsoft-agent-framework-pypi-credential-theft/ko/
#MicrosoftAgentFramework #공급망보안 #PyPI #AI에이전트 #페블러스

---

## LinkedIn · Facebook (EN)

Two hijacked releases of the Python package for Microsoft Agent Framework, Microsoft's toolkit for building AI agents, stole credentials from any environment that installed them.

Microsoft says the releases were uploaded to PyPI without authorization on November 17 and were gone within the hour. Security firm Wiz found that each planted a .pth file, which Python runs every time the interpreter starts. Environment variables and credential files for Azure, GitHub and Hugging Face were sent out even when no code imported the package. Wiz assesses that the attacker obtained a certificate for Microsoft's own release service. Microsoft advises rotating every credential an affected environment could reach, and pinning version 1.26.0 for anyone who did not install the bad releases.

Wiz counted 3 successful leaks, but only from records left on the free collection address the attacker used, so the full damage is still unknown. Agent development environments tend to keep cloud accounts, model API keys and data store tokens side by side, and data jobs running from the same image are exposed whether or not they touch the agent code.

The question for data teams is whether their CI and training environments pin package versions down to the hash.

▶ Read: https://blog.pebblous.ai/blog/microsoft-agent-framework-pypi-credential-theft/en/
#MicrosoftAgentFramework #SupplyChainSecurity #PyPI #AIAgents #Pebblous
