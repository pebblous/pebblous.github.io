# SNS 홍보 글: 로봇 지도 데이터 NeuROAM 공개… 여러 층 완주 기법 전무

> 소스: blog/neuroam-multi-robot-slam-dataset/ko/index.html
> 생성일: 2026-12-26
> URL (KO): https://blog.pebblous.ai/blog/neuroam-multi-robot-slam-dataset/ko/
> URL (EN): https://blog.pebblous.ai/blog/neuroam-multi-robot-slam-dataset/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

노스이스턴대의 다중 로봇 지도 데이터셋 NeuROAM에서 여러 층 전체 기록을 끝까지 추적한 SLAM 기법은 없었다.

12월 24일 arXiv에 공개된 프리프린트(동료 심사 전)에 따르면, 생김새가 다른 로봇 다섯 대가 같은 센서를 싣고 캠퍼스 두 건물의 14개 층과 실외를 함께 기록했다. 연구진은 IMU를 쓰는 단일 로봇 SLAM 4종을 엘리베이터로 층을 오간 전체 기록 셋에 돌렸고, 셋을 모두 완주한 기법은 없었다. 협업 SLAM 2종은 실제 이동 경로를 정답으로 받고도 닮은 층끼리 지도를 이어 붙였다. Swarm-SLAM이 로봇 한 대 안에서 찾은 LiDAR 재방문 연결 1,692건 가운데 932건이 다른 층을 이었다.

NeuROAM에는 사람이 카메라와 LiDAR로 대조해 확정한 재방문 정답 246건이 있어, 어느 연결이 지도를 틀었는지 셀 수 있다. 실측 무선 링크를 재생하자 두 기법이 찾은 로봇 간 재방문은 절반 아래로 줄었다.

전문은 이 실패를 데이터 쪽 문제로 짚었다. 여러 층을 오가는 로봇 데이터를 모으는 팀이 먼저 셀 것은 닮은 층 구간과 무선이 끊긴 구간이 기록에 몇 번 들어 있는지, 그 구간의 재방문에 사람이 확인한 정답이 있는지다.

▶ 전문: https://blog.pebblous.ai/blog/neuroam-multi-robot-slam-dataset/ko/
#NeuROAM #협업SLAM #로봇데이터셋 #피지컬AI #페블러스

---

## LinkedIn · Facebook (EN)

None of the SLAM methods tested on NeuROAM, a new multi-robot mapping dataset from Northeastern University, tracked its multi-floor recordings to the end.

Five robots of different builds, each carrying the same sensor box, recorded 14 floors across two campus buildings plus the paths between them, according to a preprint posted to arXiv on December 24 and not yet peer reviewed. Four IMU-based single-robot methods were run on three uncut recordings in which the robots rode elevators between floors, and none completed all three. Two collaborative SLAM methods were given each robot's true path yet still stitched together floors with near-identical layouts. Swarm-SLAM linked different floors with 932 of the 1,692 LiDAR revisit links it found within single robots.

The dataset ships 246 revisits confirmed by hand against camera images and LiDAR scans, so researchers can count which links broke a map. When the recorded radio links were replayed, the inter-robot revisits each method found fell by more than half.

The full analysis treats the failure as a data problem. Teams collecting multi-floor robot data can start by counting how many look-alike-floor and radio-dropout stretches their recordings contain, and whether the revisits in those stretches carry human-verified ground truth.

▶ Read: https://blog.pebblous.ai/blog/neuroam-multi-robot-slam-dataset/en/
#NeuROAM #CollaborativeSLAM #RobotDatasets #PhysicalAI #Pebblous
