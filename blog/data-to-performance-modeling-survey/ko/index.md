---
title: 데이터 품질과 AI 성능, 연구는 어디까지 예측하나
subtitle: 논문 259편 인용 지도 분석… 데이터를 고친 효과를 현장 지표와 예산까지 잇는 연구는 부재
date: 2026-12-23
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# 데이터 품질과 AI 성능, 연구는 어디까지 예측하나

_논문 259편 인용 지도 분석… 데이터를 고친 효과를 현장 지표와 예산까지 잇는 연구는 부재_

## Executive Summary

> [!callout]
> 페블러스가 데이터를 고치면 모델이 얼마나 좋아지는지를 다룬 논문 259편을 인용 관계로 엮어 지도를 그렸다. 연결망은 여섯 학파로 갈렸고, 학파들은 데이터 개입, 학습된 모델들의 분포, 과제 수준의 여러 지표, 비용 예산이라는 네 고리를 따로 덮고 있다. 같은 데이터에서 결과가 흔들리는 정도를 다룬 핵심 논문 6편과 스케일링·수집 학파 29편 사이에는 직접 인용이 한 건도 없고, 초록이 있는 215편 가운데 재현율이나 오탐률로 성과를 말한 논문도 없다. 데이터 개입에서 출발해 현장 지표와 예산까지 한 번에 잇는 연구는 이 259편 안에 없고, 지도 밖 최근 연구에서도 모델의 시드 분포나 여러 지표를 함께 목표로 두는 연구는 확인한 범위에서 찾지 못했다.

데이터를 고치면 모델이 얼마나 좋아지는지 미리 계산할 수 있을까. 이 물음을 다룬 논문 259편을 인용 관계로 엮어 지도를 그렸다. 연구는 고리 하나하나를 꽤 잘 풀었다. 데이터 혼합을 바꾸면 손실이 어떻게 변하는지 작은 실험으로 예측하고, 같은 데이터로 학습해도 모델이 여러 갈래로 갈린다는 사실을 측정하며, 성능 목표를 맞출 데이터 양을 비용 안에서 계획한다. 그러나 이 고리들은 서로를 거의 인용하지 않는다. 데이터 개입에서 출발해 학습된 모델들의 분포를 거쳐 현장 지표와 예산까지 한 번에 잇는 연구는 이 259편 안에 없다.

