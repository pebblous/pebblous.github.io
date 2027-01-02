---
title: 공장 데이터 표준 AAS, 가상 드론 공장 예제로 배우는 기초
subtitle: 드론 부품 4종과 조립 설비 3대에 표준 데이터 묶음을 붙이고, 무료 공개 도구 Eclipse BaSyx로 띄우는 과정
date: 2027-01-02
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# 공장 데이터 표준 AAS, 가상 드론 공장 예제로 배우는 기초

_드론 부품 4종과 조립 설비 3대에 표준 데이터 묶음을 붙이고, 무료 공개 도구 Eclipse BaSyx로 띄우는 과정_

## Executive Summary

> [!callout]
> 제조 라인에 다른 회사 설비가 새로 들어오면 공장은 생산관리시스템(MES)과 전사자원관리(ERP)에 그 설비를 잇는 연동 코드를 다시 짠다. 설비마다 데이터 이름과 형식, 통신 방식이 다르기 때문이다. 자산관리셸(AAS, Asset Administration Shell)은 설비와 부품, 완제품의 데이터를 같은 구조로 묶고 같은 API로 읽게 하려고 만든 국제표준이다. 국제전기기술위원회(IEC)가 2023년 12월 IEC 63278-1로 구조를 발행했고, 독일 산업 디지털 트윈 협회(IDTA)가 세부 메타모델과 API 규격, 용도별 서브모델 템플릿을 낸다.

> AAS 하나는 자산 하나에 붙고, 그 안의 데이터는 명판·기술 사양·인계 문서·운전 상태 같은 용도별 서브모델로 나뉜다. 각 항목에는 국제 사전의 식별자(시맨틱 ID)가 붙어 다른 소프트웨어도 뜻을 알아본다. AAS를 찾아 주는 레지스트리와 내용을 담는 리포지토리가 따로 있어, 자산이 늘어도 조회 방식은 같다. 프레임·모터·배터리·비행제어기를 조립하는 가상의 드론 공장을 예로 들면, 부품마다 AAS를 붙이고 완제품 AAS가 부품 AAS를 가리키게 하는 네 단계로 설계가 끝난다. 이 드론 공장은 설명을 위해 꾸민 시나리오이며, 드론을 다루는 공식 BaSyx 데모는 확인되지 않았다.

> 설계한 AAS는 이클립스 재단의 오픈소스 Eclipse BaSyx로 띄울 수 있다. BaSyx v2는 MIT 라이선스로 공개된 자바 서버 모음으로, 리포지토리·레지스트리·디스커버리와 웹 화면을 Docker Compose로 함께 올린다. 확인이 필요한 점도 있다. 2026년 11월 기준 BaSyx 자바 v2 이미지는 마일스톤 판이고 API 서비스 프로필은 3.0으로, 2026년 7월 나온 IDTA 규격 3.2와 판이 다르다. 드론 생산 라인에 AAS를 적용한 중국 연구진의 2025년 논문은 설계 시간 단축을 보고했으나 본문이 유료라 수치는 확인하지 못했다. 표준은 데이터를 담는 형식을 정할 뿐, 안에 든 값이 맞는지는 따로 검증해야 한다.

## 1. 벤더 셋이 섞인 드론 조립 라인, MES 연동을 세 번 짜는 문제

설명에 쓸 가상의 공장을 하나 정한다. 소형 드론을 조립하는 라인이고, 부품은 탄소섬유 프레임 1개, 브러시리스 모터 4개, 리튬폴리머 배터리 팩 1개, 비행제어기 1개다. 설비는 세 대다. A사의 프레임 조립기, B사의 모터 장착 로봇, C사의 배터리 검사기가 차례로 놓여 있다. 회사 이름과 수치는 모두 예시다.

세 설비는 데이터를 내보내는 방식이 다르다. 프레임 조립기는 OPC UA 서버로 상태를 내보내고, 모터 장착 로봇은 제조사 전용 REST API를 쓰며, 배터리 검사기는 결과를 CSV 파일로 떨군다. 같은 "가동 시간"도 한 곳은 `RunTime`이라는 초 단위 정수, 다른 곳은 `op_hours`라는 시간 단위 실수로 준다. MES 담당자는 설비마다 어댑터를 짜고, 항목 이름과 단위를 맞추는 대응표를 따로 관리한다. 네 번째 설비가 들어오면 같은 일을 다시 한다.

