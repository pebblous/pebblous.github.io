# SNS 홍보 글: Muse Glimmer 1.5의 비약, 데이터 품질관리에서

> 소스: blog/aads-dq-bench-muse-glimmer-1-5/
> 생성일: 2026-12-24
> URL (KO): https://blog.pebblous.ai/blog/aads-dq-bench-muse-glimmer-1-5/ko/
> URL (EN): https://blog.pebblous.ai/blog/aads-dq-bench-muse-glimmer-1-5/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

Meta의 로컬 모델 Muse Glimmer 1.5가 이전 세대 1.0이 실패한 데이터 품질관리 과제 열두 건 가운데 열 건을 통과했다.

페블러스의 AADS-DQ-Bench에서 완수율은 78.9%에서 96.5%로 올라 Codex Sol, Claude Opus 5.5와 공동 1위가 됐다. 로봇이 컵을 집는 영상에서 손이 닫히는 순간과 동작 기록의 시점을 맞추는 과제는 1.0이 세 조건 모두 실패했는데, 1.5는 세 번 모두 첫 시도에 통과했다. 언어 모델은 Mac에서 구동했고 일부 데이터 처리와 시뮬레이션에는 내부 서버를 썼다.

남은 약점도 있다. 학습 사진을 줄인 뒤 전체 정확도는 거의 그대로였지만 빙하 사진을 맞힌 수가 여덟 장 줄어 독립 품질 검사에서 탈락했다. 데이터를 줄일 때 어떤 범주의 성능을 지켜야 할지 먼저 정해 두는 이유다.

▶ 전체 글 https://blog.pebblous.ai/blog/aads-dq-bench-muse-glimmer-1-5/ko/
#페블러스 #MuseGlimmer #데이터품질 #피지컬AI

---

## LinkedIn · Facebook (EN)

Meta's local model Muse Glimmer 1.5 passed 10 of the 12 data quality tasks that its predecessor, version 1.0, failed.

On Pebblous AADS-DQ-Bench, its completion rate rose from 78.9% to 96.5%, tying Codex Sol and Claude Opus 5.5 for first. One task asks whether the moment a robot's gripper closes on camera matches the timestamp in its action log. Version 1.0 failed it under all three conditions; 1.5 passed each on the first attempt. The language model ran on a Mac, with internal servers handling some data processing and simulation.

A weakness remains. After the agent reduced a training dataset, overall classifier accuracy barely moved, yet the classifier recognized eight fewer glacier images, enough to fail the independent quality check. It is a reminder to decide which categories must keep their performance before cutting data.

▶ Read https://blog.pebblous.ai/blog/aads-dq-bench-muse-glimmer-1-5/en/
#Pebblous #MuseGlimmer #DataQuality #PhysicalAI
