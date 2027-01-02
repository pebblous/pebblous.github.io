# SNS 홍보 글: AAS(자산관리셸)란? 서브모델 설계와 Eclipse BaSyx 실행 가이드

> 소스: blog/aas-asset-administration-shell-drone-factory-basyx/ko/index.html
> 생성일: 2027-01-02
> URL (KO): https://blog.pebblous.ai/blog/aas-asset-administration-shell-drone-factory-basyx/ko/
> URL (EN): https://blog.pebblous.ai/blog/aas-asset-administration-shell-drone-factory-basyx/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

자산관리셸(AAS)은 설비·부품·완제품 데이터를 한 구조에 담아 같은 API로 읽게 하는 국제표준이다.

국제전기기술위원회(IEC)가 2023년 12월 IEC 63278-1로 구조를 발행했고, 독일 산업 디지털 트윈 협회(IDTA)가 메타모델과 API 규격, 용도별 서브모델 템플릿을 낸다. 명판·기술 사양·인계 문서 같은 서브모델의 항목마다 국제 사전의 시맨틱 ID가 붙어, 회사마다 이름을 달리 붙여도 소프트웨어는 같은 뜻으로 읽는다. 전문은 프레임·모터·배터리·비행제어기를 조립하는 가상의 드론 공장을 예로, 완제품 AAS가 부품 AAS를 가리키게 하는 설계를 네 단계로 따라간다.

설계한 AAS는 MIT 라이선스의 오픈소스 Eclipse BaSyx v2를 Docker Compose로 올려 띄울 수 있다. 다만 2026년 11월 기준 BaSyx 자바 v2 이미지는 마일스톤 판이고, 알리는 API 서비스 프로필도 IDTA 최신 규격보다 앞선 판이다. 최신 규격에만 있는 기능을 쓰기 전에 서버 응답부터 확인해야 한다.

AAS가 맞추는 것은 데이터의 형식과 뜻이다. 표준 API로 잘 읽힌다고 해서 안에 든 값이 맞다는 보장은 없고, 그 검증은 따로 해야 한다.

▶ 전문: https://blog.pebblous.ai/blog/aas-asset-administration-shell-drone-factory-basyx/ko/
#자산관리셸 #AAS #EclipseBaSyx #디지털트윈 #페블러스

---

## LinkedIn · Facebook (EN)

The Asset Administration Shell (AAS) is an international standard for putting the data of machines, parts and finished products into one structure that software reads through one API.

The International Electrotechnical Commission published the structure as IEC 63278-1 in December 2023. Germany's Industrial Digital Twin Association (IDTA) publishes the metamodel, the API specification and submodel templates for specific uses such as the nameplate. Each item carries a semantic ID from an international dictionary, so software treats two fields as the same thing even when vendors name them differently. The full article walks through a made-up drone factory in four design steps, ending with the finished drone's shell pointing to the shell of each part.

Those shells can run on Eclipse BaSyx v2, MIT-licensed Java servers that Docker Compose brings up with a registry, repository, discovery service and web interface. As of November 2026 the BaSyx Java v2 images are milestone builds, and the API service profile they report trails the latest IDTA specification. Check what the server reports before relying on the newest features.

The standard settles format and meaning. A value that reads cleanly through the API can still be wrong, and checking it remains a separate job.

▶ Read: https://blog.pebblous.ai/blog/aas-asset-administration-shell-drone-factory-basyx/en/
#AssetAdministrationShell #AAS #EclipseBaSyx #DigitalTwin #Pebblous