부품 쪽도 사정이 같다. 모터 공급사는 사양서를 PDF로 보내고, 배터리 공급사는 안전 인증서를 이메일로 보낸다. 완성된 드론 한 대에 어느 일련번호의 모터 네 개가 들어갔는지는 MES의 작업 기록을 뒤져야 나온다. AAS는 이 두 문제, 곧 설비마다 다른 데이터 형식과 부품 이력이 흩어지는 문제를 한 구조로 풀려고 만든 표준이다. 독일 정부가 후원하는 인더스트리 4.0 플랫폼(Plattform Industrie 4.0)이 이 개념을 처음 제안했고, 설비를 라인에 꽂으면 바로 생산에 쓰는 플러그앤프로듀스(Plug-and-Produce)를 목표로 내걸었다.

## 2. IEC 63278-1과 IDTA 규격이 정한 AAS 구조

AAS라는 개념은 국제표준보다 먼저 독일 규격에 있었다. 인더스트리 4.0 플랫폼이 2016년 DIN SPEC 91345로 낸 인더스트리 4.0 참조 아키텍처 모델(RAMI 4.0)은 실물 자산과 그 자산의 AAS를 합친 단위를 '인더스트리 4.0 컴포넌트'라고 불렀다. 자산이 다른 시스템과 데이터를 주고받으려면 실물 곁에 디지털 표현이 붙어 있어야 한다는 생각이다. 이 개념을 국제표준으로 옮기는 일은 IEC가 맡았다.

IEC 기술위원회 65(TC 65)는 2023년 12월 IEC 63278-1 「산업용 자산관리셸 제1부: 자산관리셸 구조」 초판을 발행했다. 표준 범위 문장에 따르면 이 규격은 자산의 표준화된 디지털 표현인 AAS의 구조를 정하고, AAS는 정보와 서비스에 대한 일관된 접근을 제공한다. 유럽은 2024년 1월 EN IEC 63278-1로, 독일은 2024년 9월 DIN EN IEC 63278-1로 채택했다. 여기서 자산(asset)은 기계·부품·제품·소프트웨어처럼 회사가 가치를 두고 관리하는 대상 전부를 가리킨다.

구체적인 데이터 형식은 IDTA가 맡는다. IDTA는 독일 기계공업협회(VDMA)·전기전자산업협회(ZVEI) 등이 2020년 세운 단체로, AAS 규격을 다섯 부(Part 1~5)로 나눠 낸다. 제1부 메타모델은 AAS를 이루는 요소와 속성을, 제2부 API는 그 데이터를 HTTP로 읽고 쓰는 방법을 정한다. IDTA 제1부 메타모델 문서는 AAS의 일반 개념과 구조가 IEC 63278-1에 있다고 적고 여러 정의를 그 표준에서 가져온다. 2026년 7월 제1부와 제2부 3.2판이 나왔다.

메타모델의 뼈대는 세 층이다. 맨 위 AAS는 자산 하나를 대표하고 전 세계에서 겹치지 않는 식별자(`id`)를 갖는다. AAS 안의 자산 정보(`assetInformation`)는 이 셸이 어떤 실물을 가리키는지 적는다. 실물 전체를 가리키는 전역 자산 ID와, 일련번호처럼 회사마다 쓰는 자산 ID를 함께 둘 수 있다. 자산 종류(`assetKind`)는 '유형(Type)'과 '개체(Instance)'로 나뉜다. 모터 모델 M-2207 전체는 유형이고, 일련번호 SN-0001 모터 한 개는 개체다. 그 아래 서브모델이 실제 데이터를 담는다.

세 층을 표로 정리하면 다음과 같다.

