---
title: Landmine Detection Synthetic Data Can Replace Half the Real Drone Images
subtitle: Renders in half the data cost 2 accuracy points, GAN renders nearly 20
date: 2026-12-21
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Landmine Detection Synthetic Data Can Replace Half the Real Drone Images

_Renders in half the data cost 2 accuracy points, GAN renders nearly 20_

## Executive Summary

> [!callout]
> A drone landmine detector can be trained with half of its real images swapped for synthetic ones and lose only about 2 points of accuracy, according to a new experiment. Researchers at George Mason University in the US trained two detection models, YOLOv11 and RF-DETR, on 16 training sets with different real-to-synthetic ratios, producing 32 models, and tested every one of them on the same 1,320 real images. They made the synthetic images in three ways: renders drawn in the 3D tool Blender, real photos restyled by an image-translation GAN, and Blender renders restyled by that same GAN.

> How the synthetic images were made decided how much a half swap cost. Replacing half the real data with Blender renders or GAN-restyled real photos cost 1.7 to 2.6 points of accuracy (mAP@0.5). Replacing it with GAN-restyled Blender renders cost 17.3 to 19.9 points. The authors attribute the gap to two generation steps standing between that route and a real sensor, each adding its own distribution shift. None of the size-matched training sets beat training on real images alone.

> On a pooled set of about 43,000 images, all the real data plus every synthetic image, YOLOv11 rose from 71.4% to 76.3% while RF-DETR fell from 73.1% to 69.8%. The paper has no comparison that adds the same amount of real data instead. The synthetic images were generated at 256×256, below the 640×512 of the real camera frames, and no synthetic route brought detection of the small anti-personnel mines up to the real-only level.

## George Mason Team Builds 16 Landmine Training Sets From Three Synthetic Routes

Six researchers from the Department of Geography and Geoinformation Science at George Mason University tested how far synthetic images can stand in for real landmine imagery in a paper posted to arXiv in November 2026, "Synthetic-to-Real Imagery Substitution and Augmentation for Multispectral Landmine Detection" (arXiv:2611.40200). Citing International Committee of the Red Cross figures, the paper states that landmines and explosive remnants of war killed or injured 6,279 people in 2024, 90% of them civilians. The authors give their motivation as a chronic shortage of real training imagery: minefields are unsafe to access, and controlled data collection is expensive.

The real images come from AMLID, a landmine imagery dataset the same group released in December 2025. AMLID holds 12,078 drone images of 21 mine types, built by blending color (RGB) and long-wave infrared (LWIR) thermal frames at 11 thermal shares from 0% to 100% in steps of 10%. It covers four altitudes (5, 10, 15 and 20 m), two seasons (January and May) and three times of day.

The first synthetic route is Blender rendering. The researchers scattered 3D models of 12 anti-tank and 9 anti-personnel mines across flat ground mixing grass and soil, set the sun angle for each time of day, and rendered the scenes from 5, 10, 15 and 20 m. According to the paper, the vision-language model Claude Opus 5, connected through an MCP server, helped compose the scenes, and it did not create or edit any of the annotations. The thermal channel was not produced by a heat simulation; it approximates apparent temperature from surface geometry, per-material thermal properties and shadows. Mine materials were limited to three: painted metal, bare metal and plastic.

