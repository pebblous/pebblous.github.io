# SNS 홍보 글: 클로드 데스크톱 몰래 기기 조사… 앤트로픽 사과·데이터 삭제

> 소스: blog/claude-desktop-umber-finch-device-check/ko/index.html
> 생성일: 2026-12-30
> URL (KO): https://blog.pebblous.ai/blog/claude-desktop-umber-finch-device-check/ko/
> URL (EN): https://blog.pebblous.ai/blog/claude-desktop-umber-finch-device-check/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

앤트로픽이 클로드 데스크톱에서 사용자에게 알리지 않고 돌린 기기 조사 시험을 끝내고, 모은 데이터를 지운다고 발표했다.

앤트로픽 지원 페이지에 따르면 시험은 12월 15일부터 27일까지 개인 계정의 10% 미만에서 돌았다. 하드웨어 일련번호, TPM 공개키, VPN 사용 여부 등을 모았고, 가짜 계정을 대량으로 만들어 되파는 계정 농장을 가려내는 것이 목적이었다. 시험은 릴리스 노트에 없었다. 외부 개발자 Wild Variable이 Windows 앱에서 Umber Finch라는 모듈을 찾아냈고, Engadget은 이 모듈이 최대 136개 항목을 모을 수 있었다고 전했다. 앤트로픽은 코드가 "시험에 필요한 것보다 넓었다"고 인정하고, iOS·안드로이드 앱에도 비슷한 코드가 있었다고 처음 밝혔다.

남은 코드는 안정판 20.3155.2 이상으로 업데이트해야 지워진다. 데이터 삭제에는 법적으로 보관해야 하는 경우를 빼는 단서가 붙었다.

전문은 이 사례를 목적에 맞춰 수집 항목을 먼저 정하고 그 목록을 사용자에게 공개하는 순서가 빠진 일로 짚었다.

▶ 전문: https://blog.pebblous.ai/blog/claude-desktop-umber-finch-device-check/ko/
#클로드 #앤트로픽 #개인정보 #데이터최소수집 #페블러스

---

## LinkedIn · Facebook (EN)

Anthropic has shut down a device-checking test it ran inside the Claude Desktop app without telling users, and says it is deleting the data it gathered.

According to Anthropic's support page, the test ran from December 15 to 27 on fewer than 10% of Free, Pro, Max and Ultra personal accounts. It collected hardware serial numbers, TPM public keys and whether a VPN or proxy was in use, with the aim of catching account farms that create fake accounts in bulk and resell access. None of this appeared in the release notes. An outside developer known as Wild Variable found the module, nicknamed Umber Finch, while examining the Windows app, and Engadget reported it could gather up to 136 fields. Anthropic conceded the code "was broader than the test required," and disclosed for the first time that its iOS and Android apps had carried similar code.

Desktop users need version 20.3155.2 or later on the stable channel to remove what is left. The deletion excludes data the company is legally required to keep.

The full analysis reads the case as a missing sequence: deciding what to collect based on the purpose, then publishing that list to users.

▶ Read: https://blog.pebblous.ai/blog/claude-desktop-umber-finch-device-check/en/
#Claude #Anthropic #Privacy #DataMinimization #Pebblous