| 층 | 담는 것 | 드론 공장 예 |
| --- | --- | --- |
| AAS(셸) | 자산 하나의 대표. 전역 식별자, 자산 정보, 서브모델 참조 목록 | 모터 SN-0001의 AAS |
| 서브모델 | 용도별 데이터 묶음. 자체 식별자와 시맨틱 ID를 갖는다 | 명판, 기술 사양, 인계 문서 |
| 서브모델 요소 | 값 하나(Property), 묶음(Collection), 목록(List), 파일(File), 실행 가능한 기능(Operation), 다른 요소와의 관계 등 | 제조사 이름, 최대 추력, 사양서 PDF |

AAS 파일은 JSON·XML·RDF로 직렬화하고, 첨부 파일까지 한 꾸러미로 묶을 때는 AASX라는 패키지 형식을 쓴다. 공급사가 부품과 함께 AASX 파일을 넘기면 받는 쪽은 그 파일을 자기 AAS 서버에 올려 같은 API로 읽는다.

## 3. IDTA 02006 디지털 명판과 02003 기술 사양, 서브모델 템플릿의 역할

서브모델은 누가 만들어도 되지만, 같은 용도에 회사마다 다른 서브모델을 만들면 AAS를 쓰는 의미가 줄어든다. 그래서 IDTA는 회원사 작업반을 꾸려 용도별 서브모델 템플릿을 표준으로 낸다. 템플릿은 어떤 항목이 들어가고, 각 항목의 이름(`idShort`)과 자료형, 필수 여부, 시맨틱 ID가 무엇인지 정한다. IDTA 공식 저장소(admin-shell-io/submodel-templates)에 판별 폴더로 공개돼 있다.

1절의 두 문제에 맞춰 보면 템플릿마다 맡는 몫이 갈린다. 명판과 기술 사양은 설비와 부품마다 제각각이던 항목 이름과 단위를 같은 틀에 맞춘다. 인계 문서는 PDF와 이메일로 흩어지던 사양서와 인증서를 자산 곁에 붙인다. 부품 구성은 완성된 드론에 어느 부품이 들어갔는지를 MES 작업 기록 대신 AAS 안에 남긴다.

드론 공장 설계에 쓸 네 템플릿은 다음과 같다. 판 번호는 IDTA 문서와 공식 저장소 기준이다.

| 템플릿 | 담는 것 | 판 |
| --- | --- | --- |
| IDTA 02006 Digital Nameplate | 제조사, 제품명, 일련번호, 제조 연도, 인증 표시 등 명판 정보 | 3.0(2024-11), 3.0.1 버그 수정(2025-10) |
| IDTA 02003 Technical Data | 제품 분류와 기술 사양 항목을 담는 공통 틀 | 2.0 계열(저장소 2.0.4) |
| IDTA 02004 Handover Documentation | 사용 설명서·인증서 같은 인계 문서. VDI 2770 제1부 기반 | 2.0(2025-06) |
| IDTA 02011 Hierarchical Structures enabling Bills of Material | 자산 사이의 부품 구성(자재명세서) 관계 | 1.1(2024-06) |

항목의 뜻은 시맨틱 ID가 정한다. 시맨틱 ID는 국제 제품 분류 사전인 ECLASS나 IEC 공통 데이터 사전(CDD)의 식별자, 또는 IDTA가 정한 URI다. 예를 들어 명판의 제조사 이름 항목은 ECLASS 식별자 `0173-1#02-AAO677#002`를 시맨틱 ID로 쓴다. 한 회사가 이 항목을 `ManufacturerName`, 다른 회사가 `Hersteller`라고 이름 붙여도 시맨틱 ID가 같으면 소프트웨어는 같은 뜻으로 처리한다. 1절의 `RunTime`과 `op_hours`가 따로 노는 문제를 AAS는 이 장치로 푼다.

템플릿에 없는 항목은 직접 정의한다. 드론 모터의 최대 추력처럼 공용 사전에 맞는 식별자가 없으면 회사가 소유한 URI(예: `https://example.com/ids/cd/MaxThrust`)로 개념 설명(Concept Description)을 만들고 그 URI를 시맨틱 ID로 쓴다. 이렇게 만든 항목은 회사 안에서는 통하지만, 다른 회사가 알아보려면 개념 설명을 함께 넘겨야 한다.

