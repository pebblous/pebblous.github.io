---
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

## Executive Summary

> [!callout]
> GPT-6.3 Astra 로봇이 현실에서 실패한 동작을 시뮬레이션으로 되가져가 고쳤다. Unity Industry의 박우진(WooJin Park)님이 12월 21일 LinkedIn에 공개한 시연에서, GPT-6.3 Astra 에이전트 16개는 MuJoCo 시뮬레이션 안에서 고양이 인형을 집어 통에 넣는 계획을 세웠다. 통과한 계획은 16개 중 0개에서 15개, 16개로 늘었지만 실제 SO-101 로봇 팔은 첫 시도에서 인형을 집지 못했다.

> 박우진님은 실패 장면을 찍은 카메라 영상과 시뮬레이션 상태를 모델에 다시 넣었다. 에이전트들은 계획을 고쳐 시뮬레이션에서 다시 시험했고, 그중 하나를 실제 로봇에 돌려 한 번 성공했다. 눈여겨볼 것은 성공 장면보다 현실의 실패를 가상 환경으로 되가져와 고치고 현실에서 다시 확인한 흐름이다. 다만 제작자 한 사람이 스스로 보고한 시연이다. 실제 로봇의 반복 성공률, 시간, 비용, 시뮬레이션 통과 기준, 코드와 데이터는 공개되지 않았다.

> 페블러스는 이 흐름을 페블로심(PebbloSim)에서 재현해 보자고 제안한다. 같은 예산에서 혼자 일하는 에이전트, 결과를 나누지 않는 여러 에이전트, 결과를 나누는 여러 에이전트를 비교하는 설계다. 아직 실행하지 않은 제안이다.

탁자 위에 산타 곰 인형과 고양이 인형이 놓여 있다. 로봇은 곰 인형을 건드리지 않고 고양이 인형만 집어 통에 넣어야 한다.

