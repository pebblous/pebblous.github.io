# SNS 홍보 글: ChatGPT 데스크톱, 학습 꺼도 코드 업로드… 오픈AI 버그 시인

> 소스: blog/chatgpt-desktop-codex-git-diff-upload/ko/index.html
> 생성일: 2027-01-02
> URL (KO): https://blog.pebblous.ai/blog/chatgpt-desktop-codex-git-diff-upload/ko/
> URL (EN): https://blog.pebblous.ai/blog/chatgpt-desktop-codex-git-diff-upload/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

오픈AI의 ChatGPT 데스크톱 앱이 학습과 분석 수집을 모두 끈 사용자의 작업 중인 코드를 서버로 보냈다.

보안업체 Mooth가 12월 31일 공개한 분석에 따르면 이 앱의 Codex 기능은 아직 커밋하지 않은 Git 변경분과 새 파일을 한 턴에 최대 1MiB까지 분석 서버로 올렸다. 시험용으로 만든 .env.local 파일을 담은 요청도 서버가 그대로 접수했다. 오픈AI Codex 책임자 티보 소티오는 같은 날 X 게시물에서 6월에 들어간 버그라고 인정했고, 오픈AI는 기능을 껐다.

앱 안의 러스트 런타임은 분석 끄기 설정을 지켰다. 그 런타임을 감싼 일렉트론 층의 전송 경로는 학습 허용 여부도 분석 설정도 확인하지 않았다. 오픈AI는 받은 데이터를 쓰지 않았다고 밝혔지만, 외부 분석으로 확인된 것은 데이터가 서버에 도착해 접수됐다는 데까지다.

설정 화면은 약 7개월 동안 꺼짐을 표시했고, 전송을 찾아낸 것은 HTTPS 트래픽 캡처였다. 개발 PC에 AI 코딩 도구를 허용하는 회사라면 승인 절차에서 설정값과 함께 도구가 실제로 내보내는 트래픽을 점검할 일이다.

▶ 전문: https://blog.pebblous.ai/blog/chatgpt-desktop-codex-git-diff-upload/ko/
#ChatGPT데스크톱 #Codex #데이터거버넌스 #개인정보보호 #페블러스

---

## LinkedIn · Facebook (EN)

OpenAI's ChatGPT Desktop app uploaded users' work-in-progress code to its servers even after they had switched off both model training and analytics.

According to an analysis published on December 31 by security firm Mooth, the app's Codex feature sent uncommitted Git changes and newly created files to an analytics endpoint, up to 1MiB per turn. The server accepted a request that carried a synthetic .env.local test file. Thibault Sottiaux, who leads Codex at OpenAI, acknowledged in an X post the same day that the bug dated back to June, and OpenAI disabled the feature.

The Rust runtime inside the app honored the analytics opt-out. The Electron layer wrapped around it had its own upload path, and that path checked neither the training preference nor the analytics setting. OpenAI says it did not use the data it received; outside analysis has confirmed only that the data arrived and was accepted.

For about seven months the settings screen showed the switches as off, and it took an HTTPS traffic capture to find the uploads. Companies that allow AI coding tools on developer machines should review what those tools actually send over the network, alongside the settings, before approving them.

▶ Read: https://blog.pebblous.ai/blog/chatgpt-desktop-codex-git-diff-upload/en/
#ChatGPT #Codex #DataGovernance #Privacy #Pebblous