## 4. AAS 레지스트리·리포지토리·디스커버리, 셸을 찾고 저장하는 세 서비스

AAS 데이터를 어디에 두고 어떻게 찾는지는 IDTA 제2부 API 규격이 정한다. 리포지토리(repository)는 AAS와 서브모델의 실제 내용을 저장하고 돌려준다. 레지스트리(registry)는 내용 대신 기술자(descriptor)를 둔다. 기술자에는 어떤 AAS나 서브모델이 어느 주소(엔드포인트)에 있는지가 적혀 있다. 디스커버리(discovery)는 일련번호 같은 자산 ID를 받아 그 자산의 AAS 식별자를 돌려준다.

드론 공장에서 조회는 이 순서로 흐른다. 작업자가 모터에 붙은 일련번호 SN-0001을 찍으면 디스커버리가 AAS 식별자를 돌려준다. 레지스트리가 그 AAS와 서브모델이 있는 리포지토리 주소를 알려 주고, 리포지토리가 명판과 기술 사양을 돌려준다. 모터 공급사가 자기 서버에 리포지토리를 두고 드론 공장은 레지스트리에 주소만 올려도 같은 순서로 읽힌다. 리포지토리를 회사마다 나눠 둘 수 있어, 데이터를 한곳에 모으지 않고도 조회 방식은 하나로 남는다.

아래 표에서 리포지토리가 두 줄인 것은 규격이 AAS 리포지토리와 서브모델 리포지토리를 따로 정하기 때문이다. 셸 본문과 서브모델을 서로 다른 서버에 둘 수 있고, 5절에서 다룰 BaSyx의 AAS 환경은 둘을 한 서버에 합친 구성이다.

세 서비스가 제2부 API에서 쓰는 대표 경로는 다음과 같다.

| 서비스 | 대표 경로 | 돌려주는 것 |
| --- | --- | --- |
| AAS 리포지토리 | `GET /shells/{aasId}` | AAS 본문과 서브모델 참조 목록 |
| 서브모델 리포지토리 | `GET /submodels/{smId}/$value` | 서브모델 값만 담은 가벼운 JSON |
| AAS·서브모델 레지스트리 | `GET /shell-descriptors`, `GET /submodel-descriptors` | 식별자와 엔드포인트 주소 |
| 디스커버리 | `GET /lookup/shells?assetIds=…` | 자산 ID에 맞는 AAS 식별자 |

경로 안의 AAS·서브모델 식별자는 URL에 그대로 넣지 않고 base64url(RFC 4648의 URL 안전 문자 집합)로 인코딩한다. 식별자가 `https://…`처럼 슬래시를 포함한 URI인 경우가 많기 때문이다. 서브모델 안 요소의 경로(`idShortPath`)는 base64url 대신 일반 URL 인코딩을 쓴다. 처음 API를 부를 때 가장 자주 틀리는 자리다.

## 5. Eclipse BaSyx v2, Docker Compose로 띄우는 AAS 서버 모음

Eclipse BaSyx는 이클립스 재단 아래에서 개발되는 AAS 오픈소스 구현체다. 자바 서버 SDK 저장소(eclipse-basyx/basyx-java-server-sdk)에 따르면 v2는 AAS 리포지토리, 서브모델 리포지토리, 개념 설명 리포지토리, 이 셋을 한 서버에 합친 AAS 환경(AAS Environment), AAS 레지스트리, 서브모델 레지스트리, AAS 디스커버리, AASX 파일 서버를 제공한다. 저장소는 라이선스를 MIT로 밝히고, 저장 방식으로 메모리와 MongoDB를, 연동 기능으로 MQTT를 든다. 1.x 판의 라이선스는 EPL이었다. 같은 프로젝트에 파이썬 SDK와 Go 서버, Vue.js로 만든 AAS 웹 화면(AAS Web UI)도 있다.

