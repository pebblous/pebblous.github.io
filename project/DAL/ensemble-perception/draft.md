# 직관은 유쾌하다. 하지만 항상 옳지는 않다.
## 집합 지각(Ensemble Perception), 인간은 어떻게 데이터의 분포를 보는가?

*Data Art Lab Essay · 이주행 (검토용 초안)*

대학생 때부터 즐겨 하던 말이 있다.

“직관은 유쾌하다. 하지만 항상 옳지는 않다.”

최근 집합 지각(Ensemble Perception)이라는 시지각 연구를 읽다가 오래전의 이 문장이 떠올랐다. 인간의 눈이 놀랄 만큼 효율적으로 정보를 처리하지만, 그렇다고 해서 언제나 정확하지는 않다는 것을 여러 실험으로 보여주는 연구다. 데이터의 시각화와 코드 페인팅에 관심을 가져온 나에게도, AI를 위한 데이터를 만들고 품질을 검증하는 페블러스에게도 흥미로운 주제다.

## 1. 세종은 소리가 나는 모양을 글자로 만들었다

한글의 기본 자음 다섯 글자는 발음기관의 형태에서 출발한다. ㄱ은 혀뿌리가 목구멍을 막는 모습, ㄴ은 혀가 윗잇몸에 닿는 모습, ㅁ은 입, ㅅ은 이, ㅇ은 목구멍의 모양을 본떴다. 기본 모음인 ㆍ, ㅡ, ㅣ는 하늘, 땅, 사람을 상징한다. 훈민정음 해례에는 이러한 글자의 제자 원리가 기록되어 있다. [국립한글박물관의 설명](https://www.hangeul.go.kr/webzine/202010/sub1_3.html)을 참고했다.

이 원리를 생각하다 보니 데이터 시각화와도 통하는 면이 있는 것 같다. 한글이 인간이 소리를 **만드는 방식**을 글자의 디자인에 반영했다면, 좋은 데이터 시각화는 인간이 정보를 **지각하는 방식**을 그림의 디자인에 반영할 수 있다. 한글 창제와 현대 인지과학이 같은 이론이라는 의미는 아니다. 인간의 능력을 이해한 뒤 그것에 맞게 표현 체계를 설계한다는 공통된 관점에 관한 이야기다.

그렇다면 인간의 눈은 데이터를 어떻게 보는가?

## 2. 눈은 원을 하나씩 세지 않는다

크기가 제각각인 원 열여섯 개를 잠깐 보여주었다가 가린다고 생각해 보자. 우리는 어떤 원이 정확히 얼마나 컸는지는 기억하지 못한다. 그러나 평균적으로 어느 정도 크기였는지는 짐작할 수 있다.

2001년 Dan Ariely는 크기가 다른 원들을 보여주고, 원들의 평균 크기를 판단하는 과제와 특정 원이 실제로 있었는지 알아보는 과제를 비교했다. 참가자들은 집합의 평균 크기는 상당히 정확하게 파악했지만 개별 원에 관한 정보는 훨씬 제한적으로 기억했다. 이것이 집합 지각이다. 뇌는 많은 대상을 하나씩 자세히 읽는 대신 집합 전체의 특징을 요약한다. [Ariely, 2001, Fig. 1](https://web.mit.edu/ariely/www/MIT/Papers/spot.pdf#page=2)

평균뿐 아니라 구성 요소의 다양성 역시 시각적으로 감지할 수 있다. 2015년 John Maule과 Anna Franklin은 여러 색을 짧게 보여주고 평균 색조를 선택하게 했다. 색 사이의 지각적 차이가 커질수록 평균 색조를 찾기 어려웠다. 색의 개수나 요소의 수를 단순히 세는 것과는 다른 문제였다. [Maule & Franklin, 2015](https://doi.org/10.1167/15.4.6)

2021년 UCLA의 Lucy Cui와 Zili Liu는 이처럼 집합 지각에 관한 연구를 데이터 시각화와 통계 교육에 연결한 종설을 발표했다. 평균과 분산을 눈으로 어느 정도 판단할 수 있는 능력에 주목하면서, 그 능력이 그래프를 읽는 데 어떤 도움을 주고 어떤 오해를 일으키는지도 살폈다.

![집합 지각의 네 가지 실험 개념도](assets/ensemble-perception-examples.png)

*그림 1. 원의 평균 크기, 색조의 평균, 표정의 이상치, 분포의 퍼짐에 대한 설명용 개념도. 각 연구의 개념을 바탕으로 새로 그린 예시이며 원 논문의 실험 자극이나 결과 수치를 복제한 것이 아니다. 우하단의 표준편차는 직접 구성한 예시 데이터(각 40개)의 모집단 표준편차이다.*

## 3. 본 적 없는 얼굴을 기억하다

집합 지각 연구 가운데 특히 흥미로운 것은 얼굴에 관한 실험이다.

2009년 Jan de Fockert와 Cecilia Wolfenstein은 참가자에게 서로 다른 네 사람의 얼굴을 보여주었다. 그 뒤 얼굴 하나를 제시하고 앞서 보았던 얼굴인지 물었다. 이때 연구진은 실제로 보여준 얼굴 외에 네 얼굴을 모핑해 만든 평균 얼굴도 시험에 포함했다.

그런데 참가자들은 실제 집합에 포함되었던 얼굴보다, 한 번도 보여주지 않았던 합성 평균 얼굴에 대해 이전에 보았다고 응답할 가능성이 더 높았다. [de Fockert & Wolfenstein, 2009](https://doi.org/10.1080/17470210902811249)

눈으로 보았고 기억한다고 믿는 것과 실제로 경험했던 것은 다를 수 있다는 말이다. 이 결과는 얼굴의 **신원 인식**에 관한 실험이다. 참가자 전원이 잘못 기억했다거나 감정을 판별했다는 뜻은 아니다.

또 다른 얼굴 실험도 있다. 2010년 Jason Haberman과 David Whitney는 12개의 얼굴 표정을 0.25초 동안 보여주고 평균 표정을 추정하게 했다. 두 얼굴의 표정이 나머지와 크게 다를 때, 참가자들은 소수의 극단적인 표정을 평균 판단에 상대적으로 덜 반영하는 경향을 보였다. [Haberman & Whitney, 2010, Fig. 1](https://whitneylab.berkeley.edu/PDFs/Haberman_Whitney_2010_APP.pdf#page=3)

세상을 일일이 살피지 않고도 분위기를 파악하는 데에는 효과적인 능력이다. 그러나 드물게 나타나는 중요한 변화를 찾아야 할 때에는 이 능력이 오히려 우리를 속일 수도 있다.

## 4. 인간의 지각 능력을 시각화의 설계에 반영한다면

2016년 Danielle Albers Szafir와 동료들은 집합 지각을 활용하는 데이터 시각화의 과제를 네 가지로 분류했다.

- **식별(Identification):** 유난히 다른 점, 이상치나 특정한 값들의 위치를 찾는다.
- **요약(Summarization):** 전체의 평균, 개수, 전반적인 크기를 파악한다.
- **분할(Segmentation):** 서로 비슷한 데이터가 어떤 집단을 이루는지 살핀다.
- **구조 추정(Structure Estimation):** 분포의 방향, 상관관계, 추세와 형태를 파악한다.

이는 네 개의 독립된 뇌 기능을 발견했다는 주장이 아니라, 시각화에서 사람이 수행하는 분석 작업을 분류한 것이다. [Szafir et al., 2016, Fig. 4–5](https://visualthinking.psych.northwestern.edu/publications/ensemble_coding_in_visualization_JOV_2015_szafir_haroz_gleicher_franconeri.pdf)

페블러스의 데이터 지도에서도 이러한 경험을 할 수 있다. 방대한 이미지 데이터를 의미가 비슷한 것끼리 가까운 공간에 배치하면, 밀집한 영역과 흩어진 영역, 군집과 빈 곳이 나타난다. 보로노이 다이어그램에서는 같은 영역 안에 점이 더 촘촘할수록 셀들이 전반적으로 작아지는 모습을 볼 수 있다. 개별 셀의 크기만으로 실제 밀도를 정확히 단정할 수는 없지만, 분포의 차이를 감각하는 출발점이 된다.

코드 페인팅에서 나는 단순한 점이나 선, 기하학적 요소들을 반복하여 하나의 그림을 만든다. 점 하나는 매우 단순하지만 그것들이 모이면 질감, 움직임, 색의 흐름과 전체 형상이 나타난다. 최근 미국 등록특허 다섯 건을 기념하는 포스터에서도 크기와 색이 조금씩 다른 보로노이 셀들이 모여 숫자 5를 형성하도록 했다. 진단에서 사용하는 시각적 언어를 기념 포스터의 조형 언어로 다시 쓴 것이다.

![미국 등록특허 5건 기념 보로노이 포스터](assets/voronoi-patent-poster.png)

*그림 2. 페블러스의 보로노이 숫자 5. 셀 밀도와 색을 조형적으로 설정한 포스터이며 실제 진단 데이터나 특허 성과의 밀도 지도는 아니다.*

데이터의 분포를 보는 것과 그림에서 질서를 발견하는 것은 서로 다른 목적의 활동이다. 그러나 다수의 구성 요소가 만든 전체를 지각한다는 점에서 만나는 부분이 있다. [코드로 그린 그림](https://blog.pebblous.ai/project/DAL/code-painting-essay/ko/) · [페블러스 미국 특허 이야기](https://blog.pebblous.ai/blog/pebblous-us-patents-2026/ko/)

## 5. 눈에 그럴듯한 합성데이터는 좋은 데이터인가?

앞서 살펴본 평균 얼굴 실험에 합성데이터라는 관점으로 다시 접근해 보자.

실재한 네 얼굴을 조합하여 만든 다섯 번째 얼굴을 사람들은 실제 집합의 구성원보다 더 자주 이미 본 얼굴로 판단했다는 점이 중요하다. 이 실험은 생성형 AI의 합성데이터 품질을 평가한 연구는 아니지만, 새로운 질문을 던져 준다. 그럴듯하고 친숙한 합성데이터는 실제 세계를 충실하게 대변할까?

가령 제조 현장의 불량 사진으로 합성데이터를 만든다고 하자. 평균적인 결함 모양과 조명 조건을 잘 재현하면 사람의 눈에는 그럴듯하게 보일 수 있다. 하지만 정작 모델이 배워야 하는 드문 형태나 특정 조명 아래의 작은 결함이 사라진다면, 그것은 중요한 데이터 품질 문제다. 반대로 실제에는 없었던 합성 샘플도 목표 임무에 필요한 조건을 충실히 담으면 가치를 가질 수 있다. 관건은 낯익은 정도가 아니라 그 데이터가 어떤 임무에 적합한가이다.

페블러스 Data Art Lab에는 이에 연결되는 실제 사례가 있다. 합성 기하 도형 데이터셋 Star-MNIST의 10개 클래스, 6만 장을 데이터클리닉으로 진단했더니 클래스별 평균 이미지는 모두 비슷한 회색 원처럼 보였다. 각기 다른 별 모양의 특징이 평균에서 상쇄되었기 때문이다. 반면 개별 특징을 표현하는 임베딩 공간에서는 클래스별 밀도와 분산의 차이가 드러났다. [Star-MNIST 자가진단 이야기](https://blog.pebblous.ai/story/dataclinic-report-102-whitestarmnist-story-pb/ko/)

평균적인 모습은 집합의 중요한 정보를 압축해서 알려 주지만 집합을 완전히 대변하지는 못한다. 합성데이터의 품질 역시 평균의 유사성만으로 판단하기 어렵다. 분포의 다양성, 희소하지만 중요한 조건의 유지, 실제 데이터와의 비교, 목표 AI 모델을 이용한 독립적인 성능 평가가 함께 필요하다.

## 6. 직관은 질문을 만들고, 검증은 답을 찾는다

직관이 무엇을 잘하고 무엇을 잘하지 못하는지도 알아야 한다. 두 히스토그램의 막대 높이가 다르게 보인다고 해서 데이터의 분산이 반드시 그에 비례하는 것은 아니다. Cooper와 Shore의 2008년 연구에서는 일부 학생들이 데이터 값의 퍼짐과 막대 높이의 변화를 혼동했다. [실험 그래프와 학생의 답변](https://jse.amstat.org/v16n2/Cooper.html)

원으로 표현한 그래프에서도 이런 문제가 생길 수 있다. Raidvee와 동료들이 2020년에 보고한 실험에서는 여러 원의 평균 지름을 비교하는 과제보다 전체 지름의 합이나 누적 면적을 비교하는 과제에서 정확도가 낮았다. 평균에 대한 감각이 합계나 면적의 정확한 계산을 보장하지 않는 것이다. [Raidvee et al., 2020](https://doi.org/10.3758/s13414-019-01938-7)

그렇다면 직접 작은 실험을 해 보자. 같은 개수의 점을 같은 수직선 위에 배치한 두 데이터셋이 있다. 어느 쪽이 평균에서 더 멀리 퍼져 있는가?

- A: 2, 4, 4, 4, 6
- B: 2, 2, 4, 6, 6

둘 다 평균은 4, 범위는 2에서 6이고 값은 다섯 개다. 그러나 A의 모집단 표준편차는 약 1.26, B는 약 1.79다. B가 더 퍼져 있다. 같은 크기의 점과 같은 축으로 데이터를 그리면 이 차이를 눈으로 발견하기 쉽고, 숫자로 검증할 수도 있다. 이 예시는 설명용으로 직접 구성한 것이지 실험 연구의 결과를 재현한 것은 아니다.

내가 좋은 데이터 시각화에 기대하는 것도 이런 경험이다. 수만 개의 숫자를 일일이 읽지 않고서도 의문을 가질 수 있고, 그 의문을 다시 데이터로 확인할 수 있는 것.

데이터클리닉에서 시각화는 데이터 품질 진단의 출발점이며, 정량 지표와 원본에 대한 검토, 목표 임무에 맞는 검증으로 이어져야 한다. 마찬가지로 예술에서는 직관을 통해 미처 기대하지 못했던 형상과 감각을 발견하는 일이 즐겁다. 둘의 목적은 다르지만, 그 사이를 오가는 일은 나에게 여전히 흥미롭다.

직관은 유쾌하다. 하지만 항상 옳지는 않다. 그것이 직관을 버려야 하는 이유가 아니라, 더 잘 이해하고 활용해야 할 이유라고 생각한다.

## 참고문헌

1. Cui, L., & Liu, Z. (2021). Synergy between research on ensemble perception, data visualization, and statistics education: A tutorial review. *Attention, Perception, & Psychophysics*, 83, 1290–1311. https://doi.org/10.3758/s13414-020-02212-x
2. Ariely, D. (2001). Seeing sets: Representation by statistical properties. *Psychological Science*, 12(2), 157–162. https://doi.org/10.1111/1467-9280.00327
3. de Fockert, J., & Wolfenstein, C. (2009). Rapid extraction of mean identity from sets of faces. *Quarterly Journal of Experimental Psychology*, 62(9), 1716–1722. https://doi.org/10.1080/17470210902811249
4. Haberman, J., & Whitney, D. (2010). The visual system discounts emotional deviants when extracting average expression. *Attention, Perception, & Psychophysics*, 72(7), 1825–1838. https://doi.org/10.3758/APP.72.7.1825
5. Maule, J., & Franklin, A. (2015). Effects of ensemble complexity and perceptual similarity on rapid averaging of hue. *Journal of Vision*, 15(4), 6. https://doi.org/10.1167/15.4.6
6. Szafir, D. A., Haroz, S., Gleicher, M., & Franconeri, S. (2016). Four types of ensemble coding in data visualizations. *Journal of Vision*, 16(5), 11. https://doi.org/10.1167/16.5.11
7. Cooper, L., & Shore, F. (2008). Students' misconceptions in interpreting center and variability of data represented via histograms and stem-and-leaf plots. *Journal of Statistics Education*, 16(2). https://jse.amstat.org/v16n2/Cooper.html
8. Raidvee, A., Toom, M., Averin, K., & Allik, J. (2020). Perception of means, sums, and areas. *Attention, Perception, & Psychophysics*, 82, 865–876. https://doi.org/10.3758/s13414-019-01938-7
9. Whitney, D., & Leib, A. Y. (2018). Ensemble perception. *Annual Review of Psychology*, 69, 105–129. https://doi.org/10.1146/annurev-psych-010416-044232
10. 국립한글박물관. 한글은 어떤 원리로 만들어졌을까? https://www.hangeul.go.kr/webzine/202010/sub1_3.html

