# SNS 홍보 글: FLUX.1-Fill 합성 이미지 증강, 데이터셋 넷은 상승·둘은 하락

> 소스: blog/flux-fill-synthetic-augmentation-object-detection/ko/index.html
> 생성일: 2026-11-30
> URL (KO): https://blog.pebblous.ai/blog/flux-fill-synthetic-augmentation-object-detection/ko/
> URL (EN): https://blog.pebblous.ai/blog/flux-fill-synthetic-augmentation-object-detection/en/
> 규격: sns-write v2 (회사형 · 링크드인·페이스북 공용)

---

## LinkedIn · Facebook (KO)

FLUX.1-Fill로 만든 합성 이미지를 물체 검출 데이터셋 여섯 곳에 더했더니, 네 곳은 성능이 오르고 두 곳은 내렸다.

11월 23일 arXiv에 공개된 펠릭스·데반·벤투라의 프리프린트(동료 심사 전) 결과다. 연구진은 FLUX.1-Fill에 클래스별 LoRA를 붙여 실제 사진 속 물체 자리만 새로 그렸다. 실제 사진 200장에 이 이미지를 더해 YOLOv7을 학습시키자 MRI 데이터셋의 mAP@50:95는 10.18점 올랐고 도로 교통 데이터셋은 2.79점 내렸다.

품질이 낮은 이미지를 생성 뒤에 걸러 내는 단계는 18번 비교 중 7번만 성능을 올렸다. FID·KID·LPIPS 등 화질 지표 다섯 가지도 검출 성능의 변화를 따라가지 못했다. 합성 이미지가 진짜처럼 보인다는 것이 학습 데이터로서의 쓸모를 말해 주지 않았다는 뜻이다.

다만 합성 이미지 대신 실제 사진을 같은 수만큼 더한 비교 조건은 논문에 없다. 합성 이미지 50장이 실제 사진 몇 장의 값을 하는지는 이 실험으로 알 수 없다.

▶ 전문: https://blog.pebblous.ai/blog/flux-fill-synthetic-augmentation-object-detection/ko/
#합성데이터 #물체검출 #데이터증강 #FLUX #페블러스

---

## LinkedIn · Facebook (EN)

Synthetic images from FLUX.1-Fill improved object detection on four of six data-scarce datasets and made it worse on the other two, according to a new preprint.

João Félix, Atabak Dehban and Rodrigo Ventura posted the paper to arXiv on November 23; it has not been peer reviewed. They fitted FLUX.1-Fill with a separate LoRA for each class and repainted only the objects inside real photos, so boxes and labels carried over. Added to 200 real training photos for a YOLOv7 detector, the images lifted test mAP@50:95 on an MRI dataset by 10.18 points and cut it on a road traffic dataset by 2.79.

Filtering out weak images after generation helped in only 7 of 18 comparisons. Five image quality metrics, including FID, KID and LPIPS, failed to track the change in detection performance. In this experiment, images that looked closer to real ones were no more useful as training data.

The paper has no condition that adds the same number of real photos instead, so it cannot say how many real images 50 synthetic ones are worth. Its seed spread on one dataset was also larger than the mean gain.

▶ Read: https://blog.pebblous.ai/blog/flux-fill-synthetic-augmentation-object-detection/en/
#SyntheticData #ObjectDetection #DataAugmentation #FLUX #Pebblous