지도는 [PebbloScope Scholar의 Data-to-Performance Modeling 별자리](https://joohaeng-pbls.github.io/PebbloScope-Scholar/?t=data-to-performance)에서 직접 열어 볼 수 있다. 점 하나가 논문 하나이고, 점을 누르면 그 논문이 무엇을 인용했고 누구에게 인용됐는지 보인다.

## 1. 물음: 데이터 개입에서 현장 성능까지

데이터-성능 모델링(Data-to-Performance Modeling)은 학습 데이터를 바꿨을 때 모델의 행동과 과제 성능이 어떻게 바뀌는지를 다룬다. 데이터를 바꾸는 방법은 여러 가지다. 표본을 더하거나 빼고, 출처별 비중을 다시 매기고, 오류를 정제하고, 라벨을 고치고, 증강한다.

이 글은 그 물음을 가장 까다로운 형태로 세워 놓고 문헌을 견준다. 데이터 개입 하나가 정해지면, 그 데이터로 학습한 모델은 시드와 실행에 따라 여러 개가 나온다. 그 모델들이 현장 과제의 여러 지표를 함께 넘는지 봐야 한다. 결함 검사라면 결함을 충분히 잡는 재현율과 정상품을 결함으로 잘못 부르는 오탐률을 동시에 맞춰야 한다. 그리고 이 모든 것을 정해진 비용 안에서 해내야 한다.

정리하면 고리는 넷이다. 데이터 개입, 학습된 모델들의 분포, 과제 수준의 여러 지표, 비용 예산이다. 실제 데이터 결정은 이 네 고리를 한꺼번에 통과해야 한다. 평균 손실만 예측하는 도구는 세 가지 방식으로 틀린 처방을 낼 수 있다. 개입의 효과가 실행 간 흔들림보다 작을 수 있고, 한 클래스의 오류를 다른 클래스로 옮겨 놓을 수 있고, 다른 시드에서는 재현되지 않을 수 있다.

## 2. 지도를 만든 방법

출발점은 사람이 고른 대표 논문 58편이다. 데이터 스케일링 법칙, 데이터 혼합 법칙, 데이터 가치평가, 학습 분산, 데이터 품질 실증, 데이터 수집 최적화 같은 갈래에서 골랐다. 여기서 Semantic Scholar 인용망을 거슬러 올라가며 자주 인용되는 선행 연구를 모아 259편으로 넓혔다.

논문 사이의 연결은 세 가지 신호를 합쳐 셌다. 한 논문이 다른 논문을 직접 인용했는지, 두 논문이 같은 참고문헌을 공유하는지, 두 논문이 다른 논문에서 함께 인용되는지다. 이렇게 만든 연결망에 루뱅(Louvain) 군집화를 돌리자 여섯 무리가 나왔다. 무리가 얼마나 또렷이 갈리는지를 재는 모듈성은 0.425다. 무리 안 연결이 무리 밖 연결보다 확연히 촘촘하다는 뜻이다.

지도에는 직접 인용 982건이 있다. 그중 328건(33.4%)이 학파의 경계를 넘는다. 학파끼리 대화가 없지는 않다는 뜻이다. 문제는 그 대화가 어디를 지나가는가다. 이 점은 6절에서 다룬다.

지도 해설은 AI가 썼다. 해설에 달린 인용 165개는 모두 지도 속 논문과 하나하나 대조했고 어긋난 것은 없었다. Semantic Scholar 기록이 깨져 엉뚱한 논문이 섞인 경우가 하나 있어 손으로 뺐고, 그 사실을 지도의 논문 선별표에 적어 두었다.

## 3. 여섯 학파

| 학파 | 편수 | 중앙 연도 | 핵심 물음 |
| --- | --- | --- | --- |
| LLM 사전학습 데이터: 혼합·선별·데이터 제약 스케일링 | 69 | 2020 | 어떤 데이터를 어떤 비율로 넣어야 하나 |
| 대규모 필터링과 '같은 데이터, 다른 모델' | 49 | 2019 | 데이터를 고르면 모델이 정해지나 |
| 데이터 가치평가·귀속·라벨 오류 | 43 | 2018 | 어떤 학습 표본이 이 예측을 만들었나 |
| 증강 정책 탐색과 이미지넷 시대의 데이터 효과 | 39 | 2018 | 데이터를 어떻게 변형해야 하나 |
| 데이터 품질 공학과 데이터 중심 실무 | 30 | 2016 | 현장 파이프라인에서 데이터를 어떻게 관리하나 |
| 스케일링 법칙·학습곡선·예산 안의 데이터 수집 | 29 | 2018 | 데이터를 얼마나 더 모아야 하나 |

### 3.1 LLM 사전학습 데이터: 혼합·선별·데이터 제약 스케일링

가장 크고 가장 최근의 무리다. 데이터 구성을 예측하고 최적화할 수 있는 변수로 바꿔 놓았다.

출발은 연산 최적 학습이다. Hoffmann 외(2022)는 70M에서 16B 매개변수까지 언어 모델 400여 개를 학습해, 정해진 연산 예산에서는 모델 크기와 학습 토큰 수를 같은 비율로 늘려야 한다고 보였다. 이로써 토큰이 예산을 써서 사는 자원이 됐다. Muennighoff 외(2023)는 새 데이터가 모자랄 때 같은 데이터를 네 번 정도까지 반복해 학습해도 새 데이터를 쓴 것과 손실 차이가 거의 없음을 보였고, 그 뒤로 반복의 가치가 줄어드는 모양을 데이터 제약 스케일링 법칙으로 적었다.

혼합 비율을 정하는 도구가 그 뒤를 잇는다. DoReMi(Xie 외, 2023)는 280M 매개변수의 작은 대리 모델로 도메인 가중을 정하고 그 가중으로 8B 모델을 학습한다. The Pile에서 기본 가중보다 소수 예시 과제 평균 정확도를 6.5%p 올렸고, 기준 정확도에 2.6배 적은 단계로 닿았다. DSIR(Xie 외, 2023)은 목표 분포를 향해 중요도 재표집으로 데이터를 고른다. 해시한 n-그램 특징 위에서 잰 KL 감소량이 하류 과제 평균 정확도와 0.82의 상관을 보였다.

데이터 혼합 법칙(Ye 외, 2024)과 RegMix(Liu 외, 2024)는 작은 실험 여러 개로 회귀를 적합해 큰 모델의 성능을 미리 맞힌다. 혼합 법칙은 RedPajama 100B 토큰으로 학습한 1B 모델에서, 최적화한 혼합이 기본 혼합을 48% 더 오래 학습한 것과 비슷한 성능을 냈다고 보고했다. RegMix는 1M 매개변수 모델 512개를 서로 다른 혼합으로 1B 토큰씩 학습해 회귀를 세웠다.

DsDm(Engstrom 외, 2024)은 방향을 바꿨다. 사람이 '고품질'이라고 여기는 출처와 닮은 데이터를 고르는 방식이 무작위 선택보다 못할 수 있음을 보이고, 대신 데이터모델로 목표 과제 손실을 추정해 그 값을 최소화하는 데이터를 고른다. 예시 단위의 우선순위 매기기와 가지치기(RHO-LOSS, 데이터 다이어트의 EL2N·GraNd 점수, 코어셋)도 이 무리에 있다.

이 무리의 상당 부분은 방법이 아니라 공용 기반이다. 혼합 논문들이 성적을 보고하는 벤치마크(TriviaQA, PIQA, WinoGrande, BIG-bench)와 학습에 쓰는 말뭉치(The Pile, RefinedWeb)가 함께 묶였다. 한계도 같이 보인다. 이 무리의 예측 대상은 대부분 검증 손실이나 벤치마크 평균이고, 같은 설정을 여러 시드로 돌렸을 때 결과가 얼마나 흔들리는지는 따로 다루지 않는다.

### 3.2 대규모 필터링과 '같은 데이터, 다른 모델'

두 갈래가 같은 강건성 벤치마크를 공유해 한 무리가 됐다.

첫 갈래는 학습 방법을 고정하고 데이터만 바꿔 큐레이션을 잰다. DataComp(Gadre 외, 2023)는 Common Crawl에서 모은 이미지-텍스트 쌍 128억 개 후보 풀을 내놓고, 학습 코드는 고정한 채 참가자가 데이터만 고르게 했다. 데이터만 잘 골라 만든 DataComp-1B로 학습한 CLIP ViT-L/14는 이미지넷 제로샷 정확도 79.2%를 기록해, 같은 구조의 OpenAI CLIP보다 3.7%p 높았다. 의미 기반 중복 제거 SemDeDup(Abbas 외, 2023), 데이터 필터링의 스케일링 법칙(Goyal 외, 2024), CLIP의 강건성이 학습 분포의 다양성에서 나온다는 분석(Fang 외, 2022)이 뒤따랐다. Goyal 외의 결론은 부제에 그대로 담겼다. 큐레이션은 연산 예산과 무관할 수 없다. 좋은 데이터도 여러 번 반복하면 효용이 떨어지기 때문이다.

둘째 갈래는 데이터를 고정해도 모델이 고정되지 않는다는 발견이다. D'Amour 외(2020)는 시험 성능이 같은 모델 여러 개가 배포 환경에서는 크게 다르게 행동한다는 '미결정(underspecification)' 현상을 컴퓨터 비전, 의료 영상, 자연어 처리 등 여러 분야에서 확인했다. Marx 외(2019)는 정확도가 거의 같은 모델들이 같은 입력에 서로 다른 예측을 내는 정도를 '예측 다중성'으로 쟀다. Jordan(2023)은 시험셋 정확도의 실행 간 흔들림을 다시 따졌다. 이 무리에는 약한 부분집합을 찾아 이름 붙이는 Domino(Eyuboglu 외, 2022)와 데이터와 모델을 함께 개발하는 Data-Juicer Sandbox(Chen 외, 2024)도 들어 있다.

### 3.3 데이터 가치평가·귀속·라벨 오류

지도 안에서 표본 하나 단위로 반사실을 예측하는 도구는 이 무리에만 있다. 이 학습 표본을 빼고 다시 학습했다면 예측이 어떻게 달라졌을까를 묻는다.

계보는 회귀 진단에서 시작한다. Cook(1980) 계열의 영향력 진단은 관측치 하나가 적합 결과를 얼마나 흔드는지 쟀다. Koh와 Liang(2017)은 이를 심층망의 영향 함수로 옮겼다. 데이터 섀플리(Ghorbani와 Zou, 2019)는 협력 게임 이론의 섀플리 값으로 표본마다 몫을 나눴다. 데이터모델(Ilyas 외, 2022)은 어떤 학습 부분집합을 썼는지를 입력으로 받아 특정 시험 예시에 대한 모델 출력을 예측하는 함수를 직접 적합했다. 단순한 선형 함수로도 예측이 잘 맞았고, 이를 위해 학습한 모델 약 400만 개의 예측을 공개했다. TRAK(Park 외, 2023)은 학습한 모델 몇 개만으로 비슷한 귀속 성능을 내며, 데이터모델보다 100~1000배 빠르다.

라벨 품질 갈래도 이 무리에 있다. 신뢰 학습(Northcutt 외, 2019)은 라벨 오류를 추정하고, Northcutt 외(2021)는 널리 쓰는 시험셋 10개에 평균 3.3% 이상의 라벨 오류가 있고, 이미지넷 검증셋은 6% 이상이라고 추정했다. 라벨을 바로잡은 이미지넷에서 원래 잘못 라벨링된 시험 예시의 비중이 6%만 늘어도 ResNet-18이 ResNet-50을 앞선다. CleanML(Li 외, 2021)은 데이터 정제가 분류 성능에 주는 효과를 여러 모델과 데이터셋에서 가설 검정과 오발견율 통제로 쟀다. 한계를 보여 주는 연구도 있다. Basu 외(2020)는 영향 함수 추정이 얕은 망에서는 꽤 맞지만 깊은 망에서는 자주 틀린다고 보고했다.

### 3.4 증강 정책 탐색과 이미지넷 시대의 데이터 효과

데이터를 어떻게 변형할지를 검증 정확도에 맞춰 찾는 무리다. AutoAugment(Cubuk 외, 2018)는 강화학습으로 증강 정책을 탐색했고, Population Based Augmentation(Ho 외, 2019)과 RandAugment(Cubuk 외, 2019)는 탐색 비용을 크게 줄였다. RandAugment는 탐색 공간을 두 손잡이로 줄여 격자로 훑는다. 탐색 기계 장치를 신경망 구조 탐색에서 빌려 왔기 때문에 구조 탐색 논문들이 이 무리에 함께 들어왔다.

데이터의 양, 출처, 상태가 정확도를 얼마나 움직이는지 잰 연구도 여기 있다. 대규모 데이터의 효과(Sun 외, 2017), 흐림과 잡음 같은 이미지 품질 왜곡의 효과(Dodge와 Karam, 2016), 이미지넷 시험셋을 같은 절차로 다시 만들었을 때의 정확도 하락(Recht 외, 2019)이다. 새로 만든 시험셋에서 정확도가 CIFAR-10은 3~15%, 이미지넷은 11~14% 떨어졌다. 벤치마크 분산을 따지는 Bouthillier 외(2021)도 이 무리로 묶였다.

### 3.5 데이터 품질 공학과 데이터 중심 실무

가장 작고 가장 느슨한 무리다. 무리 안 연결 가중이 201.5로 지도에서 가장 낮다. 데이터베이스, 시스템, 인간-컴퓨터 상호작용 연구가 섞여 있다.

데이터 정제 개관과 ActiveClean, 자동 데이터 품질 검증, 데이터 버전 관리, 기계학습의 숨은 기술 부채, 통계적 보장이 붙은 기계학습 지속 통합(ease.ml/ci), 데이터 품질 중심의 MLOps 관점(Renggli 외, 2021)이 여기 있다. 표 데이터에서 품질 차원 6개를 일부러 오염시켜 알고리즘 19개의 성능 변화를 잰 실증(Mohammed 외, 2022), AI 실무자 53명을 면담해 데이터 문제가 하류로 번져 가는 '데이터 연쇄'를 기록한 연구(Sambasivan 외, 2021, 면담자의 92%가 한 번 이상 겪음), 데이터 중심 AI 총설(Zha 외, 2025)도 있다.

이 무리는 지도에서 가장 분명한 클래스 단위 증거를 갖고 있다. Balestriero 외(2022)는 평균 정확도에 맞춰 조정한 증강과 가중치 감쇠가 일부 클래스의 정확도를 크게 깎는다는 것을 보였다. 이미지넷에서 ResNet-50을 학습할 때 무작위 자르기 증강만 넣어도 '왕거미(barn spider)' 클래스의 시험 정확도가 68%에서 46%로 떨어졌다.

### 3.6 스케일링 법칙·학습곡선·예산 안의 데이터 수집

통계역학의 학습곡선(Seung 외, 1992; Amari, 1992)과 임상의 표본 수 계획(Figueroa 외, 2012)을 현대의 스케일링 법칙(Hestness 외, 2017; Rosenfeld 외, 2019; Kaplan 외, 2020)으로 잇는 무리다. Hestness 외는 기계 번역, 언어 모델, 이미지 분류, 음성 인식에서 일반화 오차가 학습 데이터 크기의 거듭제곱 법칙을 따른다고 보였다. Viering과 Loog(2021)의 총설은 학습곡선이 늘 매끄럽지는 않다는 점을 정리했다. Sorscher 외(2022)는 좋은 가지치기 지표가 있으면 거듭제곱 법칙보다 빠른 개선이 가능하다고 보여, 데이터 품질을 곡선 안으로 끌어들였다.

이 무리의 실용 쪽 끝이 지도에서 예산 기반 결정 모델에 가장 가깝다. Mahmood 외(2022)의 「얼마나 더 필요한가」는 목표 성능에 필요한 데이터 양을 추정하면서, 거듭제곱 법칙 같은 회귀를 그대로 외삽하면 대부분 낙관적으로 기울어 필요량을 적게 잡는다는 점을 짚었다. 같은 저자들의 Learn-Optimize-Collect(LOC, Mahmood 외, 2022)는 여러 라운드에 걸쳐 데이터를 모을 때, 성능 목표를 못 맞추면 벌점을 무는 조건에서 기대 수집 비용을 최소화한다. 한 라운드로 모으는 설정에서 기준 방법보다 데이터를 덜 모을 위험을 40~90% 줄였다.

## 4. 40년의 흐름

지도의 논문을 연대별로 나누면 다섯 시기가 보인다. 시기마다 주로 던진 물음이 다르다.

| 시기 | 주된 물음 | 대표 연구 |
| --- | --- | --- |
| 1980~2012 | 데이터가 늘면 오차가 어떻게 줄고, 어떤 관측치가 적합을 좌우하나 | Cook 1980, Seung 1992, Amari 1992, Cohn 1996, Figueroa 2012 |
| 2011~2018 | 딥러닝은 데이터가 많아지고 변형될수록 계속 좋아지나 | Torralba 2011, Dodge 2016, Sun 2017, Hestness 2017, AutoAugment |
| 2017~2021 | 어떤 표본과 라벨이 모델 행동을 만들고, 정제는 값어치가 있나 | Koh 2017, Data Shapley, 신뢰 학습, CleanML, 데이터 연쇄 |
| 2019~2023 | 데이터를 고정하면 모델도 고정되나, 실행 한 번은 측정인가 | 예측 다중성, Dodge 2020, 미결정, Bouthillier 2021, Jordan 2023 |
| 2020~2024 | 큰 모델을 학습하기 전에 어떤 데이터가 최선인지 예측할 수 있나 | Kaplan 2020, Hoffmann 2022, Sorscher 2022, DataComp, 혼합 법칙, RegMix, DsDm, LOC |

흐름은 데이터의 양에서 시작해 표본 하나하나의 몫으로, 다시 학습 결과의 흔들림으로, 마지막에는 대규모 학습 전의 예측으로 옮겨 왔다. 시기마다 새 물음이 생겼지만 앞 시기의 물음이 풀려서 넘어간 것은 아니다.

## 5. 고리마다 이미 되는 것

네 고리를 하나씩 놓고 보면 학파들이 각 고리를 따로 덮고 있다.

**개입에서 기대 성능으로.** 데이터 구성은 예측된다. 작은 대리 실험으로 적합한 혼합 법칙과 회귀가 큰 모델의 손실이나 벤치마크 평균을 맞힌다. DsDm은 선택을 목표 과제에 대한 직접 최적화로 바꿨다. 예측 하나 단위로는 데이터모델과 TRAK이 학습 부분집합을 넣고 뺄 때 출력이 어떻게 바뀌는지 예측한다.

**고정된 데이터에서 모델의 분포로.** 시드만 바꿔도 BERT 미세조정 결과가 크게 달라지고, 가중치 초기화와 데이터 순서가 비슷한 몫을 한다(Dodge 외, 2020). 같은 모델로 시드만 바꿔 골랐는데 RTE와 CoLA에서 기존 보고보다 7%p 높은 결과가 나왔다. 데이터 표집, 초기화, 하이퍼파라미터에서 오는 변동은 벤치마크의 결론을 뒤집을 수 있다(Bouthillier 외, 2021). 실행 한 번씩만 비교하면 없는 개선을 있다고 보는 경우가 약 10%, 있는 개선을 놓치는 경우가 약 75%였다. 미결정 연구는 그 흔들림이 시험 분포 밖에서 가장 크게 드러난다고 보였다. Jordan(2023)은 그림을 더 날카롭게 했다. CIFAR-10과 이미지넷의 표준 학습에서 시험셋 정확도의 실행 간 흔들림은 대부분 유한한 시험셋에서 오는 표집 잡음이고, 시험 분포 자체에서의 성능 차이는 작다. 다만 학습이 불안정한 경우와 시험 분포가 옮겨 간 경우는 예외로 남겼다. 이 결과는 걱정을 덜어 주지만 없애지는 못한다. 현장의 지표도 결국 유한한 표본으로 재기 때문이다.

**양에서 비용으로.** 학습곡선은 데이터 양과 오차의 관계를 계획에 쓸 만큼 규칙적으로 만들었다. 다만 단순 외삽은 필요량을 잘못 잡는다(Mahmood 외, 2022). LOC는 곡선을 비용과 벌점이 명시된 수집 정책으로 바꿨다. 연산을 고려한 필터링 법칙은 큐레이션 자체를 예산에 따라 달라지는 일로 만들었다.

**평균 너머.** 클래스와 부분집합 단위의 효과는 기록돼 있다. 증강은 특정 클래스의 정확도를 크게 깎을 수 있고(Balestriero 외, 2022), 부분집합 발견은 평균 정확도에 가려진 체계적 오류를 찾으며(Eyuboglu 외, 2022, 시험 설정 1,235개 중 36%에서 약한 부분집합을 정확히 찾음), 라벨을 고치면 모델 순위가 바뀐다(Northcutt 외, 2021). 사전학습 필터는 벤치마크 점수와 유해 생성 사이에서 무언가를 맞바꾼다(Longpre 외, 2023). 데이터 선택이 여러 지표에 주는 결과는 이렇게 측정돼 있다. 이 지도 안에서 그것을 예측하는 연구는 없다.

## 6. 끊긴 자리

끊긴 자리는 인용 연결망에서 바로 보인다.

같은 데이터에서 결과가 흔들리는 정도를 다룬 핵심 논문 6편이 있다. Dietterich(1998), Marx 외(2019), D'Amour 외(2020), Dodge 외(2020), Bouthillier 외(2021), Jordan(2023)이다. 이 6편과 스케일링·수집 학파 29편 사이에는 직접 인용이 한 건도 없다. 혼합·선별 방법 10편(데이터 제약 스케일링, DoReMi, DSIR, 데이터 혼합 법칙, RegMix, DsDm, RHO-LOSS, 데이터 다이어트, 온라인 데이터 혼합, Skill-it)과도 직접 인용이 없다. 귀속 연구와 닿는 곳은 데이터모델과 TRAK으로 가는 인용 세 건뿐이다.

예산 안의 수집을 다룬 두 논문(둘 다 Mahmood 외, 2022)은 혼합·선별 방법과도, 흔들림 연구와도 직접 인용으로 이어지지 않는다. 데이터 품질과 정제를 다룬 연구 11편(CleanML, 신뢰 학습, 시험셋 라벨 오류, DataPerf, 데이터 품질 차원 실증, 데이터 연쇄, 정제 개관, ActiveClean, ease.ml/ci, 품질 중심 MLOps, 데이터 획득)은 혼합·선별 방법, 흔들림 연구, 스케일링 학파 어디와도 직접 인용이 없다.

학파 사이의 연결 가중으로 재도 그림은 같다. 연결 가중은 직접 인용, 공동 참고문헌, 공동 인용을 합친 값이다. 학파 쌍 15개 가운데 가장 약한 연결은 데이터 품질 공학과 스케일링 학파 사이로 36.5다. 가장 강한 쌍인 필터링·미결정 학파와 증강 학파 사이는 721이다. LLM 데이터 학파는 증강 학파, 데이터 품질 학파와 각각 59, 58로만 이어진다.

지표 쪽 공백도 있다. 초록이 있는 215편 가운데 재현율, 오탐률, 민감도, 특이도로 성과를 말한 논문은 한 편도 없다. 예산을 언급한 초록 11편은 모두 연산 예산이나 라벨링 예산을 손실이나 정확도에 대어 쓴다.

결과적으로 지도에는 부분 모델 셋이 있다. 개입 모델은 평균을 예측하고, 흔들림 연구는 데이터를 고정하고, 예산 계획은 데이터 양만 바꿔 점수 하나에 맞춘다.

## 7. 반대 근거: 정말 끊겼나

이 결론에 맞서는 근거도 지도 안에 있다. 넷을 꼽는다.

첫째, 부분적인 결합은 이미 있다. 데이터모델은 여러 번 재학습한 결과에 적합하므로 실행 간 무작위성을 평균 내어 흡수한다. DsDm은 목표 과제에 맞춰 선택을 최적화한다. 데이터 필터링 스케일링 법칙은 큐레이션을 연산 예산에 묶는다. CleanML은 정제 효과를 학습 무작위성에 대어 가설 검정한다.

둘째, 흔들림이 생각보다 덜 중요할 수 있다. Jordan(2023)에 따르면 분포 수준의 성능에서 실행 간 차이는 작다.

셋째, 고리 하나하나가 이미 불확실하다. 거듭제곱 외삽은 필요량을 잘못 잡고, 깊은 망의 영향 함수 추정은 불안정하다. 고리를 이으면 오차가 곱해질 수 있다.

넷째, 여러 지표는 예측되지 않을 뿐 측정은 되고 있다. 필터 선택이 벤치마크 점수와 유해성을 맞바꾸는 모습이 보고됐고, 정제 연구는 형식적 검정으로 학습 무작위성을 통제한다.

이 근거들은 끊긴 자리의 크기를 줄인다. 그래도 분포 수준의 여러 지표 예측을 비용을 고려한 결정까지 가져간 연구는 이 지도 안에 없다.

## 8. 여섯 논쟁

| 논쟁 | 한쪽 | 다른 쪽 | 상태 |
| --- | --- | --- | --- |
| 데이터의 양인가 구성인가 | 성능은 데이터 양과 연산의 매끄러운 함수다 | 가지치기·필터링·혼합 비율이 곡선 자체를 바꾼다 | 구성을 반영한 법칙으로 수렴 중 |
| 휴리스틱 필터인가 모델 기반 선택인가 | 사람이 정한 품질 기준으로 거른다 | 목표 모델에 미치는 효과로 고른다 | 열려 있음 |
| 실행 한 번은 측정인가 | 학습한 모델의 정확도가 곧 효과다 | 모델은 분포이므로 여러 시드가 필요하다 | 부분적으로 화해 |
| 섀플리인가 영향 함수인가 데이터모델인가 | 공리를 갖춘 공정한 몫 | 재학습 결과를 더 잘 맞히는 반사실 예측 | 열려 있음 |
| 평균인가 클래스·부분집합인가 | 평균 손실과 평균 정확도로 진보를 잰다 | 평균이 클래스별 반대 방향 효과를 가린다 | 열려 있고 다리가 적음 |
| 예산과 무관한가 예산에 따르는가 | 가장 좋은 데이터를 먼저 고른다 | 연산·수집 예산에 따라 좋은 데이터가 달라진다 | 예산 의존으로 수렴, 여러 지표 예산은 비어 있음 |

다섯째 논쟁이 가장 덜 이어져 있다. 평균이 숨기는 효과의 증거는 필터링·미결정, 가치평가, 데이터 품질 학파에 흩어져 있고, 예측하는 법칙은 LLM 데이터 학파와 스케일링 학파에 있다.

## 9. 지도 가장자리와 지도 밖, 2024년 이후

이 지도는 대표 논문에서 출발해 인용을 거슬러 올라간 연결망이라 대표 논문보다 새로운 연구를 보지 못하고, 가장 새로운 대표 논문도 연결이 적다. 2024년에 나온 Data-Juicer Sandbox와 DataEnvGym은 지도 안에 있지만 직접 인용이 두 건씩뿐이고, 둘 다 자기 학파 안의 선행 연구만 가리킨다. 그래서 이 두 편을 끊긴 자리에 견주어 다시 보고, 지도 밖의 최근 연구도 따로 찾아봤다.

지도 밖에서는 LOC의 확장판이 2025년 JMLR에 실렸다. 한 라운드 문제에서는 비용과 벌점으로 최적화하는 것이 데이터 부족 확률의 허용치를 정하고 그에 맞는 분위수까지 모으는 것과 같다는 점을 정리로 보였고, 모으기 비싼 롱테일 클래스처럼 비용이 다른 여러 데이터 출처로 넓혔다. 확률 제약 아래 최저 비용으로 데이터 계획을 고른다는 점에서 끊긴 자리에 가장 가깝다. 다만 불확실성의 원천은 학습곡선 외삽 오차이고, 개입은 출처별 데이터 양이며, 목표는 점수 하나다.

지도 가장자리의 Data-Juicer Sandbox(Chen 외, 2024)는 데이터 품질 통계로 데이터 풀을 나누고 작은 비용 통제 실험으로 각 풀이 모델 지표에 주는 효과를 잰 뒤 처방을 다듬는 고리를 실제 규모로 돌렸다. 과제마다 선호하는 데이터 성질이 다르다는 결과를 냈고, 1B 모델에서 고른 처방이 26B까지 이점을 유지했다. DataEnvGym(Khan 외, 2024)은 교사 에이전트가 학생 모델의 약점을 보고 데이터를 계획해 생성하고, 학생을 다시 학습시켜 평가한 결과를 다음 라운드로 받는 환경을 만들었다. 수학, 코드, 시각 질의응답, 도구 사용 과제에서 학생 모델이 좋아졌고, 학생의 상태를 보는 교사가 보지 않는 교사보다 나았다. 지도 밖의 다충실도 베이지안 최적화(Yen 외, 2025)는 학습 비용 대비 기대 개선이 큰 실험을 골라 혼합 비율, 모델 크기, 학습 단계를 함께 정한다. 사전학습 472회로 만든 모사기에서 평가했는데, 같은 혼합을 여러 시드로 다시 학습했을 때의 분포를 따로 모형화하지는 않는다.

이 연구들은 개입, 재학습, 평가, 예산을 하나의 고리로 묶는 쪽으로 움직이고 있다. 확인한 범위에서는 모델의 시드 분포를 선택 기준에 넣거나, 재현율과 오탐률 같은 여러 지표를 동시에 목표로 두는 연구는 찾지 못했다. 이 범위는 공개 문헌의 일부이고, 확인하지 못한 최근 연구가 있을 수 있다.

## 10. 이 지도를 쓸 때 알아 둘 것

지도는 사람이 고른 대표 논문에서 자랐다. 대표 논문을 무엇으로 고르느냐가 지도의 경계를 정한다. 분야 전체를 빠짐없이 담은 지도가 아니라 편집된 지도다.

인용이 많은 연구와 오래된 연구 쪽으로 기운다. 인용을 거슬러 올라가며 넓혔기 때문이다. 2024년 이후 연구는 거의 보이지 않는다.

이 글에서 '없다'는 말은 모두 이 259편 안에서 없다는 뜻이다. 분야 전체에 없다는 뜻이 아니다. 끊긴 자리를 확정하려면 2024~2026년 연구를 겨냥해 앞쪽으로 더 찾아야 한다.

인용망 자료에는 오류가 섞인다. 이번에도 깨진 기록 하나를 손으로 뺐고 저자와 서지 몇 건을 고쳤다.

**편집자의 노트.** 이 지도는 페블러스가 데이터 품질과 AI 성능의 관계를 수학적 모델로 다루면서, 비슷한 연구가 어디까지 와 있는지 찾으려고 만들었다. 지도가 보여 준 것은 하나의 답이 아니라 서로 떨어져 있는 여러 답이다.

## 참고문헌

- Abbas, A. 외 (2023). SemDeDup: Data-efficient learning at web-scale through semantic deduplication. arXiv:2303.09540.
- Balestriero, R., Bottou, L., LeCun, Y. (2022). The Effects of Regularization and Data Augmentation are Class Dependent. arXiv:2204.03632.
- Basu, S., Pope, P., Feizi, S. (2020). Influence Functions in Deep Learning Are Fragile. arXiv:2006.14651.
- Bouthillier, X. 외 (2021). Accounting for Variance in Machine Learning Benchmarks. arXiv:2103.03098.
- Chen, D. 외 (2024). Data-Juicer Sandbox: A Feedback-Driven Suite for Multimodal Data-Model Co-development. arXiv:2407.11784.
- Cubuk, E. D. 외 (2018). AutoAugment: Learning Augmentation Policies from Data. arXiv:1805.09501.
- Cubuk, E. D. 외 (2019). RandAugment: Practical automated data augmentation with a reduced search space. arXiv:1909.13719.
- D'Amour, A. 외 (2020). Underspecification Presents Challenges for Credibility in Modern Machine Learning. arXiv:2011.03395.
- Dodge, J. 외 (2020). Fine-Tuning Pretrained Language Models: Weight Initializations, Data Orders, and Early Stopping. arXiv:2002.06305.
- Dodge, S., Karam, L. (2016). Understanding How Image Quality Affects Deep Neural Networks. arXiv:1604.04004.
- Engstrom, L., Feldmann, A., Madry, A. (2024). DsDm: Model-Aware Dataset Selection with Datamodels. arXiv:2401.12926.
- Eyuboglu, S. 외 (2022). Domino: Discovering Systematic Errors with Cross-Modal Embeddings. arXiv:2203.14960.
- Fang, A. 외 (2022). Data Determines Distributional Robustness in Contrastive Language Image Pre-training (CLIP). arXiv:2205.01397.
- Gadre, S. Y. 외 (2023). DataComp: In search of the next generation of multimodal datasets. arXiv:2304.14108.
- Ghorbani, A., Zou, J. (2019). Data Shapley: Equitable Valuation of Data for Machine Learning. arXiv:1904.02868.
- Goyal, S. 외 (2024). Scaling Laws for Data Filtering: Data Curation cannot be Compute Agnostic. arXiv:2404.07177.
- Hestness, J. 외 (2017). Deep Learning Scaling is Predictable, Empirically. arXiv:1712.00409.
- Ho, D. 외 (2019). Population Based Augmentation. arXiv:1905.05393.
- Hoffmann, J. 외 (2022). Training Compute-Optimal Large Language Models. arXiv:2203.15556.
- Ilyas, A. 외 (2022). Datamodels: Predicting Predictions from Training Data. arXiv:2202.00622.
- Jordan, K. (2023). On the Variance of Neural Network Training with respect to Test Sets and Distributions. arXiv:2304.01910.
- Kaplan, J. 외 (2020). Scaling Laws for Neural Language Models. arXiv:2001.08361.
- Khan, Z. 외 (2024). DataEnvGym: Data Generation Agents in Teacher Environments with Student Feedback. arXiv:2410.06215.
- Koh, P. W., Liang, P. (2017). Understanding Black-box Predictions via Influence Functions. arXiv:1703.04730.
- Li, P. 외 (2021). CleanML: A Study for Evaluating the Impact of Data Cleaning on ML Classification Tasks. arXiv:1904.09483.
- Liu, Q. 외 (2024). RegMix: Data Mixture as Regression for Language Model Pre-training. arXiv:2407.01492.
- Longpre, S. 외 (2023). A Pretrainer's Guide to Training Data. arXiv:2305.13169.
- Mahmood, R. 외 (2022). How Much More Data Do I Need? Estimating Requirements for Downstream Tasks. arXiv:2207.01725.
- Mahmood, R. 외 (2022). Optimizing Data Collection for Machine Learning. NeurIPS 2022; 확장판 JMLR 26 (2025). arXiv:2210.01234.
- Marx, C., Calmon, F., Ustun, B. (2019). Predictive Multiplicity in Classification. arXiv:1909.06677.
- Mohammed, S. 외 (2022). The Effects of Data Quality on Machine Learning Performance on Tabular Data. Information Systems 132 (2025). arXiv:2207.14529.
- Muennighoff, N. 외 (2023). Scaling Data-Constrained Language Models. arXiv:2305.16264.
- Northcutt, C., Athalye, A., Mueller, J. (2021). Pervasive Label Errors in Test Sets Destabilize Machine Learning Benchmarks. arXiv:2103.14749.
- Park, S. M. 외 (2023). TRAK: Attributing Model Behavior at Scale. arXiv:2303.14186.
- Recht, B. 외 (2019). Do ImageNet Classifiers Generalize to ImageNet? arXiv:1902.10811.
- Renggli, C. 외 (2019). Continuous Integration of Machine Learning Models with ease.ml/ci. arXiv:1903.00278.
- Renggli, C. 외 (2021). A Data Quality-Driven View of MLOps. arXiv:2102.07750.
- Rosenfeld, J. S. 외 (2019). A Constructive Prediction of the Generalization Error Across Scales. arXiv:1909.12673.
- Sambasivan, N. 외 (2021). "Everyone wants to do the model work, not the data work": Data Cascades in High-Stakes AI. CHI 2021. doi:10.1145/3411764.3445518.
- Sorscher, B. 외 (2022). Beyond neural scaling laws: beating power law scaling via data pruning. arXiv:2206.14486.
- Viering, T., Loog, M. (2021). The Shape of Learning Curves: a Review. IEEE TPAMI 45(6) (2023). arXiv:2103.10948.
- Xie, S. M. 외 (2023). DoReMi: Optimizing Data Mixtures Speeds Up Language Model Pretraining. arXiv:2305.10429.
- Xie, S. M. 외 (2023). Data Selection for Language Models via Importance Resampling. arXiv:2302.03169.
- Ye, J. 외 (2024). Data Mixing Laws: Optimizing Data Mixtures by Predicting Language Modeling Performance. arXiv:2403.16952.
- Yen, T. 외 (2025). Data Mixture Optimization: A Multi-fidelity Multi-scale Bayesian Framework. arXiv:2503.21023.
- Zha, D. 외 (2025). Data-centric Artificial Intelligence: A Survey. ACM Computing Surveys 57(5). arXiv:2303.10158.