BaSyx 위키와 2026년 12월 공개된 실습 안내(iotdigitaltwinplm.com)의 Docker Compose 예제는 서비스 다섯 개를 다음 포트에 올린다. 컨테이너 안에서 레지스트리는 8080, AAS 환경과 디스커버리는 8081을 쓰고, 호스트 포트만 달리 잇는다. 레지스트리 포트는 예제마다 8080·8082·8083으로 갈리므로 웹 화면 설정과 맞춰야 한다.

| 서비스 | Docker 이미지 | 호스트 포트(예) |
| --- | --- | --- |
| AAS 환경(셸·서브모델·개념 설명 리포지토리) | `eclipsebasyx/aas-environment` | 8081 |
| AAS 레지스트리 | `eclipsebasyx/aas-registry-log-mongodb` 또는 `-log-mem` | 8082 |
| 서브모델 레지스트리 | `eclipsebasyx/submodel-registry-log-mongodb` | 8083 |
| AAS 디스커버리 | `eclipsebasyx/aas-discovery` | 8084 |
| AAS Web UI | `eclipsebasyx/aas-gui` | 3000 |

설정에서 빠뜨리기 쉬운 항목이 두 가지다. 첫째, AAS 환경 설정에 `basyx.aasrepository.feature.registryintegration`과 `basyx.submodelrepository.feature.registryintegration`을 레지스트리 주소로 적으면 리포지토리에 AAS를 올릴 때 레지스트리 기술자가 자동으로 생긴다. 디스커버리는 자동으로 채워지지 않아, 자산 ID와 AAS 식별자의 짝을 따로 등록해야 한다. 둘째, 웹 화면이 브라우저에서 서버를 부르므로 AAS 환경의 `basyx.cors.allowed-origins`에 웹 화면 주소(예: `http://localhost:3000`)를 넣어야 한다.

서버가 뜨면 AAS Web UI에서 바로 AAS를 만든다. BaSyx 위키에 따르면 웹 화면의 AAS 편집기(AAS Editor)는 AAS 목록 메뉴의 'Create AAS'로 셸을 새로 만들고, 트리 화면에서 서브모델과 서브모델 요소를 더하고 고치고 지운다. 공급사가 준 AASX 파일은 AAS 환경의 `POST /upload`로 올린다.

판 차이는 확인하고 써야 한다. 위 실습 안내에 따르면 2026년 11월 23일 나온 BaSyx 자바 v2 이미지 `2.0.0-milestone-17`은 AAS API 서비스 프로필을 3.0으로 알린다. IDTA 규격 최신판은 3.2이므로, 3.2에만 있는 기능을 쓰기 전에 서버의 `/description` 응답을 먼저 본다. 같은 안내는 `SNAPSHOT` 태그 대신 정확한 마일스톤 판을 고정해 쓰라고 권한다.

## 6. 가상 드론 공장 AAS 설계, 자산 목록에서 부품 구성까지 4단계

1절의 가상 드론 공장에 AAS를 붙인다. 드론을 다루는 공식 BaSyx 데모는 확인되지 않았고, 아래 설계는 2~5절의 규격과 템플릿을 한 흐름에 놓기 위해 꾸민 예시다. 식별자는 예시 도메인 `example.com`을 쓴다.

### 6.1. 1단계: 자산 목록과 식별자 규칙

먼저 AAS를 붙일 자산을 센다. 드론 한 대에는 부품 개체 7개(프레임 1, 모터 4, 배터리 1, 비행제어기 1)와 완제품 1개가 있고, 라인에는 설비 3대가 있다. 부품 모델마다 유형 AAS를 하나씩 두고, 생산되는 낱개마다 개체 AAS를 둔다. 식별자 규칙은 처음에 정해 두고 바꾸지 않는다. 예를 들어 모터 개체 AAS는 `https://example.com/ids/aas/motor/SN-0001`, 그 명판 서브모델은 `https://example.com/ids/sm/motor/SN-0001/nameplate`로 짓는다. 식별자를 나중에 바꾸면 다른 AAS에 적어 둔 참조가 모두 끊긴다.

### 6.2. 2단계: 자산별 서브모델 고르기

자산마다 어떤 서브모델을 둘지 정한다. 원칙은 IDTA 템플릿이 있으면 템플릿을 쓰고, 없을 때만 직접 만드는 것이다. 드론 공장 예시의 배정은 다음과 같다.

