---
title: 합성데이터란? 실제 데이터를 본떠 만든 AI 학습 데이터
subtitle: 뜻·종류·만드는 법, 그리고 믿고 쓸 수 있는지 재는 법
date: 2026-03-02
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# 합성데이터란? 실제 데이터를 본떠 만든 AI 학습 데이터

_뜻·종류·만드는 법, 그리고 믿고 쓸 수 있는지 재는 법_

# 합성데이터란? 실제 데이터를 본떠 만든 AI 학습 데이터뜻·종류·만드는 법, 그리고 믿고 쓸 수 있는지 재는 법

**합성데이터(Synthetic Data)**는 현장에서 직접 모은 기록이 아니라, 실제 데이터의 통계적 특성이나 물리 법칙·규칙을 본떠 컴퓨터로 새로 만든 데이터다. ‘합성 데이터’로 띄어 쓰기도 한다. 표, 문장, 이미지, 로봇 동작 기록까지 어떤 형태로든 만들 수 있고, AI 학습 데이터가 모자라거나 개인정보 때문에 실제 데이터를 쓰기 어려울 때 주로 쓴다.

개인정보보호위원회는 2024년 12월 낸 「합성데이터 생성·활용 안내서」에서 합성데이터를, 원본 데이터의 형식·구조와 통계적 분포·패턴을 학습해 컴퓨터 시뮬레이션이나 알고리즘으로 만든 모의·가상 데이터로 정의했다([개인정보위 보도자료](https://www.pipc.go.kr/np/cop/bbs/selectBoardArticle.do?bbsId=BS074&mCode=C020010000&nttId=10871)).

2026년 3월 만든 합성데이터 허브를 2026년 12월 정의 글로 고쳐 썼다. 그동안 모은 합성데이터 글은 [7절 글 모음](#posts)에 그대로 있다.

1. 1 · 본뜬다무엇을 닮게 할지 정한다원본 표의 분포, 장면의 물리 법칙, 병리학자가 아는 조직 모양처럼 새 데이터가 따라야 할 기준
2. 2 · 만든다새 레코드를 찍어 낸다생성 모델, 시뮬레이터, 생성 AI, 규칙 프로그램이 원본에 없던 행·장면·문장을 만든다
3. 3 · 잰다믿고 쓸 수 있는지 확인한다원본을 얼마나 닮았나(충실도), 학습에 쓸모가 있나(유용성), 원본 속 사람을 드러내지 않나(프라이버시)

***그림 1. 합성데이터를 만드는 세 단계.** 만드는 일보다 재는 일이 어렵다. 3단계를 건너뛴 합성데이터는 실제 데이터에서 성능을 떨어뜨리거나 원본 속 개인정보를 드러낼 수 있다(4절).*

## 합성데이터는 왜 만들어 쓰나

실제 데이터가 가장 좋다는 데는 이견이 없다. 문제는 실제 데이터가 늘 손에 들어오지는 않는다는 점이다. 합성데이터를 찾는 사정은 대개 셋 가운데 하나다.

**드물어서 모을 수 없다.** 사고 직전 장면, 공장 설비의 드문 결함, 로봇이 처음 보는 집처럼 현장에서 기다려도 잘 오지 않는 경우가 있다. 애플 연구진은 가상 집 1,000채에서 만든 영상·지시문·동작 자료로만 휴머노이드를 학습시켜, 처음 보는 실제 집 6곳의 시험 360회 가운데 91%를 성공시켰다([애플 HALO](/blog/apple-halo-humanoid-sim-only/ko/)).

**있어도 내놓을 수 없다.** 금융·의료 기록은 개인정보라 그대로 공개하거나 넘기기 어렵다. 금융위원회는 2026년 11월 27일부터 개인사업자 금융공공데이터를 합성본으로 공공데이터포털에 개방했다. 다만 합성 결과가 적정한지 평가한 기준은 공개되지 않았다([금융위 합성본 개방](/blog/financial-public-data-synthetic-sole-proprietor/ko/)).

**정답 라벨이 너무 비싸다.** 의료 영상 한 장에 종양 경계를 그리려면 전문의의 시간이 든다. 규칙이나 시뮬레이션으로 그림을 만들면 정답이 그림과 함께 나온다. MIRA Vision과 FAU 연구진은 병리 규칙으로 그린 합성 폐암 조직 이미지 1만 5,000장만으로 종양 분할 모델을 학습했다. 실제 데이터셋 두 곳에서 Dice 점수는 0.68·0.73으로, 실제 이미지로 학습한 모델(0.77·0.83)보다 0.09~0.10 낮았다([MIRA NSCLC](/blog/mira-nsclc-synthetic-pathology-segmentation/ko/)).

![합성데이터를 설명하는 한 컷 그림. 적은 실제 데이터에서 배운 AI가 새 데이터를 합성해 더 많은 학습 데이터를 만드는 학습·생성·활용 세 단계.](/project/SyntheticData/ko/image/synthetic-data-explainer.png)
*한 컷으로 보는 합성데이터. 적은 실제 데이터에서 배워 더 많은 학습 데이터를 만든다. 페블러스 그림.*

## 실제 데이터·데이터 증강·합성데이터는 어떻게 다른가

합성데이터와 자주 헷갈리는 것이 데이터 증강이다. 증강은 가진 사진을 뒤집거나 자르거나 색을 바꿔 학습 예를 늘리는 일이다. 원본 한 장에서 출발하므로 원본에 없던 상황은 생기지 않는다. 합성데이터는 원본을 본뜬 기준에서 새 레코드를 만들기 때문에, 원본에 없던 조건(밤, 눈, 처음 보는 물체 배치)을 만들어 낼 수 있다. 그만큼 현실에서 벗어날 위험도 크다.

둘의 경계가 늘 또렷하지는 않다. 샤오미의 로봇 화면 편집 모델은 실제 로봇 카메라 장면에서 배경·조명·방해 물체만 바꾼 그림을 만들어 학습에 섞었다. 원본에서 출발한다는 점은 증강을 닮았고, 원본에 없던 장면을 만든다는 점은 합성을 닮았다([Xiaomi-Robotics-U1](/blog/xiaomi-robotics-u1-embodied-editing/ko/)).

|  | 실제 데이터 | 데이터 증강 | 합성데이터 |
| --- | --- | --- | --- |
| 어디서 오나 | 현장에서 수집 | 실제 데이터를 변형 | 생성 모델·시뮬레이터·규칙으로 새로 만듦 |
| 원본에 없던 상황 | 기다려야 온다 | 만들 수 없다 | 조건을 정해 만들 수 있다 |
| 정답 라벨 | 사람이 붙인다(비싸다) | 원본 라벨을 물려받는다 | 시뮬레이션·규칙이면 함께 나온다 |
| 개인정보 | 그대로 담긴다 | 그대로 담긴다 | 직접 담기지 않지만, 원본을 외워 드러낼 수 있다 |
| 주된 위험 | 드문 경우가 빠지고 치우친다 | 원본의 빈자리를 못 메운다 | 현실과 어긋나고, 그 어긋남이 쌓인다 |

실제 데이터, 데이터 증강, 합성데이터 비교

## 합성데이터를 만드는 네 갈래

만드는 방법은 데이터 형태와 무엇을 본뜨느냐에 따라 갈린다. 아래 네 갈래는 서로 섞어 쓰기도 한다. 각 갈래 끝의 글은 페블러스 블로그가 다룬 최근 사례다.

원본 분포를 배우는 생성 모델: 표 데이터고객·거래·진료 기록 같은 표에서 열과 열 사이의 관계를 배운 뒤 새 행을 뽑는다. 개인정보를 지키려고 차분 프라이버시를 걸기도 한다. 독일 CISPA 연구진은 사람이 읽고 고칠 수 있는 생성 규칙을 표에서 뽑아 합성데이터를 만들었다([합성데이터 명세](/blog/tabular-synthetic-data-specification/ko/)).

시뮬레이션과 렌더링: 로봇·자율주행·제조3D 장면과 물리 엔진으로 카메라 영상, 센서 값, 로봇 동작을 만든다. 조명·날씨·물체 배치를 마음대로 바꿀 수 있다. 엔비디아는 이 과정을 묶은 Cosmos Data Factory를 공개했고([Cosmos Data Factory](/blog/cosmos-data-factory-synthetic-data-cost/ko/)), 초소형 칩 이미지 분류기 연구에서는 렌더링 이미지로 먼저 학습하는 효과가 실제 사진이 모자랄 때만 나타났다([ESP32 합성 사전학습](/blog/synthetic-pretraining-esp32-microcontroller/ko/)).

생성 AI가 쓴 글과 그린 그림큰 언어 모델이 쓴 문장이나 이미지 생성 모델이 그린 그림을 다른 모델의 학습 데이터로 쓴다. 큰 모델의 답으로 작은 모델을 가르치는 ‘증류’도 여기에 든다([중국 AI 증류](/report/china-ai-distillation-us-model-outputs-2026-11/ko/)). FLUX.1-Fill로 만든 합성 이미지를 물체 검출 데이터셋 6곳에 더한 실험에서는 성능이 4곳에서 오르고 2곳에서 내렸다([FLUX.1-Fill 증강](/blog/flux-fill-synthetic-augmentation-object-detection/ko/)).

사람이 아는 규칙으로 그리기전문가가 아는 규칙을 프로그램으로 옮겨 데이터를 만든다. 1절의 합성 폐암 조직 이미지가 이 갈래다. 재료 과학에서는 결정 구조를 규칙대로 늘어놓거나 생성 모델로 만들어 물성 예측 모델을 미리 학습시킨다([합성 결정 구조 사전학습](/blog/mattergen-synthetic-crystal-pretraining/ko/)).

## 합성데이터의 한계와 검증

합성데이터는 만들기 쉬워진 만큼 잘못 만들기도 쉬워졌다. 자주 드러나는 문제는 셋이다.

**현실과 어긋난다.** 합성 이미지에서 잘 맞히는 모델이 실제 사진에서도 잘 맞힌다는 보장은 없다. 베를린 공과대학교 연구진은 합성 이미지 오류가 0.5%인데 실제 사진 오류는 99.25%인 모델도 만들 수 있음을 보였다([합성데이터 학습 전이 조건](/blog/synthetic-data-training-transfer-conditions/ko/)). 3절의 FLUX.1-Fill 실험에서는 FID·KID 같은 화질 지표가 검출 성능 변화를 따라가지 못했다. 그럴듯해 보이는 것과 학습에 쓸모 있는 것은 다르다.

**어긋남이 쌓인다.** AI가 만든 데이터로 다음 AI를 학습시키는 일을 되풀이하면 드문 내용부터 사라진다. 이를 모델 붕괴라 부른다([Shumailov 외, Nature 2024](https://www.nature.com/articles/s41586-024-07566-y)). 버몬트대 연구진은 이 과정을 문화진화론으로 설명했다([AI 모델 붕괴](/blog/model-collapse-rogers-paradox/ko/)).

**원본 속 사람이 드러난다.** 합성데이터에는 실제 사람의 행이 직접 들어 있지 않지만, 생성 모델이 원본의 드문 기록을 거의 그대로 외워 내놓으면 그 사람을 다시 찾아낼 수 있다. 스위스 EPFL·영국 UCL 연구진은 합성데이터가 기존 익명화 기법보다 프라이버시와 쓸모 사이에서 더 나은 균형을 주지 않으며, 공개했을 때 얼마나 드러날지 미리 가늠하기도 어렵다고 보고했다([Stadler 외, USENIX Security 2022](https://www.usenix.org/conference/usenixsecurity22/presentation/stadler)). 합성 의료 데이터의 재식별 위험은 [별도 리포트](/report/synthetic-medical-data-reidentification/ko/)에서 다뤘다.

그래서 합성데이터는 쓰기 전에 세 가지를 잰다. 원본을 얼마나 닮았는지(**충실도**), 그 데이터로 학습한 모델이 실제 데이터에서 얼마나 하는지(**유용성**), 원본 속 개인을 드러내지 않는지(**프라이버시**)다. 개인정보보호위원회 안내서는 합성데이터를 쓰기 전에 안전성(재식별 위험)과 유용성을 검증하도록 단계를 정했고([개인정보위, 2024](https://www.pipc.go.kr/np/cop/bbs/selectBoardArticle.do?bbsId=BS074&mCode=C020010000&nttId=10871)), 공개 도구 SDMetrics는 원본과 통계적으로 얼마나 닮았는지를 0~1 점수로 낸다([SDMetrics 문서](https://docs.sdv.dev/sdmetrics/data-metrics/quality/quality-report)). 셋은 서로 당긴다. 원본을 똑같이 닮게 할수록 충실도는 오르지만 프라이버시 위험도 커진다. 마지막 판정은 늘 실제 데이터에서 낸다.

> [!callout]
> 합성데이터의 값은 얼마나 많이 만들었느냐가 아니라, 실제 데이터에 빠진 조건을 채웠느냐와 그 효과를 실제 데이터에서 확인했느냐로 정해진다.

## 최근 합성데이터 소식, 2026년 11~12월

기본 설명은 그대로 두고 이 절만 새 소식으로 바꾼다. 아래 수치는 각 연구·회사가 저마다의 기준으로 잰 값이라 서로 견줄 수 없다. 자세한 내용은 [합성데이터 연재](/series/synthetic-data/ko/)의 각 글에 있다.

12월 10일[CISPA 합성데이터 명세](/blog/tabular-synthetic-data-specification/ko/)  
민감한 표 데이터에서 사람이 읽고 고칠 수 있는 생성 규칙을 뽑아 합성데이터를 만들었다. 7개 데이터셋에서 예측 성능은 기존 방법과 같거나 높았지만, 공격 실험은 자기 방법에만 돌렸다.

12월 9일[DatologyAI 시리즈 B](/blog/datologyai-series-b-synthetic-pretraining-data/ko/)  
학습 데이터를 골라 다시 쓰는 회사가 1억 달러를 유치했다. 학습 연산을 10~150배 줄였다는 수치는 외부에서 재현된 값이 아니다.

12월 8일[초소형 칩 합성 사전학습](/blog/synthetic-pretraining-esp32-microcontroller/ko/)  
실제 사진을 모두 쓰면 렌더링 이미지 사전학습의 이득이 검출되지 않았고, 실제 사진을 10%만 쓸 때 가장 작은 모델이 2.7%포인트 올랐다.

12월 6일[Physicl 시드 투자](/blog/physicl-seed-synthetic-robot-data/ko/)  
로봇 학습 장면을 만드는 회사가 1,000만 달러를 유치했다. 3D 환경 1만 개와 자산 10만 개로 장면을 만들지만, 실제 로봇 성능이 얼마나 올랐는지는 공개하지 않았다.

12월 5일[MIRA NSCLC](/blog/mira-nsclc-synthetic-pathology-segmentation/ko/)  
병리 규칙으로 그린 합성 폐암 조직 이미지만으로 종양 분할 모델을 학습했다. 실제 이미지로 학습한 모델보다 Dice 점수가 0.09~0.10 낮았다.

12월 1일[합성데이터 학습 전이 조건](/blog/synthetic-data-training-transfer-conditions/ko/)  
합성데이터로 학습한 분류 모델이 실제 데이터에서도 통하는 수학적 조건을 증명했다. 조건을 어기면 합성 이미지 오류 0.5%, 실제 사진 오류 99.25%인 모델도 나온다.

11월 29일[엔비디아 Cosmos Data Factory](/blog/cosmos-data-factory-synthetic-data-cost/ko/)  
피지컬 AI 학습 데이터셋을 만드는 도구 묶음을 Apache-2.0으로 공개했다. 자율주행 합성 클립이 도로 수집보다 약 45배 싸다는 수치는 엔비디아 자체 추산이다.

11월 27일[금융위 개인사업자 합성데이터 개방](/blog/financial-public-data-synthetic-sole-proprietor/ko/)  
개인사업자 기본·재무·금융정보를 합성데이터로 공공데이터포털에 개방했다. 합성 적정성을 평가한 기준은 공개되지 않았다.

## 페블러스는 합성데이터를 겨냥해서 만든다

어려운 문제를 정확히 겨냥한 소수의 데이터가 남은 차이를 만든다. 페블러스는 2021년 창업 때 이 생각을 첫 과제로 붙들었다. 합성데이터를 많이 만드는 것보다, 실제 데이터에서 무엇이 빠졌는지 먼저 찾고 그 빈자리만 채우는 쪽이다.

빈자리를 찾는 일은 [데이터클리닉(DataClinic)](/project/DataClinic/ko/)이 한다. 데이터를 고차원 공간에 펼쳐 밀도가 낮은 곳과 비어 있는 곳을 찾는다. 진단 방법과 빈자리를 채우는 합성 데이터 생성 방법은 각각 미국 특허(US 12,481,720, US 11,967,308)로 등록돼 있다([ISO 5259 로드맵](/project/ISO5259/iso5259-standardization-roadmap/ko/)). 합성데이터의 품질을 재고 기여도를 나누는 방법([특허 제10-2969403호](/blog/synthetic-data-quality-contribution/ko/)), 가상 환경에서 미리 검증하고 거래하는 방법([특허 제10-2969395호](/blog/synthetic-data-smart-contract/ko/))도 국내 특허로 등록했다.

진단하고, 채우고, 덜어 내고, 다시 진단하는 고리는 [데이터 그린하우스(Data Greenhouse)](/project/DataGreenhouse/data-greenhouse-strategy/ko/)로 묶고 있다. 아직 합성데이터를 만들어 팔지는 않는다. 페블러스의 말로 줄이면 이렇다. 데이터를 수렵하지 않는다. 데이터를 경작한다.

- [데이터클리닉 진단 리포트 예시 보기 (공개 리포트 225번, 군용 차량 합성데이터)](https://dataclinic.ai/report/225)
- [AI 학습 데이터 품질 시험 안내 읽기 (페블러스 AI 시험평가센터, KOLAS 공인시험기관)](/blog/pebblous-ai-test-center-kolas/ko/)
- [도입 상담 신청서 열기 (페블러스 문의 페이지)](https://www.pebblous.ai/kr/request)

<!-- stat-card -->
**직접 확인하기**

## 합성데이터 글 모음

새 소식은 [합성데이터 연재](/series/synthetic-data/ko/)에 날마다 올라온다. 시장과 사업을 다룬 긴 글은 아래에 모았다.

[합성데이터 가격 비교 2025: 글로벌 벤더 전략 분석](/project/SyntheticData/synthetic-data-pricing/ko/)MOSTLY AI, Gretel, Tonic 등 글로벌 합성데이터 벤더의 가격 전략을 비교했다. 플랫폼형, 종량제, 가치 기반 세 가지 과금 모델과 데이터 형태별 선택법.

[합성데이터 기업 흥망성쇠 분석: 글로벌 합성데이터 기업의 성공/실패 사례](/project/SyntheticData/synthetic-data-companies-rise-fall/ko/)Datagen의 폐업부터 NVIDIA의 Gretel 인수까지, 글로벌 합성데이터 기업 8곳의 흥망을 분석했다.

[피지컬 AI 데이터 인프라의 전략적 기회](/project/PhysicalAI/physical-ai-data-infra-strategy/ko/)합성데이터 시장 전망 속에서 페블러스의 통합 데이터 인프라가 만드는 전략적 기회와 수익 모델을 분석했다.

[디지털트윈 x 피지컬AI: 두 거대 시장의 교차점에서 찾는 기회](/project/PhysicalAI/digital-twin-physical-ai-market/ko/)디지털 트윈과 피지컬 AI 두 시장이 만나는 자리와 엔비디아·지멘스의 경쟁 구도, 데이터 품질 층의 역할.

[데이터 없이 AI를 개선하는 법](/report/self-distillation-synthetic-data/ko/)외부 데이터 없이 AI가 자기 출력만으로 성능을 고치는 자기 증류의 원리와, 코드 생성에서 통하고 수학 추론에서 실패한 사례를 분석했다.

[VLA란? 로봇이 보고, 이해하고, 움직이는 법](/project/PhysicalAI/physical-ai/ko/)로봇 AI 모델이 실로봇·사람 시연·시뮬레이션 데이터로 어떻게 배우는지 정리했다.

### 관련 글 전체

## FAQ

Q. 합성데이터란 무엇인가?현장에서 직접 모은 기록이 아니라, 실제 데이터의 통계적 특성이나 물리 법칙·규칙을 본떠 컴퓨터로 새로 만든 데이터다. ‘합성 데이터’로 띄어 쓰기도 한다. AI 학습 데이터가 모자라거나 개인정보 때문에 실제 데이터를 쓰기 어려울 때 주로 쓴다.

Q. 합성데이터와 데이터 증강은 어떻게 다른가?증강은 가진 데이터를 뒤집거나 자르거나 색을 바꿔 늘리는 일이라 원본에 없던 상황은 생기지 않는다. 합성데이터는 원본을 본뜬 기준에서 새 레코드를 만들기 때문에 원본에 없던 조건을 만들 수 있다. 그만큼 현실에서 벗어날 위험도 크다.

Q. 합성데이터는 개인정보 걱정이 없나?실제 사람의 행이 직접 들어 있지는 않지만, 생성 모델이 원본의 드문 기록을 외워 내놓으면 그 사람을 다시 찾아낼 수 있다. 그래서 합성데이터도 쓰기 전에 재식별 위험을 잰다.

Q. 합성데이터만으로 AI를 학습시킬 수 있나?경우에 따라 된다. 애플 HALO는 가상 집에서 만든 자료로만 학습한 휴머노이드가 실제 집 시험의 91%를 성공했다. 반대로 합성 이미지에서는 잘 맞히고 실제 사진에서는 거의 못 맞히는 모델도 만들 수 있다. 실제 데이터에서 확인하기 전에는 알 수 없다.

Q. 모델 붕괴란 무엇인가?AI가 만든 데이터로 다음 AI를 학습시키는 일을 되풀이할 때 드문 내용부터 사라지고 모델 출력이 좁아지는 현상이다. 합성데이터를 쓸 때 실제 데이터를 계속 섞고 결과를 재야 하는 이유다.

Q. 합성데이터 품질은 어떻게 재나?세 가지를 본다. 원본을 얼마나 닮았는지(충실도), 그 데이터로 학습한 모델이 실제 데이터에서 얼마나 하는지(유용성), 원본 속 개인을 드러내지 않는지(프라이버시)다. 셋은 서로 당기므로 함께 재고, 마지막 판정은 실제 데이터에서 낸다.

Q. 페블러스는 합성데이터에서 무엇을 하나?데이터클리닉으로 실제 데이터에서 빠진 조건을 먼저 찾고, 그 빈자리를 겨냥한 합성데이터를 만든 뒤 다시 진단한다. 이 고리를 데이터 그린하우스로 묶고 있다. 아직 합성데이터를 만들어 팔지는 않는다.

## 참고문헌 (References)

### 정책·정의

- 1.개인정보보호위원회 (2024-12). “개인정보보호위원회, 합성데이터(Synthetic data) 안내서 마련.” 별첨 「합성데이터 생성·활용 안내서」. [링크](https://www.pipc.go.kr/np/cop/bbs/selectBoardArticle.do?bbsId=BS074&mCode=C020010000&nttId=10871)
- 2.개인정보보호위원회 (2024-05-30). “개인정보위, 연구자·기업이 참고할 수 있는 ｢합성데이터 생성 참조모델｣ 공개.” [링크](https://www.pipc.go.kr/np/cop/bbs/selectBoardArticle.do?bbsId=BS074&mCode=C020010000&nttId=10193)
- 3.European Data Protection Supervisor. TechSonar: “Synthetic Data.” [링크](https://www.edps.europa.eu/press-publications/publications/techsonar/synthetic-data_en)
- 4.NIST CSRC Glossary. “synthetic data generation” (NIST SP 800-188). [링크](https://csrc.nist.gov/glossary/term/synthetic_data_generation)

### 연구·도구

- 5.Shumailov, I. et al. (2024). “AI models collapse when trained on recursively generated data.” _Nature_ 631, 755–759. doi:10.1038/s41586-024-07566-y. [링크](https://www.nature.com/articles/s41586-024-07566-y)
- 6.Stadler, T., Oprisanu, B., Troncoso, C. (2022). “Synthetic Data – Anonymisation Groundhog Day.” USENIX Security 2022, 1451–1468. [링크](https://www.usenix.org/conference/usenixsecurity22/presentation/stadler)
- 7.DataCebo. SDMetrics Quality Report 문서. [링크](https://docs.sdv.dev/sdmetrics/data-metrics/quality/quality-report)

### 페블러스

- 8.페블러스 블로그. “ISO 5259 AI 데이터 품질 인증 로드맵: KOLAS부터 글로벌까지.” [링크](/project/ISO5259/iso5259-standardization-roadmap/ko/)
- 9.페블러스 블로그. “Data Greenhouse: 자율형 데이터 운영체제.” [링크](/project/DataGreenhouse/data-greenhouse-strategy/ko/)
- 10.페블러스 블로그. [합성데이터 연재](/series/synthetic-data/ko/) (5절 소식의 원문 글 모음).
