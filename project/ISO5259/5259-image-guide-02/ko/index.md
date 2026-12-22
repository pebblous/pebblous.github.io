---
title: 진단 데이터가 ISO 5259를 만날 때
subtitle: QM 정의와 DataClinic 관측의 대응 조건
date: 2026-04-04
category: project
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# 진단 데이터가 ISO 5259를 만날 때

_QM 정의와 DataClinic 관측의 대응 조건_

> [!callout]
> 2026-12-22 정정: ISO/IEC 5259-2:2024의 품질 특성(DQC)과 개별 측정기준(QM)을 구분하고, DataClinic 관측과 표준 산출값의 대응을 바로잡았다. 차트만으로 내린 구판의 통과·실패 판정은 철회한다. 이 글은 해설 자료이며 공인시험성적서나 인증서가 아니다.

## 세 사례를 읽는 기준

ImageNet·WikiArt·SpectralWaste의 기존 진단은 품질 문제를 찾는 관측 자료다. 차트를 표준 QM에 바로 대입한 구판의 매핑과 Pass/Fail 집계는 철회한다. 다음은 무엇을 관측했고 무엇이 더 필요한지를 비교한 해설이다.

## 매핑의 조건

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
| Eft-ML-1 | 특징 유효성 | 허용 가능한 특징을 가진 샘플 수 / 전체 샘플 수. 특징과 허용 기준을 먼저 정한다. |
| Eft-ML-2 | 범주 크기 유효성 | 요구사항의 개수 기준보다 작은 범주의 비율. 클래스 분리도나 주석 존재율이 아니다. |
| Rep-ML-1 | 대표성 비율 | 목표 모집단의 관련 속성 중 데이터셋에 나타난 속성의 비율. 목표 모집단 근거가 필요하다. |

## ImageNet

기존 DataClinic 보고서 #123은 ImageNet(ILSVRC) 1,431,167장·1,000클래스로 소개한다. 이 페이지는 그 보고서의 관측을 재해석하며, 해당 이미지 전체를 새로 ISO 시험한 기록이 아니다. 기존 DataClinic 자체 점수 60점은 도구의 진단 값이며 ISO 총점이 아니다.

개 품종 120개가 1,000개 클래스 중 큰 비중을 차지한다는 분류 체계의 특성과, 클래스별 이미지 수의 균형은 서로 다른 질문이다. 개 품종이 많다는 이유만으로 Bal-ML-3 실패를 판정할 수 없다. 배포 과제에 필요한 분류 체계인지 먼저 정한다.

기존 보고서의 L2는 Wolfram ImageIdentify 1,280차원, L3는 BLIP 기반 122차원으로 기록돼 있다. 고밀도 대표 12개 중 L2는 공작새 10개, L3는 타란툴라 10개라는 관측은 렌즈에 따라 가까운 이미지가 달라짐을 보여준다. 이 12개는 전체 모집단이나 클래스 비율을 추정하는 무작위 표본이 아니다.

Northcutt·Athalye·Mueller(2021)의 연구는 ImageNet ILSVRC 2012 검증셋 50,000장에서 사람이 확인한 라벨 문제 2,916건(5.83%, 약 6%)을 보고했다. 이 검증셋 연구를 전체 1,431,167장에 곱해 85,870건이 실증됐다고 쓴 구판은 잘못됐다. 그 외삽은 철회한다. 검증셋 문제는 벤치마크 해석에 영향을 줄 수 있으나, 이 수치가 학습셋의 실측 오류 수이거나 모든 사전학습 모델에 오류가 주입됐다는 증거는 아니다.

[정정된 사례 해설과 기존 차트 보기](/project/ISO5259/imagenet-iso5259-eval/ko/)