| 자산 | 표준 템플릿 | 직접 만드는 서브모델(예) |
| --- | --- | --- |
| 모터(개체 4) | 명판(02006), 기술 사양(02003), 인계 문서(02004) | 장착 시 토크 기록 |
| 배터리 팩 | 명판, 기술 사양, 인계 문서(안전 인증서) | 검사기 측정 결과(전압·내부 저항) |
| 프레임·비행제어기 | 명판, 기술 사양 | 펌웨어 판(비행제어기) |
| 설비 3대 | 명판, 인계 문서(설명서) | 운전 상태(가동 여부·누적 가동 시간), 작업 시작 기능(Operation) |
| 완제품 드론 | 명판, 부품 구성(02011) | 출하 비행 시험 결과 |

직접 만든 서브모델의 항목도 시맨틱 ID를 갖는다. 아래는 모터 기술 사양에 넣은 최대 추력 항목을 AAS JSON으로 적은 예다. 값 1,250g은 예시이고, 시맨틱 ID는 3절처럼 회사 URI로 만든 개념 설명을 가리킨다.

```
{
  "modelType": "Property",
  "idShort": "MaxThrust",
  "valueType": "xs:double",
  "value": "1250",
  "semanticId": {
    "type": "ExternalReference",
    "keys": [
      { "type": "GlobalReference",
        "value": "https://example.com/ids/cd/MaxThrust" }
    ]
  }
}
```

단위는 값에 붙이지 않고 개념 설명에 적는다. 같은 시맨틱 ID를 쓰는 모든 AAS가 같은 단위(그램)를 따른다는 약속이 생긴다.

### 6.3. 3단계: 완제품 AAS가 부품 AAS를 가리키게 하기

완성된 드론 한 대의 AAS에 IDTA 02011 부품 구성 서브모델을 넣는다. 이 템플릿은 진입점(EntryNode) 아래에 부품 노드를 두고, 노드 사이를 '부품을 가진다(HasPart)'와 '~의 부품이다(IsPartOf)' 관계로 잇는다. 'SameAs' 관계는 부품 노드를 그 부품 자신의 AAS 안에 있는 구성 서브모델과 연결한다. IDTA 질의응답 문서는 이 관계가 AAS 사이가 아니라 자산 사이의 관계라고 설명한다.

드론 DR-0001의 구성 서브모델에는 프레임, 모터 SN-0001~0004, 배터리, 비행제어기 노드 7개가 HasPart로 달린다. 각 노드는 부품의 전역 자산 ID를 갖고 있어, 소프트웨어가 디스커버리와 레지스트리를 거쳐 각 부품의 명판과 인계 문서까지 따라간다. 드론 한 대에서 시작해 어느 공급사의 어느 일련번호 모터가 들어갔는지를 API 호출 몇 번으로 찾는다. 1절의 흩어진 부품 이력 문제를 AAS는 이 구조로 푼다.

완제품과 부품, 설비 AAS와 세 서비스의 관계를 그림으로 그리면 다음과 같다.

*▲ 가상 드론 공장의 AAS 구성. 회사 이름·일련번호는 예시이며 실재하는 BaSyx 데모를 옮긴 것이 아니다 | 페블러스 원본 도식*

### 6.4. 4단계: 설비 AAS에 운전 데이터와 기능 잇기

마지막으로 설비 AAS에 살아 있는 데이터를 잇는다. 명판과 설명서는 한 번 적으면 거의 바뀌지 않지만, 가동 여부와 누적 가동 시간은 초 단위로 바뀐다. 설비가 OPC UA나 MQTT로 내보내는 값을 AAS 운전 상태 서브모델의 항목에 주기적으로 써 넣는 연결 장치가 필요하다. BaSyx 프로젝트에는 이 역할을 맡는 데이터 브리지(DataBridge) 구성 요소가 있고, 자바 서버 SDK는 서브모델 값을 바깥 장치에서 받아 오는 청사진(Type 2·Type 3 Submodel blueprint)을 함께 둔다.

