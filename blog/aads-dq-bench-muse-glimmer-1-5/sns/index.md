# SNS 홍보 글 · Muse Glimmer 1.5와 AADS-DQ-Bench

> 소스: blog/aads-dq-bench-muse-glimmer-1-5/
> 생성일: 2026-12-24
> URL (KO): https://blog.pebblous.ai/blog/aads-dq-bench-muse-glimmer-1-5/ko/
> URL (EN): https://blog.pebblous.ai/blog/aads-dq-bench-muse-glimmer-1-5/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

Mac에서 실행한 Meta Muse Glimmer 1.5가 페블러스의 데이터 품질관리 평가 AADS-DQ-Bench에서 완수율 96.5%로 Codex Sol, Claude Opus 5.5와 공동 1위를 기록했다.

로봇이 컵을 집는 영상에서 손이 닫히는 순간과 동작 기록의 시점이 맞을까? 이전 세대와 지난 편의 K-EXAONE이 세 조건 모두 실패한 이 과제를 새 모델은 세 번 모두 첫 시도에 통과했다. 이번 평가에서 언어 모델은 Mac에서 구동했고 일부 데이터 처리와 시뮬레이션에는 내부 서버를 썼다.

반면 학습 사진을 줄인 뒤 전체 정확도는 거의 그대로였지만 빙하 사진을 맞힌 수가 여덟 장 줄어 독립 품질 검사에서 탈락했다. 데이터를 줄일 때 어떤 범주의 성능을 지켜야 할지 먼저 정해 두는 이유다. 후속편에서 두 세대의 실행 기록과 처리시간을 비교했다.

▶ 전체 글 https://blog.pebblous.ai/blog/aads-dq-bench-muse-glimmer-1-5/ko/
#페블러스 #MuseGlimmer #데이터품질 #피지컬AI

---

## LinkedIn · Facebook (EN)

Meta’s Muse Glimmer 1.5 ran on a Mac and tied Codex Sol and Claude Opus 5.5 for the highest completion rate on Pebblous AADS-DQ-Bench. The agent completed 55 of 57 data quality cases. Internal servers handled some data processing and simulation.

When a robot closes its gripper, does the video match the timestamp in the action log? The previous Muse model and K-EXAONE failed this check under all three conditions. The new model passed each on its first attempt.

One failure echoed the earlier K-EXAONE evaluation. After the agent reduced a training dataset, overall classifier accuracy barely moved. Yet the classifier recognized eight fewer glacier images, enough to fail the independent quality check. The follow-up compares both Muse generations case by case and shows how the agent recovered when its first two attempts to reduce robot data fell short.

▶ Read https://blog.pebblous.ai/blog/aads-dq-bench-muse-glimmer-1-5/en/
#Pebblous #MuseGlimmer #DataQuality #PhysicalAI
