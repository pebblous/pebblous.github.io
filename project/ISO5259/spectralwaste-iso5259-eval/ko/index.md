---
title: 재활용 데이터셋을 ISO 5259로 진단하면
subtitle: 기존 진단 관측과 ISO/IEC 5259-2 측정의 구분
date: 2026년 4월 4일
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# 재활용 데이터셋을 ISO 5259로 진단하면

_기존 진단 관측과 ISO/IEC 5259-2 측정의 구분_

> [!callout]
> 2026-12-22 정정: ISO/IEC 5259-2:2024의 품질 특성(DQC)과 개별 측정기준(QM)을 구분하고, DataClinic 관측과 표준 산출값의 대응을 바로잡았다. 차트만으로 내린 구판의 통과·실패 판정은 철회한다. 이 글은 해설 자료이며 공인시험성적서나 인증서가 아니다.

## 핵심 요약

공개 SpectralWaste의 소개 규모는 2,794장이다. 이 글에 인용된 DataClinic 보고서 #223의 Level I 관측은 1,709장·6클래스 입력으로 서술돼 있다. 따라서 2,794장 전체의 측정 결과라고 쓰지 않는다. 이 글의 사진·차트는 기존 보고서 자료이며 새 전수 시험을 수행하지 않았다.

filament·cardboard의 저밀도 표본은 검수 대상을 좁히는 데 유용하다. 저밀도 자체가 오류를 뜻하지 않으며, 여러 video_tape 사진이 비슷해도 지문 대조 전에는 파일 중복으로 집계하지 않는다. 실제 라벨 검수 기록이 없으면 라벨 정확성을 실측으로 보고하지 않는다.

## 데이터와 분석 범위

공개 SpectralWaste의 소개 규모는 2,794장이다. 이 글에 인용된 DataClinic 보고서 #223의 Level I 관측은 1,709장·6클래스 입력으로 서술돼 있다. 따라서 2,794장 전체의 측정 결과라고 쓰지 않는다. 이 글의 사진·차트는 기존 보고서 자료이며 새 전수 시험을 수행하지 않았다.

![SpectralWaste 데이터셋 콜라주](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/collage.png)
*기존 DataClinic 진단 자료: SpectralWaste 데이터셋 콜라주*

## 측정값과 차트 해설을 구분하는 기준

| DataClinic 자료 | 연결 가능한 조사 | 표준 값이 되려면 |
| --- | --- | --- |
| 파일·라벨·클래스 명부 | 완전성·클래스 균형·라벨 풍부도 | 대상 항목·분모·산식 확정 후 계산 |
| 이웃 이미지·밀도 차트 | 유사 샘플·라벨 충돌 후보 조사 | 중복 검증, 비교 쌍 또는 군집 계산을 별도로 수행 |
| PCA·고유차원·렌즈별 분포 | 특징 구조와 렌즈 민감도 조사 | Sim-ML-2/3의 정규화·산식·차원 조건 대조 |
| 저밀도·고밀도 표본 | 라벨 정확성·모집단 공백 조사 | 정답 검수와 목표 모집단 자료가 있어야 정확성·대표성 산출 |

| QM 코드 | 측정 대상 | 계산·해석 조건 |
| --- | --- | --- |
| Con-ML-2 | 데이터 라벨 일관성 | 유사 항목 쌍의 라벨 일치 정도. 유사도 기준과 비교 쌍을 기록한다. |
| Div-ML-1 | 라벨 풍부도 | 고유 라벨 수 / 데이터 항목 수. 특징 공간 차원이나 밀도와 구분한다. |
| Div-ML-2 | 상대적 라벨 풍부도 | 관심 라벨을 가진 개별 데이터 수 / 전체 개별 데이터 수. 관심 라벨을 먼저 정한다. |
| Div-ML-3 | 범주 크기 다양성 | 요구사항의 개수 기준 미만인 범주 수 / 전체 범주 수. 보편적인 최소 300장 규칙은 없다. |
| Rep-ML-1 | 대표성 비율 | 목표 모집단의 관련 속성 중 데이터셋에 나타난 속성의 비율. 목표 모집단 근거가 필요하다. |
| Sim-ML-1 | 샘플 유사성 | 군집 결과의 군집 수를 사용하는 측정. 알고리즘·특징·조건을 남긴다. 밀도 히스토그램만으로 산출하지 않는다. |
| Sim-ML-2 | 샘플 밀집도 | 정규화된 데이터셋의 최대·최소 고유값에 근거한다. 클래스 간 거리에 붙이는 코드가 아니다. |
| Sim-ML-3 | 샘플 독립성 | PCA에 의한 차원 축소 가능성과 관련된다. 렌즈와 차원 선택 조건을 기록한다. |