![peacock — density 0.3437](https://cdn.dataclinic.ai/datasets/imagenet/train/peacock/n01806143_15511.JPEG)
*기존 DataClinic 자료: peacock — density 0.3437*

![titi — density 0.3377](https://cdn.dataclinic.ai/datasets/imagenet/train/titi/n02493509_10159.JPEG)
*기존 DataClinic 자료: titi — density 0.3377*

![patas — density 0.3372](https://cdn.dataclinic.ai/datasets/imagenet/train/patas/n02486261_12583.JPEG)
*기존 DataClinic 자료: patas — density 0.3372*

![guenon — density 0.3369](https://cdn.dataclinic.ai/datasets/imagenet/train/guenon/n02484975_5973.JPEG)
*기존 DataClinic 자료: guenon — density 0.3369*

![flute — density 0.0227](https://cdn.dataclinic.ai/datasets/imagenet/train/flute/n03372029_51047.JPEG)
*기존 DataClinic 자료: flute — density 0.0227*

![lens cap — density 0.0257](https://cdn.dataclinic.ai/datasets/imagenet/train/lens%20cap/n03657121_8188.JPEG)
*기존 DataClinic 자료: lens cap — density 0.0257*

![espresso maker — density 0.0261](https://cdn.dataclinic.ai/datasets/imagenet/train/espresso%20maker/n03297495_14555.JPEG)
*기존 DataClinic 자료: espresso maker — density 0.0261*

![coffeepot — density 0.0320](https://cdn.dataclinic.ai/datasets/imagenet/train/coffeepot/n03063689_8765.JPEG)
*기존 DataClinic 자료: coffeepot — density 0.0320*

![ImageNet L2 PCA 전체 분포](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/imagenet/level-2/Lens-1.6/english/MeanFeatureMeanImagePCA.png)
*기존 DataClinic 자료: ImageNet L2 PCA 전체 분포*

![ImageNet L3 PCA 전체 분포](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/imagenet/level-3.2/Lens-1.6/english/MeanFeatureMeanImagePCA.png)
*기존 DataClinic 자료: ImageNet L3 PCA 전체 분포*

![ImageNet L2 거리-밀도 분포](image/imagenet-l2-distance-density.png)
*기존 DataClinic 자료: ImageNet L2 거리-밀도 분포*

## WikiArt

기존 DataClinic 보고서 #115의 분석 입력은 WikiArt 81,444장·27개 사조 클래스다. 공개 배포본의 다른 이미지 수와 혼동하지 않는다. 기존 DataClinic 자체 점수 53점은 도구의 진단 값이며 ISO 점수나 합격 판정이 아니다.

Impressionism과 Analytical Cubism의 약 133배 개수 차이는 소수 사조의 학습·평가 비중을 검토할 이유다. 이 최대/최소 비율 자체가 Bal-ML-3 원문 산식의 값은 아니다. 원하는 사조 범위와 클래스별 요구량을 정한 뒤 해당 산식으로 계산해야 한다.

기존 L2는 Wolfram ImageIdentify Net V2 1,280차원, L3는 BLIP 기반 56차원으로 기록돼 있다. L3 고밀도 대표 12개 중 Antoine Blanchard의 파리 풍경 7개가 보인다는 관측은 이 렌즈의 대표 사례가 특정 화가·소재에 몰릴 수 있음을 보여준다. 전체 데이터에서 화가가 차지하는 비율이나 미술사의 대표성을 이 12개로 추정할 수는 없다.

Pop Art의 사진·인쇄 매체 차이, 같은 화가의 여러 사조 라벨은 검토할 질문이다. 매체가 다르거나 유명 화가의 이름이 알려진 사조와 다르다는 이유만으로 오라벨이라고 확정할 수 없다. 작품별 분류 기준과 검증된 정답을 대조해야 Acc-ML-7을 산출할 수 있다.

[정정된 사례 해설과 기존 차트 보기](/project/ISO5259/wikiart-iso5259-eval/ko/)

![Minimalism density 0.3194](https://cdn.dataclinic.ai/datasets/wikiart/train/Minimalism/28222_Unknown_Artist_abstract_painting_Minimalism.jpg)
*기존 DataClinic 자료: Minimalism density 0.3194*

![Color Field Painting density 0.3181](https://cdn.dataclinic.ai/datasets/wikiart/train/Color_Field_Painting/75241_Unknown_Artist_Unknown_Genre_Color_Field_Painting.jpg)
*기존 DataClinic 자료: Color Field Painting density 0.3181*

![Color Field Painting density 0.2833](https://cdn.dataclinic.ai/datasets/wikiart/train/Color_Field_Painting/79976_Unknown_Artist_Unknown_Genre_Color_Field_Painting.jpg)
*기존 DataClinic 자료: Color Field Painting density 0.2833*

![Minimalism density 0.2829](https://cdn.dataclinic.ai/datasets/wikiart/train/Minimalism/67594_Unknown_Artist_abstract_painting_Minimalism.jpg)
*기존 DataClinic 자료: Minimalism density 0.2829*

![Abstract Expressionism density 0.0469](https://cdn.dataclinic.ai/datasets/wikiart/train/Abstract_Expressionism/51102_Unknown_Artist_abstract_painting_Abstract_Expressionism.jpg)
*기존 DataClinic 자료: Abstract Expressionism density 0.0469*

![Naive Art Primitivism density 0.0480](https://cdn.dataclinic.ai/datasets/wikiart/train/Naive_Art_Primitivism/75341_Unknown_Artist_Unknown_Genre_Naive_Art_Primitivism.jpg)
*기존 DataClinic 자료: Naive Art Primitivism density 0.0480*

![Realism density 0.0495](https://cdn.dataclinic.ai/datasets/wikiart/train/Realism/61400_Unknown_Artist_still_life_Realism.jpg)
*기존 DataClinic 자료: Realism density 0.0495*

![Color Field Painting density 0.0504](https://cdn.dataclinic.ai/datasets/wikiart/train/Color_Field_Painting/41770_sam-francis_abstract_painting_Color_Field_Painting.jpg)
*기존 DataClinic 자료: Color Field Painting density 0.0504*

![WikiArt L1 픽셀 히스토그램](image/wikiart-l1-pixel-histogram.png)
*기존 DataClinic 자료: WikiArt L1 픽셀 히스토그램*

![WikiArt L2 PCA 전체 분포](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/wikiart/level-2/Lens-1.6/english/MeanFeatureMeanImagePCA.png)
*기존 DataClinic 자료: WikiArt L2 PCA 전체 분포*

![WikiArt L3 PCA 전체 분포](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/wikiart/level-3.2/Lens-1.10/english/MeanFeatureMeanImagePCA.png)
*기존 DataClinic 자료: WikiArt L3 PCA 전체 분포*

![WikiArt L2 거리-밀도 분포](image/wikiart-l2-distance-density.png)
*기존 DataClinic 자료: WikiArt L2 거리-밀도 분포*

## SpectralWaste

공개 SpectralWaste의 소개 규모는 2,794장이다. 이 글에 인용된 DataClinic 보고서 #223의 Level I 관측은 1,709장·6클래스 입력으로 서술돼 있다. 따라서 2,794장 전체의 측정 결과라고 쓰지 않는다. 이 글의 사진·차트는 기존 보고서 자료이며 새 전수 시험을 수행하지 않았다.

기존 보고서의 클래스 개수 최대/최소 비율 19.6:1은 범주 간 표본 차이를 보여주는 보조 통계다. 곧바로 ISO 합격·실패를 뜻하지 않는다. 특히 범주별로 필요한 수량은 사용목적과 요구사항으로 정하며 모든 클래스에 최소 300장을 요구하는 보편 규칙은 없다.

기존 보고서는 L2 범용 1,280차원과 L3 도메인 특화 32차원 렌즈를 비교한다. 밀도 박스·등고선·PCA 차트는 특정 촬영 형태와 특징의 집중을 조사하는 자료다. 단일 구름이나 군집처럼 보이는 그림만으로 환경 다양성, 원공간 분리도 또는 표준 군집 QM의 실패를 확정할 수 없다.

filament·cardboard의 저밀도 표본은 검수 대상을 좁히는 데 유용하다. 저밀도 자체가 오류를 뜻하지 않으며, 여러 video_tape 사진이 비슷해도 지문 대조 전에는 파일 중복으로 집계하지 않는다. 실제 라벨 검수 기록이 없으면 라벨 정확성을 실측으로 보고하지 않는다.

[정정된 사례 해설과 기존 차트 보기](/project/ISO5259/spectralwaste-iso5259-eval/ko/)

![SpectralWaste L1 collage](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/collage.png)
*기존 DataClinic 자료: SpectralWaste L1 collage*

![bag 클래스 평균](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/bag.png)
*기존 DataClinic 자료: bag 클래스 평균*

![basket 클래스 평균](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/basket.png)
*기존 DataClinic 자료: basket 클래스 평균*

![cardboard 클래스 평균](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/cardboard.png)
*기존 DataClinic 자료: cardboard 클래스 평균*

![filament 클래스 평균](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/filament.png)
*기존 DataClinic 자료: filament 클래스 평균*

![paper 클래스 평균](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/paper.png)
*기존 DataClinic 자료: paper 클래스 평균*

![styrofoam 클래스 평균](https://cdn.dataclinic.ai/diagnosis_results/result_v.1.4.0/618/level-1/english/meanimage/styrofoam.png)
*기존 DataClinic 자료: styrofoam 클래스 평균*

## 공통점과 다른 점

클래스 개수 차이는 표본 배분 문제이고, 렌즈의 밀도 집중은 특징 구조 문제다. 둘을 같은 점수로 합치지 않는다. 모집단 대표성은 배포 환경과 비교해야 하며, 라벨 정확성은 검증된 정답이 있어야 계산한다. 모든 사례에서 차트는 확인 대상을 좁히는 데 사용한다.

## 측정과 개선의 책임

그린하우스는 사용목적과 관측 자료에 근거해 보조자료 초안을 만들고 고객의 검토를 돕는다. 합성 보강·다이어트·라벨 교정의 효과는 시험으로 확인한다. 시험성적서의 검토·승인·발급은 시험기관 절차에 따른다. 자동 측정과 인증 자동화를 혼동하지 않는다.

## 근거와 정정 범위

[ISO/IEC 5259-2:2024](https://www.iso.org/standard/81860.html) 제5.2절, 제6절과 부속서 A를 대조했다. 표준의 정의는 이 글에서 요약한 것이며, 시험에는 원문 산식과 사용 맥락을 확인해야 한다.

자료 준비·측정·기록과 보고서 초안은 자동화할 수 있다. 고객은 보조자료를 검토하고, 시험기관은 인정범위와 절차에 따라 결과를 검토·승인한 뒤 성적서를 발급한다. 시험성적서 자동 발급이나 제품·데이터셋 인증을 뜻하지 않는다.

[Northcutt et al. (2021)](https://arxiv.org/abs/2103.14749)
