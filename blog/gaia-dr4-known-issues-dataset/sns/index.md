# SNS 홍보 글: ESA 별 지도 가이아 DR4 공개… 오류 35건 목록 동봉

> 소스: blog/gaia-dr4-known-issues-dataset/ko/index.html
> 생성일: 2026-12-18
> URL (KO): https://blog.pebblous.ai/blog/gaia-dr4-known-issues-dataset/ko/
> URL (EN): https://blog.pebblous.ai/blog/gaia-dr4-known-issues-dataset/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

유럽우주국(ESA)이 400TB 규모의 별 지도 가이아 DR4를 공개하면서, 공개본에 남은 결함 35개 항목을 정리한 '알려진 문제' 페이지를 같은 날 함께 열었다.

12월 2일 공개된 DR4는 가이아 위성이 66개월 동안 관측한 천체의 위치·밝기·움직임과 개별 관측 시계열을 담았다. ESA 목록에 따르면 주 카탈로그 표에는 중복 천체 118,920쌍이 남았고, 쌍성 해를 쓴 천체 약 354만 개는 표 생성 버그로 연주시차와 고유운동이 비어 있다. 시선속도 시계열이 있다는 표시는 2억 9,646만 개 천체에 켜졌지만, 이 표시만으로 학습셋을 뽑으면 열에 여덟 이상이 빈 행이다. ESA는 대부분 항목에 문제 행을 골라내는 질의문을 함께 적었다.

학습 데이터로 쓰려는 팀이 먼저 볼 대목은 결측의 모양이다. 연주시차가 빠진 천체는 모두 특정 쌍성 해를 받은 천체라서, 결측 행을 지우면 그 유형이 표본에서 통째로 사라진다. 라이선스는 CC BY-NC 3.0 IGO여서 상업용 모델 학습에는 ESA 약관 확인이 먼저다.

사내 학습 데이터셋에는 항목마다 영향 행 수와 우회 방법이 적힌 결함 표가 몇 줄 붙어 있는가.

▶ 전문: https://blog.pebblous.ai/blog/gaia-dr4-known-issues-dataset/ko/
#가이아DR4 #데이터품질 #공개데이터셋 #ISO5259 #페블러스

---

## LinkedIn · Facebook (EN)

The European Space Agency released Gaia DR4, a 400 TB star catalogue, and on the same day published a page listing 35 known defects still in the data.

DR4, out on 2 December, holds positions, brightness, motions and individual observation time series for sources the Gaia satellite tracked over 66 months. According to ESA's known issues page, the main catalogue table still contains 118,920 pairs of duplicate sources, and about 3.54 million sources with binary-star solutions lost their parallax and proper motion to a table-generation bug. A flag marking sources with a radial-velocity time series is switched on for 296.46 million of them; select a training set on that flag alone and more than eight in ten rows come back empty. For most items ESA supplied a query that isolates the affected rows.

For training-data use, the shape of the gaps matters. Every source missing its parallax received a particular kind of binary solution, so dropping those rows removes that class of star from the sample entirely. The data is also licensed CC BY-NC 3.0 IGO, which means commercial model training starts with ESA's archive terms.

The question for data teams: how many lines does the defect table attached to their own training set run to, and does each line give affected rows and a workaround?

▶ Read: https://blog.pebblous.ai/blog/gaia-dr4-known-issues-dataset/en/
#GaiaDR4 #DataQuality #OpenData #ISO5259 #Pebblous