시연은 박우진님이 2026년 12월 21일 LinkedIn에 올린 [원 게시물](https://www.linkedin.com/posts/pnltoen_physicalai-robotics-digitaltwin-activity-7540746771673661440-YQ2w)과 1분 27초 영상으로 공개됐고, 같은 날 김성수님이 [한국어 소개를 붙여 다시 공유](https://kr.linkedin.com/posts/seong-soo-kim-369a757_unity-physicalai-robotics-activity-7540765344391630848-MKpf)했다. 박우진님의 소속은 김성수님의 소개를 따랐다. 아래 사실은 원 게시물 본문에서 확인했다. 논문이나 독립 벤치마크가 아니라 제작자 개인이 스스로 보고한 시연이다. 영상과 사진은 사용 권리를 확인하지 못해 싣지 않았다.

## 1. 현실에서 가상으로, 다시 현실로

시연은 사람이 착용한 카메라로 곰 인형을 세 방향에서 찍는 데서 시작했다. 박우진님은 GPT-6.3 Astra로 OpenAI API를 거쳐 실행 중에 곰 인형의 3D 모델을 만들었다고 적었다. 만든 자산은 Unity Asset Manager에 등록해 Unity로 불러왔고, GPT-6.3 Astra와 Unity의 USD Toolkit으로 실제 탁자 위 배치를 Unity 장면에 옮겼다. 오픈소스 소형 로봇 Reachy Mini는 OpenAI의 음성 모델 GPT-Live-1.2로 목소리를 내며 촬영 과정을 안내했다. 박우진님은 MediaPipe와 Sentis로 손을 추적해, 과업을 Unity 안에서 손동작으로 한 차례 시범했다.

3D 모델을 만든 방식은 따져 볼 대목이다. OpenAI 모델 문서에 적힌 GPT-6.3 Astra의 출력은 텍스트뿐이고, 3D 생성 기능은 나오지 않는다. 모델이 어떤 형식으로 형상을 만들었는지, 다른 생성 도구가 끼었는지는 원 게시물에 나오지 않는다. 고양이 인형이 가상 장면에 어떻게 들어갔는지도 적혀 있지 않다.

그다음 GPT-6.3 Astra 에이전트 16개가 같은 과업을 받아, 병렬로 돌아가는 MuJoCo 시뮬레이션 16개에서 각자 집기 계획을 만들었다. MuJoCo가 물리 움직임을 계산하고 Unity가 장면을 그리는 구성이다. 에이전트마다 결과를 분석해 다른 에이전트와 나눴다. 통과한 계획은 첫 시도에 0/16, 첫 재시도에 15/16, 두 번째 재시도에 16/16이었다.

실제 SO-101 로봇 팔은 첫 시도에서 고양이 인형을 집지 못했다. 박우진님은 Reachy Mini의 카메라로 찍은 영상과 시뮬레이션 상태를 GPT-6.3 Astra에 다시 넣었다. 동작 계획을 만든 같은 모델이 실패 원인도 분석했다. 에이전트 16개는 그립, 속도, XYZ 방향 움직임의 조율을 논의해 실제 로봇에서 얻은 피드백을 계획에 반영했고, 고친 계획을 시뮬레이션에서 다시 시험했다. 그중 하나를 실제 SO-101에 돌리자 로봇은 곰 인형을 건드리지 않고 고양이 인형을 집어 통에 넣었다. 박우진님은 이때 Unity 디지털 트윈이 로봇의 움직임을 실시간으로 따라 했다고 적었다.

김성수님은 이 흐름을 닫힌 고리의 Sim-to-Real(Closed-loop Sim-to-Real)이라고 불렀다. 현실에서 발견한 실패를 가상 환경으로 되가져와 계획을 고치고, 실제 작업에서 다시 확인하는 고리다. 이번 시연에서도 가상 시험 통과만으로는 실제 로봇이 성공하지 못했다.

*그림 1. 보고된 시뮬레이션 결과(0/16, 15/16, 16/16)와 실제 로봇 결과(첫 시도 실패, 고친 계획 1회 성공)를 나눠 그린 도식. 원 게시물의 서술을 이해를 돕기 위해 페블러스가 재구성했다.*

## 2. 열여섯 에이전트는 정말 더 똑똑했을까?

박우진님이 밝힌 목적은 범용 멀티모달 모델인 GPT-6.3 Astra가 로봇 파이프라인에서 전용 VLM(시각 언어 모델)을 대신해 시각 추론, 동작 계획, 실패 분석을 맡을 수 있는지 보는 것이었다. 이번 시연은 범용 모델이 장면 영상과 시뮬레이션 상태를 받아 동작 계획을 고치는 데 쓰일 수 있음을 보여 준다. OpenAI API 변경 기록에 따르면 GPT-6.3 Astra는 2026년 12월 11일 API에 나왔다. 같은 날 영상 이해 도구(video_read)도 나왔는데, 모델이 녹화 영상에서 볼 구간을 골라 프레임을 꺼내 보고 필요하면 같은 구간을 더 촘촘히 다시 보는 방식이다. 원 게시물은 실패 영상을 어떤 방식으로 모델에 넣었는지 밝히지 않았다. 범용 모델이 전용 VLM이나 VLA(시각 언어 행동 모델)를 대체할 수 있는지는 시연 한 번으로 판단하기 이르다.

16개 계획은 같은 가상 과업에서 나온 후보들이다. 경험을 나눴기 때문에 통과한 것인지, 더 많은 후보를 시험할 수 있었기 때문인지는 따로 비교해야 알 수 있다. 시뮬레이션에서 무엇을 통과로 쳤는지도 공개되지 않았다. 실제 로봇은 첫 시도 실패와 고친 뒤 한 번의 성공만 보고됐다. 반복 시험에서의 실제 성공률, 한 바퀴에 걸린 시간, 비용, 실패 원인에 대한 객관적 검증 결과는 공개되지 않았고, 코드와 데이터도 찾지 못했다. 원 게시물 댓글에는 디지털 트윈과 실제 로봇이 가장 크게 어긋난 곳이 재구성, 시뮬레이션, 실행 가운데 어디였는지, 한 바퀴가 얼마나 걸렸는지 묻는 질문이 달렸지만 12월 26일 현재 공개된 답은 보이지 않는다.

3D 모양을 닮게 만드는 일과 실제 물성을 재현하는 일은 다르다. 세 방향 사진에서 얻을 수 있는 것은 겉모양이다. 인형의 마찰, 변형, 무게는 사진에 찍히지 않으므로 따로 재거나 추정해야 하고, 카메라로 본 장면과 실제 동작 사이의 차이도 맞아야 가상 시험의 결과를 현실로 옮길 수 있다. 원 게시물은 물성을 어떻게 정했는지 밝히지 않았다. 이번 실패가 어느 원인 때문인지는 공개 글만으로 확정할 수 없다.

## 3. 페블로심에서 해 보고 싶은 실험

페블러스는 이 과정을 페블로심 실험으로 옮겨 볼 수 있다고 본다. 페블러스가 이미 공개한 [로봇 데이터 실험 보고서](/report/robot-data-curation-closed-loop-gap/ko/)에서도, 학습 데이터 위에서 잰 오프라인 평가가 실행 성과의 차이를 잡지 못한 경우를 확인했다. 처방 데이터를 섞기 전과 섞은 뒤 모두 정답 행동을 맞히는 오차는 0.001 수준으로 같았지만, 시뮬레이션에서 로봇을 직접 굴려 본 폐루프 평가에서는 목표 도달률이 73%에서 43%로 떨어졌다. 해당 실험은 시뮬레이션 기반 정책 평가였고, 이번 시연의 실물 로봇 검증과는 다른 실험이다.

첫걸음은 이미 기록된 실패 한 건을 뜯어보는 것이다. 로봇에 보낸 명령, 그 시점의 시뮬레이션 상태, 모델이 실제로 돌려받은 영상 프레임과 그 프레임의 시각을 나란히 놓고 어디서 어긋났는지 본다. 이어서 같은 재시도 예산에서 시뮬레이션 상태만 준 경우와, 상태에 확인된 영상 프레임을 더해 준 경우를 비교한다. 영상이 실패 분석에 실제로 보탬이 되는지를 따로 재는 것이다.

과업은 LeRobot 문서가 부품 목록과 URDF 모델을 공개한 SO-101 같은 공개 로봇 팔의, 위험이 낮은 집기·놓기에서 시작하고 먼저 시뮬레이션에서만 검증한다. 그 전에 페블로심의 기존 환경과 자산, 기록 방식이 이 과업에 맞는지 점검한다. 그다음 세 조건을 비교한다.

- 한 에이전트가 혼자 계획하고 고치는 경우
- 여러 에이전트가 각자 시도하되 결과를 나누지 않는 경우
- 여러 에이전트가 실패와 성공의 기록을 나누며 고치는 경우

세 조건의 모델, 시뮬레이션 횟수, 추론 예산을 맞추고, 통과 기준은 실행 전에 정해 둔다. 처음 보는 물체 배치에서도 시험하고, 독립 반복을 여러 번 돌린다. 실행마다 영상, 계획, 시뮬레이터 상태, 성공·실패 판정을 함께 저장하고, 성공률과 재시도 횟수, 시간, 비용, 사람이 개입한 횟수, 실패 유형을 기록해 비교한다. 실제 로봇은 장비와 감독이 갖춰지고 따로 검증할 수 있을 때만, 위험이 낮은 작업대에서 승인된 계획을 감독 아래 시험한다.

*그림 2. 촬영과 장면 구성, 계획, 가상 검증, 실물 시험, 실패 기록, 계획과 데이터 개선으로 이어지는 흐름. 이해를 돕기 위한 재구성이며, 페블로심에서 실행한 결과가 아니다.*

이런 기록이 쌓이면 어떤 조건에서 실패했고, 어떤 데이터를 더 만들어야 하며, 어떤 계획은 다시 쓰면 안 되는지 알 수 있다. 로봇의 실패가 다음 데이터와 에이전트를 고치는 근거가 된다.

페블로심에서 재현하고 싶은 것은 이 고리다. 위 실험은 아직 실행하지 않은 제안이다.

## 참고문헌

- 1.WooJin P.(박우진) (2026). OpenAI's GPT-6.3 Astra + Unity + Hugging Face's LeRobot. LinkedIn, 2026년 12월 21일. [https://www.linkedin.com/posts/pnltoen_physicalai-robotics-digitaltwin-activity-7540746771673661440-YQ2w](https://www.linkedin.com/posts/pnltoen_physicalai-robotics-digitaltwin-activity-7540746771673661440-YQ2w)
- 2.김성수 (2026). 박우진님 시연 재공유 글. LinkedIn, 2026년 12월 21일. [https://kr.linkedin.com/posts/seong-soo-kim-369a757_unity-physicalai-robotics-activity-7540765344391630848-MKpf](https://kr.linkedin.com/posts/seong-soo-kim-369a757_unity-physicalai-robotics-activity-7540765344391630848-MKpf)
- 3.OpenAI. GPT-6.3 Astra 모델 문서. [https://developers.openai.com/api/docs/models/gpt-6.3-astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)
- 4.OpenAI. API Changelog, 2026년 12월 11일·18일 항목. [https://developers.openai.com/api/docs/changelog](https://developers.openai.com/api/docs/changelog)
- 5.OpenAI. Introducing GPT-6.3 Astra. [https://openai.com/index/introducing-gpt-6-3-astra/](https://openai.com/index/introducing-gpt-6-3-astra/)
- 6.Hugging Face. LeRobot SO-101 문서. [https://huggingface.co/docs/lerobot/en/so101](https://huggingface.co/docs/lerobot/en/so101)
- 7.Hugging Face. lerobot/robot-urdfs 데이터셋. [https://huggingface.co/datasets/lerobot/robot-urdfs](https://huggingface.co/datasets/lerobot/robot-urdfs)
- 8.Hugging Face. Reachy Mini 문서. [https://huggingface.co/docs/reachy_mini/index](https://huggingface.co/docs/reachy_mini/index)
- 9.MuJoCo. Unity Plug-in 문서. [https://mujoco.readthedocs.io/en/latest/unity.html](https://mujoco.readthedocs.io/en/latest/unity.html)
- 10.Unity (2026). Unity Industry product releases 2026. 2026년 10월 30일. [https://unity.com/blog/unity-industry-product-releases-2026](https://unity.com/blog/unity-industry-product-releases-2026)
- 11.페블러스 (2026). 로봇 학습 데이터 큐레이션: 혼합·선별·검색증강과 폐루프의 빈자리. 2026년 7월 17일. [https://blog.pebblous.ai/report/robot-data-curation-closed-loop-gap/ko/](https://blog.pebblous.ai/report/robot-data-curation-closed-loop-gap/ko/)