설비가 할 수 있는 일은 Operation 요소로 드러낸다. 모터 장착 로봇 AAS에 입력값(드론 일련번호)을 받아 장착 작업을 시작하는 Operation을 두면, MES는 B사 전용 API를 몰라도 AAS API로 작업을 건다. 세 설비가 모두 이렇게 되면, 네 번째 설비가 들어올 때 MES 쪽에서 할 일은 새 설비 AAS를 레지스트리에서 찾아 같은 경로로 부르는 것뿐이다. 설비 공급사가 명판·운전 상태·작업 기능 서브모델을 갖춘 AAS를 설비와 함께 넘겨야 이 구조가 선다.

## 7. UAV 생산 라인 MBD-AAS 연구와 Virtual-Factory·배터리 여권 사례

드론 생산 라인에 AAS를 적용한 연구가 있다. 루취안보(Quanbo Lu)·리메이(Mei Li)·주둥(Dong Zhu)은 2025년 1월 International Journal of Computer Integrated Manufacturing 38권 11호(1560~1576쪽)에 모델 기반 정의(MBD) 보조 AAS, 곧 MBD-AAS를 제안하는 논문을 냈다. 초록에 따르면 설비 사이의 상호운용성 부족이 스마트 생산 라인의 재구성을 늦추는 문제를 다뤘다. 설계 도면 정보를 담은 3D 모델(MBD)로 AAS 구성을 단순화해 설비를 꽂으면 바로 쓰는 방식을 지원한다는 것이 제안의 요지다. 연구진은 무인항공기(UAV) 생산 라인 설계 사례로 방법을 시험했고, AAS 상호운용성이 나아지고 설계 시간이 줄었다고 보고했다. 본문이 유료라 단축 폭 같은 수치는 확인하지 못했다.

BaSyx로 가상 공장 전체를 돌리는 공개 프로젝트도 있다. GitHub 사용자 aaronzi의 Virtual-Factory는 훈련·교육·AI 에이전트 연구용 3D 가상 공장이다. 저장소 설명에 따르면 제품은 드론이 아니라 ISO 15552 공압 실린더다. 컨베이어가 실린더를 옮기고, 색 센서가 빨간 보호 캡을 확인하고, UR5e 로봇이 양품과 불량을 나눈다. 설비·제품 유형·작업물마다 IDTA 서브모델 템플릿으로 만든 AAS가 있다. 3D 환경은 Godot 4.7, 데이터 통로는 MQTT, AAS 서버는 BaSyx Go, 작업 흐름은 BPMN이며, 라이선스는 Apache-2.0이다. 6절의 설계를 실제로 돌려 보려는 독자에게 가장 가까운 공개 예제다.

산업 적용은 배터리에서 먼저 나타난다. IDTA와 자동차 데이터 연합 Catena-X는 2026년 2월 디지털 배터리 여권 사용 사례 지침을 냈다. 이 지침은 배터리 여권을 AAS 위에 짜고, 디지털 명판(02006) 3.0, 인계 문서(02004) 2.0, 제품 탄소 발자국(02023) 1.0 템플릿을 바탕으로 삼는다. 유럽연합 배터리 규정이 요구하는 배터리 여권을 AAS 서브모델로 채우는 방식이다. 드론 공장 예시의 배터리 AAS도 같은 템플릿을 쓰므로, 나중에 여권 항목을 더할 때 구조를 바꾸지 않아도 된다.

## 8. 페블러스 관심의 이유: AAS 안에 담기는 값의 품질

AAS는 데이터의 형식과 뜻, 찾는 방법을 맞춘다. 그 안에 든 값이 맞는지는 AAS가 정하지 않는다. 모터 명판 서브모델의 최대 추력이 사양서와 다르게 입력되거나, 배터리 검사기의 측정값이 센서 교정 오류로 틀려도 AAS API는 그 값을 같은 형식으로 정확하게 돌려준다. 표준 API로 잘 읽힌다는 사실이 값이 믿을 만하다는 근거로 오해되기 쉽다.