The second and third routes share one image-translation model. The researchers trained CycleGAN, which changes the look of one image domain into another without paired examples, and applied it to every real AMLID image (GAN-Real) and to every Blender render (GAN-Blender). GAN-Real keeps the real scene content and changes only its appearance toward the synthetic side. The paper reports that after GAN refinement the distance between the brightness, color and edge distributions and those of real imagery (Earth Mover's distance) fell from 31.95 to 5.74.

There are 16 training sets. Sets 1 through 15 are all fixed at 10,756 images and differ only in composition: one real-only set, three single-route synthetic sets, nine sets putting each route at 30%, 50% or 70% synthetic, one set mixing the four sources at 25% each, and one set with no real data that splits the three synthetic routes into thirds. Set 16 pools all real and synthetic images, about 43,000 in total. The researchers trained YOLOv11 and RF-DETR for 50 epochs on each set, giving 32 models. Labels were merged into two classes, anti-tank (AT) and anti-personnel (AP), because the synthetic annotations did not separate metal from plastic.

## All 32 Models Face the Same 1,320 Real AMLID Images Across 264 Conditions

Every model was evaluated on 1,320 real images from AMLID's altitude test folder. None of these images appear in any training or validation set, and the test set contains no synthetic images. The test images span 264 conditions combining season, time of day, altitude and thermal share. The researchers computed condition-level scores alongside the overall score and never pooled images with different thermal shares into a single cell.

The researchers also closed a less obvious leak. Because GAN-Real is made by translating real images, the translated copies of the 1,320 test images carry the same scenes and the same mine positions. The researchers removed those copies from the GAN-Real pool before building any training set, and they did not use the test images when training the GAN itself.

The main metric is mAP@0.5, the standard object detection score: a predicted box counts as a hit when it overlaps the ground-truth box by at least half, and precision and recall are combined into a value from 0 to 100. The paper reports anti-tank and anti-personnel scores separately. The authors write that they weight recall heavily because in demining a missed mine is far more dangerous than a false alarm.

## Half the Real Images Replaced, Blender Renders Lose 1.7 Points and GAN-Blender 17.3

On the size-matched training sets, the real-only models scored 73.1 (RF-DETR) and 71.4 (YOLOv11). According to the paper's abstract, replacing half the real images with Blender renders or GAN-Real lowered accuracy by 1.7 to 2.6, and replacing them with GAN-Blender lowered it by 17.3 to 19.9. The abstract attaches a percent sign to these gaps, but the body's figures show they are differences in mAP points. In the body, RF-DETR scored 71.4 on the 50% Blender set and 55.8 on the 50% GAN-Blender set, which sit 1.7 and 17.3 below its 73.1 baseline.

The table below collects the figures from the paper's body and conclusion by training set composition. The two rows given as ranges are values the abstract reports across both models and both routes together. Those two rows and the 70% replacement row are differences from the real-only baseline; every other row is the mAP@0.5 score itself.

| Training set composition | RF-DETR mAP@0.5 | YOLOv11 mAP@0.5 |
| --- | --- | --- |
| Real only (10,756 images) | 73.1 | 71.4 |
| Half replaced with Blender or GAN-Real | −1.7 to −2.6 vs. baseline (range across both models and both routes) |  |
| Half replaced with GAN-Blender | −17.3 to −19.9 vs. baseline (RF-DETR 55.8) |  |
| 70% replaced with synthetic | −3.30 | −7.19 |
| 100% Blender | 36.5 | 23.0 |
| 100% GAN-Real | 54.7 | 32.8 |
| 100% GAN-Blender | 23.0 | 14.1 |
| All real + all synthetic (about 43,000 images) | 69.8 | 76.3 |

▲ Detection accuracy by training set composition. All models were tested on the same 1,320 real images. Source: arXiv:2611.40200, abstract and Sections 4 and 6.

GAN-Blender's losses were already large at 30% synthetic. According to Section 4 of the paper, a 30% GAN-Blender swap cost RF-DETR 17.0 points and YOLOv11 19.4 points, while a 30% Blender swap cost 2.8 and 1.4 points. From 70% synthetic onward, the Blender and GAN-Real routes lost more as well, and with no real images at all every route collapsed. In their conclusion the authors write that training on renders alone leaves half of the RF-DETR baseline and a third of the YOLOv11 baseline.

One result breaks the pattern. RF-DETR trained on the 70% GAN-Blender set scored 70.7, higher than the same route at 30% (56.1) and 50% (55.8). The authors confirmed the value comes from the training run itself rather than from the analysis, and judged it more likely a training artifact than a systematic effect.

The authors read these results as a tolerance band rather than an optimal ratio: with a fixed training set size, up to half can be filled with synthetic data at little cost, and replacing more than 70% is not viable. Prior work in general object detection has reported near full-data performance with only 5% to 20% real data, and the authors state that this did not hold for landmine detection. The reasons they give are that mines are small targets only a few pixels wide in aerial imagery, that the synthetic images are low resolution, and that the thermal channel is a physical measurement carrying the detection signal itself.

## GAN-Styled Blender Renders Stack Two Generation Steps

The three routes sit at different distances from real sensor imagery. A Blender render goes through one step, drawing a virtual scene, and GAN-Real goes through one step, translating a real image. GAN-Blender draws a render and then translates it, so it carries two generation steps. The authors explain that each step introduces its own distribution shift and that only GAN-Blender stacks two of them. The paper notes that the performance order of the three routes matches the number of generation steps between each route and a real sensor.