## 파일·픽셀 관측으로 알 수 있는 것

RGB 픽셀 분포는 밝기·색상·클리핑을 살펴보는 자료다. 이를 Con-ML-2(데이터 라벨 일관성)의 값으로 부르지 않는다. 파일을 읽을 수 있다는 사실과 라벨이 정확하다는 사실도 별개다. 필수 항목·레코드·라벨의 누락과 포맷 준수는 각각 정한 명부와 규칙으로 집계해야 한다.

![bag 평균](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/bag.png)
*기존 DataClinic 진단 자료: bag 평균*

![basket 평균](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/basket.png)
*기존 DataClinic 진단 자료: basket 평균*

![cardboard 평균](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/cardboard.png)
*기존 DataClinic 진단 자료: cardboard 평균*

![filament 평균](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/filament.png)
*기존 DataClinic 진단 자료: filament 평균*

![film 평균](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/film.png)
*기존 DataClinic 진단 자료: film 평균*

![video_tape 평균](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/video_tape.png)
*기존 DataClinic 진단 자료: video_tape 평균*

![filament 저밀도 이상치](https://cdn.dataclinic.ai/datasets/618/train/filament/train__20230609_03_133801_ins1.jpg)
*기존 DataClinic 진단 자료: filament 저밀도 이상치*

![cardboard 저밀도 이상치](https://cdn.dataclinic.ai/datasets/618/train/cardboard/train__20221025_05_093705_ins1.jpg)
*기존 DataClinic 진단 자료: cardboard 저밀도 이상치*

![video_tape 고밀도](https://cdn.dataclinic.ai/datasets/618/train/video_tape/train__20230119_03_100921_ins1.jpg)
*기존 DataClinic 진단 자료: video_tape 고밀도*

![video_tape 고밀도 2](https://cdn.dataclinic.ai/datasets/618/train/video_tape/train__20230119_03_100921_ins3.jpg)
*기존 DataClinic 진단 자료: video_tape 고밀도 2*

## 클래스의 비중을 어떻게 볼 것인가

기존 보고서의 클래스 개수 최대/최소 비율 19.6:1은 범주 간 표본 차이를 보여주는 보조 통계다. 곧바로 ISO 합격·실패를 뜻하지 않는다. 특히 범주별로 필요한 수량은 사용목적과 요구사항으로 정하며 모든 클래스에 최소 300장을 요구하는 보편 규칙은 없다.

| QM 코드 | 측정 대상 | 계산·해석 조건 |
| --- | --- | --- |
| Bal-ML-1 / Bal-ML-2 | 밝기 균형 / 해상도 균형 | 각각 밝기와 해상도의 분포를 원문 산식으로 계산한다. 색상·사조·배경 분포의 별칭이 아니다. |
| Bal-ML-3 | 범주 간 이미지 균형 | 범주별 이미지 수를 사용한다. 최대/최소 개수의 비는 보조 통계이며 원문 QM 값과 다르다. |

![L2 밀도 박스 차트](charts/l2-density-box.png)
*기존 DataClinic 진단 자료: L2 밀도 박스 차트*

![L3 밀도 박스 차트](charts/l3-density-box.png)
*기존 DataClinic 진단 자료: L3 밀도 박스 차트*

![bag L3 밀도](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-3.2/Lens-1.6/english/densityPlot/bag.png)
*기존 DataClinic 진단 자료: bag L3 밀도*

![filament L3 밀도](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-3.2/Lens-1.6/english/densityPlot/filament.png)
*기존 DataClinic 진단 자료: filament L3 밀도*

![film L3 밀도](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-3.2/Lens-1.6/english/densityPlot/film.png)
*기존 DataClinic 진단 자료: film L3 밀도*

![video_tape L3 밀도](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-3.2/Lens-1.6/english/densityPlot/video_tape.png)
*기존 DataClinic 진단 자료: video_tape L3 밀도*

## 닮은 사진에서 확인할 질문

컨베이어 조명·배경·시간대가 배포 환경을 얼마나 포함하는지 촬영 명부와 운영 조건으로 확인한다. 부족한 조건이 확인되면 수집·합성 보강을 제안하고, 검증셋을 분리한 뒤 재측정한다. 더 다양한 사진을 추가했다고 Div-ML-1이 자동으로 좋아지는 것은 아니다.

| QM 코드 | 측정 대상 | 계산·해석 조건 |
| --- | --- | --- |
| Con-ML-1 | 데이터 레코드 일관성 | 중복 레코드를 집계한다. 임베딩 이웃만으로 파일 중복을 확정하지 않는다. |
| Sim-ML-1 | 샘플 유사성 | 군집 결과의 군집 수를 사용하는 측정. 알고리즘·특징·조건을 남긴다. 밀도 히스토그램만으로 산출하지 않는다. |
| Sim-ML-2 | 샘플 밀집도 | 정규화된 데이터셋의 최대·최소 고유값에 근거한다. 클래스 간 거리에 붙이는 코드가 아니다. |
| Sim-ML-3 | 샘플 독립성 | PCA에 의한 차원 축소 가능성과 관련된다. 렌즈와 차원 선택 조건을 기록한다. |

![L2 밀도 히스토그램](charts/l2-density-histogram.png)
*기존 DataClinic 진단 자료: L2 밀도 히스토그램*

![L3 밀도 히스토그램](charts/l3-density-histogram.png)
*기존 DataClinic 진단 자료: L3 밀도 히스토그램*

![vt1](https://cdn.dataclinic.ai/datasets/618/train/video_tape/train__20230119_03_100921_ins1.jpg)
*기존 DataClinic 진단 자료: vt1*

![vt3](https://cdn.dataclinic.ai/datasets/618/train/video_tape/train__20230119_03_100921_ins3.jpg)
*기존 DataClinic 진단 자료: vt3*

![vt4](https://cdn.dataclinic.ai/datasets/618/train/video_tape/train__20230119_10_114317_ins1.jpg)
*기존 DataClinic 진단 자료: vt4*

![vt5](https://cdn.dataclinic.ai/datasets/618/train/video_tape/train__20230119_03_100921_ins13.jpg)
*기존 DataClinic 진단 자료: vt5*

## 대표 사례와 모집단 대표성의 차이

기존 보고서는 L2 범용 1,280차원과 L3 도메인 특화 32차원 렌즈를 비교한다. 밀도 박스·등고선·PCA 차트는 특정 촬영 형태와 특징의 집중을 조사하는 자료다. 단일 구름이나 군집처럼 보이는 그림만으로 환경 다양성, 원공간 분리도 또는 표준 군집 QM의 실패를 확정할 수 없다.

대표성 비율 Rep-ML-1은 목표 모집단의 관련 속성 명부가 있어야 계산한다. 구판에서 사용한 Rep-ML-3는 2024판의 측정기준 코드가 아니므로 제거했다. 렌즈별 밀도와 대표 이미지는 보조 진단으로 읽는다.

![L2 PCA 분포](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-2/Lens-1.6/english/MeanFeatureMeanImagePCA.png)
*기존 DataClinic 진단 자료: L2 PCA 분포*

![L3 PCA 분포](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-3.2/Lens-1.6/english/MeanFeatureMeanImagePCA.png)
*기존 DataClinic 진단 자료: L3 PCA 분포*

![L2 밀도 지형도](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-2/Lens-1.6/english/gXYZ5.png)
*기존 DataClinic 진단 자료: L2 밀도 지형도*

![L3 밀도 지형도](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-3.2/Lens-1.6/english/gXYZ5.png)
*기존 DataClinic 진단 자료: L3 밀도 지형도*

## 라벨 풍부도와 시각적 다양성

| QM 코드 | 측정 대상 | 계산·해석 조건 |
| --- | --- | --- |
| Div-ML-1 | 라벨 풍부도 | 고유 라벨 수 / 데이터 항목 수. 특징 공간 차원이나 밀도와 구분한다. |
| Div-ML-2 | 상대적 라벨 풍부도 | 관심 라벨을 가진 개별 데이터 수 / 전체 개별 데이터 수. 관심 라벨을 먼저 정한다. |
| Div-ML-3 | 범주 크기 다양성 | 요구사항의 개수 기준 미만인 범주 수 / 전체 범주 수. 보편적인 최소 300장 규칙은 없다. |

시각적 변화·촬영 환경·작가 편중은 별도의 관측이다. 차원 수나 밀도 그림을 Div-ML-1의 산출값으로 바꾸어 쓰지 않는다.

![L2 밀도 등고선](charts/l2-density-contour.png)
*기존 DataClinic 진단 자료: L2 밀도 등고선*

![L3 밀도 등고선](charts/l3-density-contour.png)
*기존 DataClinic 진단 자료: L3 밀도 등고선*

![픽셀 히스토그램](charts/pixel-histogram.png)
*기존 DataClinic 진단 자료: 픽셀 히스토그램*

## 특징 유효성과 개인 식별 가능성

| QM 코드 | 측정 대상 | 계산·해석 조건 |
| --- | --- | --- |
| Eft-ML-1 | 특징 유효성 | 허용 가능한 특징을 가진 샘플 수 / 전체 샘플 수. 특징과 허용 기준을 먼저 정한다. |
| Eft-ML-2 | 범주 크기 유효성 | 요구사항의 개수 기준보다 작은 범주의 비율. 클래스 분리도나 주석 존재율이 아니다. |
| Idn-ML-1 | 식별 가능성 비율 | 개인 식별에 사용될 수 있는 레코드의 비율. 클래스 구분 능력을 뜻하지 않는다. |

2차원 PCA에서 클래스가 겹친다고 원래 특징 공간에서 분류 불가능하다는 뜻은 아니다. 허용 특징 기준과 개인 식별 위험은 서로 다른 시험이다.

## 추가 기록이 필요한 항목

감사·검수·촬영·인도 시각·사용 허락을 요구하는 항목은 해당 기록 없이 산출하지 않는다. 가상의 운영 이력으로 만든 시연 값은 실측과 분리해야 한다. 기록 부재는 0점이나 합격이 아니라 미측정 사유다.

## 다음 검토와 개선 제안

컨베이어 조명·배경·시간대가 배포 환경을 얼마나 포함하는지 촬영 명부와 운영 조건으로 확인한다. 부족한 조건이 확인되면 수집·합성 보강을 제안하고, 검증셋을 분리한 뒤 재측정한다. 더 다양한 사진을 추가했다고 Div-ML-1이 자동으로 좋아지는 것은 아니다.

이 해설은 기존 관측에서 확인할 질문을 제안한다. 공인시험의 통과 개수·평균 ISO 점수·품질 개선 효과는 제시하지 않는다. 이전 판본의 Pass/Fail 합계와 DataClinic 점수를 ISO가 재확인했다는 해석은 철회한다.

## 근거와 정정 범위

[ISO/IEC 5259-2:2024](https://www.iso.org/standard/81860.html) 제5.2절, 제6절과 부속서 A를 대조했다. 표준의 정의는 이 글에서 요약한 것이며, 시험에는 원문 산식과 사용 맥락을 확인해야 한다.

자료 준비·측정·기록과 보고서 초안은 자동화할 수 있다. 고객은 보조자료를 검토하고, 시험기관은 인정범위와 절차에 따라 결과를 검토·승인한 뒤 성적서를 발급한다. 시험성적서 자동 발급이나 제품·데이터셋 인증을 뜻하지 않는다.

[DataClinic report #223](https://dataclinic.ai/en/report/223)