페블러스는 AI 학습·운영용 데이터의 품질을 진단하는 일을 한다. 피지컬 AI가 공장 설비와 부품 데이터를 학습 재료로 쓰기 시작하면, AAS 서브모델은 그 데이터가 들어오는 주요 입구가 된다. 시맨틱 ID가 같은 항목끼리 값의 분포를 비교하거나, 부품 구성 서브모델의 HasPart 관계가 실제 생산 기록과 맞는지 확인하는 검사는 표준 구조가 있어야 자동화할 수 있다. AAS가 형식을 맞춰 둔 자리에서 값의 정확성·최신성·완전성을 따로 확인하는 일이 페블러스가 이 표준을 지켜보는 이유다.

## 참고문헌

### 표준·규격

- 1.IEC. (2023-12). "[IEC 63278-1:2023 Asset Administration Shell for industrial applications – Part 1: Asset Administration Shell structure](https://standards.iteh.ai/catalog/standards/iec/5795e2c4-f0b7-4d62-ba93-8b2f9216543d/iec-63278-1-2023)." IEC TC 65.
- 2.IDTA. (2023-06). "[Specification of the Asset Administration Shell – Part 1: Metamodel (IDTA-01001-3-0)](https://industrialdigitaltwin.org/wp-content/uploads/2023/06/IDTA-01001-3-0_SpecificationAssetAdministrationShell_Part1_Metamodel.pdf)." Industrial Digital Twin Association.
- 3.IDTA. (2025-10). "[IDTA 02006-3-0-1 Digital Nameplate for Industrial Equipment](https://industrialdigitaltwin.org/wp-content/uploads/2025/10/IDTA-02006-3-0-1_Submodel_Digital-Nameplate.pdf)."
- 4.IDTA. (2025-06). "[IDTA 02004-2-0 Handover Documentation](https://industrialdigitaltwin.org/en/wp-content/uploads/sites/2/2025/07/IDTA-02004-2-0_Submodel_Handover-Documentation.pdf)."
- 5.IDTA. (2024-06). "[IDTA 02011-1-1 Hierarchical Structures enabling Bills of Material](https://industrialdigitaltwin.org/wp-content/uploads/2024/06/IDTA-02011-1-1_Submodel_HierarchicalStructuresEnablingBoM.pdf)."
- 6.IDTA. "[admin-shell-io/submodel-templates](https://github.com/admin-shell-io/submodel-templates)." GitHub. IDTA 02003 Technical Data 등 공개 템플릿 목록, 2027-01-02 확인.
- 7.IDTA·Catena-X. (2026-02). "[Digital Battery Passport – Use Case Guideline of the AAS](https://industrialdigitaltwin.org/wp-content/uploads/2026/02/IDTA_Catena-X_Guideline_Digital_Battery_Passport.pdf)."

### 오픈소스·공식 문서

- 8.Eclipse BaSyx. "[eclipse-basyx/basyx-java-server-sdk](https://github.com/eclipse-basyx/basyx-java-server-sdk)." GitHub. MIT License, 2027-01-02 확인.
- 9.Eclipse BaSyx. "[AAS Environment](https://wiki.basyx.org/en/latest/content/user_documentation/basyx_components/v2/aas_environment/index.html)." BaSyx Wiki.
- 10.Eclipse BaSyx. "[AAS Web UI](https://wiki.basyx.org/en/latest/content/user_documentation/basyx_components/web_ui/index.html)." BaSyx Wiki.
- 11.aaronzi. "[Virtual-Factory: Virtual Factory Simulation Environment for AAS and Agents](https://github.com/aaronzi/Virtual-Factory)." GitHub. Apache-2.0, 2027-01-02 확인.

### 학술·실습 자료

- 12.Lu, Q., Li, M., & Zhu, D. (2025). "[Model-based definition-assisted asset administration shell as enabler for smart production line](https://doi.org/10.1080/0951192X.2025.2452602)." International Journal of Computer Integrated Manufacturing, 38(11), 1560–1576.
- 13.IoT Digital Twin PLM. (2026-12). "[Asset Administration Shell Tutorial with Eclipse BaSyx](https://iotdigitaltwinplm.com/asset-administration-shell-basyx-tutorial-2026/)." iotdigitaltwinplm.com.
