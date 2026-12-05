---
title: 로봇 AI Gemini Robotics 2.5, 벤츠 공장 시범 96% 성공
subtitle: 앱트로닉 휴머노이드가 벤츠 생산 라인에서 부품을 차량 순서대로 골라 담는 시범, 실험실 과제 200여 개 성공률도 향상
date: 2026-12-06
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# 로봇 AI Gemini Robotics 2.5, 벤츠 공장 시범 96% 성공

_앱트로닉 휴머노이드가 벤츠 생산 라인에서 부품을 차량 순서대로 골라 담는 시범, 실험실 과제 200여 개 성공률도 향상_

## Executive Summary

> [!callout]
> 구글 딥마인드가 로봇 제어 모델 [Gemini Robotics 2.5](https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/)를 공개했다. 카메라 화면과 말로 된 지시를 받아 로봇의 팔과 손을 움직이는 VLA(시각·언어·행동) 모델로, 앱트로닉의 휴머노이드 Apollo 2와 두 팔 로봇 Franka Duo에서 돌아간다. 딥마인드는 메르세데스-벤츠의 헝가리·독일 생산 라인에서 Apollo 2가 부품을 차량별 순서대로 트레이에 담는 시범을 벌여 성공률 96%를 기록했다고 밝혔다.

> 실험실 시험은 200개가 넘는 과제로 치렀다. 딥마인드는 이전 모델보다 성공률이 과제 유형에 따라 30~100% 높아지고 작업은 20~30% 빨라졌다고 보고했다. 학습에는 실제 시연 데이터와 함께 Gemini 4 Argon이 만든 시뮬레이션 연습이 들어갔다. Argon은 실제 카메라 장면 하나로 디지털 트윈을 만들고, 그 안에서 조건을 바꾼 연습을 수천 번 생성한다.

> 확인이 필요한 점도 있다. 딥마인드는 학습 데이터의 규모와, 실제 시연과 합성 연습의 비율을 공개하지 않았다. 96%가 몇 번의 시도와 며칠의 시범에서 나왔는지도 밝히지 않았고, 시범을 스스로 개념 증명이라고 불렀다. 아르스 테크니카는 모델이 아직 클라우드 서버에서 돌아 동작에 지연이 있고 시연 영상은 2배속이라고 보도했다. 구글과 메르세데스-벤츠는 둘 다 앱트로닉의 투자자다.

## 구글 딥마인드, Gemini Robotics 2.5를 로봇 파트너에 배포

구글 딥마인드는 2026년 11월 10일 공식 블로그에 Gemini Robotics 2.5를 발표했다. 발표문을 쓴 사람은 딥마인드 로보틱스 책임자 캐롤리나 파라다다. 딥마인드는 이 모델을 "지금까지 가장 뛰어난 VLA 모델(our most capable vision-language-action model to date)"이라고 소개했다. VLA는 화면(Vision)과 말(Language)을 받아 행동(Action)을 내는 로봇 모델을 가리킨다.

모델은 일반에 공개되지 않았다. 딥마인드는 로보틱스 파트너들에게 차례로 배포한다고 밝혔다. 독일 AI 매체 디 디코더는 배포 대상으로 애자일 로보츠, 앱트로닉, 메르세데스-벤츠를 꼽았다.

발표문이 내세운 로봇은 두 종류다. 앱트로닉의 휴머노이드 Apollo 2는 손가락 다섯 개에 자유도 22의 SharpaWave 손을 달았다. Franka Duo는 두 손가락 평행 집게를 단 두 팔 로봇이다. 딥마인드는 Gemini Robotics 2.5가 여러 종류의 로봇에서 그대로 작동한다고 적었다.

## Gemini Robotics 2.5의 입력과 출력, 동작 표현 방식은 비공개

딥마인드 발표문에는 Gemini Robotics 2.5가 무엇을 받아 무엇을 내놓는지 세부가 없다. VLA라는 분류와 공개된 시연으로 확인되는 범위는 카메라 화면과 말로 된 지시를 받아 로봇의 팔과 손을 움직인다는 데까지다. 동작을 어떤 형식으로 내는지, 한 번에 몇 초 분량을 계획하는지, 모델 크기가 얼마인지는 공개되지 않았다. 페블러스가 12월 5일까지 찾은 범위에서 2.5판의 기술 보고서는 나오지 않았다.

메르세데스-벤츠 시범에서는 두 모델이 일을 나눴다. 딥마인드에 따르면 Gemini Robotics ER이 작업 흐름을 추적했고, Gemini Robotics 2.5가 손과 팔을 제어했다. 공개된 내용과 공개되지 않은 내용은 다음과 같다.

| 항목 | 공개된 내용 |
| --- | --- |
| 입력 | 카메라 화면, 말로 된 지시 (VLA 분류 기준) |
| 출력 | 로봇 팔과 손의 동작. 동작을 표현하는 형식은 비공개 |
| 로봇 | 앱트로닉 Apollo 2(다섯 손가락, 자유도 22) · Franka Duo(두 손가락 평행 집게) |
| 역할 분담 | Gemini Robotics ER이 작업 흐름 추적, Gemini Robotics 2.5가 손과 팔 제어 |
| 공개되지 않은 것 | 동작 표현 형식, 한 번에 내는 동작 길이, 모델 크기, 학습 데이터 규모 |

▲ Gemini Robotics 2.5의 공개 범위 | 출처: [Google DeepMind](https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/) · [The Decoder](https://the-decoder.com/google-deepminds-gemini-robotics-2-5-scores-96-percent-sorting-metal-parts-in-a-mercedes-benz-assembly-pilot/)

같은 연재에서 다룬 런웨이 Praxis-1은 연구 페이지에 입력 세 가지(지시, 최근 카메라 프레임, 로봇 자세)와 출력 형식(1.6초 분량 동작, 15Hz로 24줄)을 적었다. Gemini Robotics 2.5 발표문에는 이 수준의 구조 설명이 없다.

## Gemini 4 Argon이 만든 합성 연습과 실제 시연, 배합 비율은 비공개

딥마인드에 따르면 Gemini Robotics 2.5의 학습 재료는 두 가지다. 실제 시연 데이터와, 딥마인드의 다른 모델 Gemini 4 Argon이 만든 시뮬레이션 연습이다. Argon은 실제 카메라로 찍은 장면 하나에서 그 장면의 디지털 트윈(가상 복제본)을 만들고, 그 안에서 "수천 번의 다양한 시뮬레이션 연습(thousands of varied, simulated practice runs)"을 생성한다. 딥마인드는 이 연습을 실제 시연과 합쳐 학습에 썼다고 밝혔다. 딥마인드가 내건 효과는 로봇이 처음 보는 장면과 물체에 더 빨리 적응한다는 것이다.
