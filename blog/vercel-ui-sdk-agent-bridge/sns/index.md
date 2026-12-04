# SNS 홍보 글: 버셀 UI SDK 공개, 에이전트가 화면을 직접 다루는 Agent Bridge

> 소스: blog/vercel-ui-sdk-agent-bridge/ko/index.html
> 생성일: 2026-11-30
> URL (KO): https://blog.pebblous.ai/blog/vercel-ui-sdk-agent-bridge/ko/
> URL (EN): https://blog.pebblous.ai/blog/vercel-ui-sdk-agent-bridge/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

버셀 랩스가 AI 에이전트용 화면 부품 라이브러리 UI SDK를 Apache-2.0 라이선스의 베타로 공개했다.

MarkTechPost는 11월 13일 이 라이브러리에 포커스, 키보드 이동, 선택, 팝업 같은 동작 50여 개가 들어 있다고 보도했다. 함께 나온 Agent Bridge를 붙이면 에이전트는 페이지 전체를 훑지 않는다. 부품의 상태와 가능한 동작 목록을 받아 직접 조작한다. 버셀이 11월 24일 문서에 올린 측정에서 설정 화면 하나를 고치는 과제의 도구 호출은 17번에서 2번으로 줄었다. 같은 화면을 기존 브라우저 도구로 다루면 호출 수는 그대로였다.

화면의 부품은 같았고 에이전트에게 건네는 형식만 달랐다. 브리지는 UI SDK로 만든 화면에서만 작동하고, allow 콜백을 넣지 않으면 지원하는 동작을 모두 받아들인다.

수치는 버셀이 직접 돌린 과제 하나의 결과다. 널리 인용된 69% 감소는 공개 뒤 두 번 바뀐 표의 첫 판에서 나왔다. 전문은 이 차이를 에이전트가 읽는 상태 기록의 형식과 품질 문제로 짚었다.

▶ 전문: https://blog.pebblous.ai/blog/vercel-ui-sdk-agent-bridge/ko/
#버셀 #UISDK #AI에이전트 #AgentBridge #페블러스

---

## LinkedIn · Facebook (EN)

Vercel Labs has released UI SDK, a library of interface behaviors built for AI agents, as an Apache-2.0 beta.

MarkTechPost reported on November 13 that the library packages more than 50 behaviors, including focus, keyboard navigation, selection and popups, for React, Vue, Svelte, Solid and Web Components. It ships with Agent Bridge. With the bridge on a page, an agent stops reading the whole page and instead receives each component's state and the actions it allows, then calls those actions directly. In a measurement Vercel posted on November 24, an agent editing one project-settings page made 2 tool calls instead of 17. Driving the same UI SDK page with ordinary browser tools still needed 17 calls.

The components were the same in both setups. Only the format handed to the agent changed. The bridge works only on screens built from UI SDK components, and unless an allow callback is supplied it accepts every action it supports.

All the figures come from a single task Vercel ran itself. The widely quoted 69% cut comes from the launch-day version of a table that has since been revised twice. The full analysis reads the gap as a question of the format and quality of the state record an agent reads.

▶ Read: https://blog.pebblous.ai/blog/vercel-ui-sdk-agent-bridge/en/
#Vercel #AIAgents #WebDevelopment #AgentBridge #Pebblous
