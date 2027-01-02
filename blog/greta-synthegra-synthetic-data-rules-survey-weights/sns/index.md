# SNS 홍보 글: 그레타 Synthegra 새 버전, 원본 규칙 지키는 합성데이터

> 소스: blog/greta-synthegra-synthetic-data-rules-survey-weights/ko/index.html
> 생성일: 2027-01-03
> URL (KO): https://blog.pebblous.ai/blog/greta-synthegra-synthetic-data-rules-survey-weights/ko/
> URL (EN): https://blog.pebblous.ai/blog/greta-synthegra-synthetic-data-rules-survey-weights/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

연세대 교원창업 기업 그레타가 합성데이터 솔루션 Synthegra(신테그라) 새 버전에 원본 규칙 자동 탐지와 설문 가중치 보존을 넣었다.

세계일보는 12월 16일 새 버전이 "총매출은 국내매출과 해외매출의 합" 같은 합계 관계와 "값은 0 이상" 같은 조건을 원본에서 찾아 합성에 적용한다고 보도했다. 설문 데이터는 전체와 지역 같은 집단별 가중치 합계를 원본과 맞추고, 수천만 건 규모는 나눠 합성한 뒤 결합한다. 회사가 든 대표 결함은 미혼인 사람에게 배우자 정보가 붙는 경우다.

열마다 분포를 비교하는 검사로는 이런 행이 드러나지 않는다. 혼인 상태와 배우자 나이를 한 행에서 함께 봐야 보인다. 보도에는 규칙 위반을 얼마나 줄였는지, 이전 버전이나 다른 도구와 견준 결과가 없다. 확인되는 이력은 2024년 한국인터넷진흥원(KISA) 스타트업 챌린지 최우수상과 임상시험 합성데이터 판매 같은 사용처다.

남은 물음은 나눠 만든 조각을 다시 붙이는 단계에 있다. 여러 조각에 흩어진 같은 지역 응답자의 가중치 합계를 조각마다 어떻게 나눠 맡기는지 그레타는 밝히지 않았다.

▶ 전문: https://blog.pebblous.ai/blog/greta-synthegra-synthetic-data-rules-survey-weights/ko/
#합성데이터 #Synthegra #설문가중치 #데이터품질 #페블러스

---

## LinkedIn · Facebook (EN)

Greta, a startup founded by two Yonsei University statistics professors, has updated its Synthegra synthetic data tool to detect the rules in source data and keep survey weights intact.

The Segye Ilbo reported on December 16 that the new version finds sum relationships, such as total sales equalling domestic plus overseas sales, and conditions such as values being zero or greater, then applies them during synthesis. For survey data it matches both the overall weight total and group totals, by region for example, to the original. Datasets of tens of millions of rows are split, synthesized in parts and recombined. The defect the company cites is an unmarried person who ends up with spouse information.

Column-by-column distribution checks miss records like that; they show up only when marital status and spouse age are read in the same row. The coverage offers no measure of how far the update cuts rule violations and no comparison with the previous version or rival tools. What can be checked is a 2024 top prize in a KISA privacy startup challenge and customers such as a clinical trial data buyer.

The open question sits at the recombination step. Greta has not said how it divides a region's weight total among parts when that region's respondents are scattered across several of them.

▶ Read: https://blog.pebblous.ai/blog/greta-synthegra-synthetic-data-rules-survey-weights/en/
#SyntheticData #Synthegra #SurveyWeights #DataQuality #Pebblous
