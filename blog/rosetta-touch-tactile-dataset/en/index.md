---
title: Rosetta Touch Tactile Dataset Falls Short on New Units of the Same Sensor
subtitle: IIT pressed 3 sensor types 65,805 times; force readout crossed types
date: 2026-12-08
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Rosetta Touch Tactile Dataset Falls Short on New Units of the Same Sensor

_IIT pressed 3 sensor types 65,805 times; force readout crossed types_

## Executive Summary

> [!callout]
> Researchers at the Italian Institute of Technology (IIT) and Politecnico di Torino have released Rosetta Touch, a tactile dataset described in an [arXiv paper](https://arxiv.org/abs/2611.41552). A force-controlled robot pressed three tactile sensors, DIGIT, GelSight Mini and Daimon, one after another along the same predefined force trajectories. The record spans 65,805 presses across seven sensor units, and every press carries the applied force and the contact location.

> The researchers used the data to train an encoder that places the signals of all three sensors in one shared space. With indenters it had never seen, the encoder estimated normal force (the pressing force) at a coefficient of determination R² of 0.92 to 0.99, and a readout fitted on one sensor scored almost the same on the others. On two other units of the same DIGIT model, however, normal-force R² fell from 0.95 on the training unit to 0.62 and -0.02. The authors write that the encoder appears to have learned the one unit used in training rather than the sensor model.

> The data is not fully public yet. What has been collected so far is available on request, and the full set will go up on GitHub under CC BY 4.0 once collection ends. The authors call the encoder results preliminary, and training used only 9 of the 23 indenters. The paper is a v1 preprint that has not been peer reviewed.

## IIT's Rosetta Touch Presses Three Tactile Sensors With the Same Force

The Rosetta Touch paper appeared as v1 in arXiv's robotics category on November 30. Jingchao Hou is first author, joined by Gabriele M. Caddeo, Pasquale Marra, Francesco Donato, Raffaello Camoriano and Lorenzo Natale. They are affiliated with IIT's Humanoid Sensing and Perception lab in Genoa and with Politecnico di Torino.

DIGIT, GelSight Mini and Daimon are all optical tactile sensors that record how a soft contact surface deforms when pressed. The principle is similar, but the output is not. DIGIT and GelSight Mini store color images of the lit inner side of the contact surface, while Daimon (DM-Tac WM) stores a grid of values giving how far the surface shifted sideways and sank inward, in micrometers. Contact area and frame rate also differ from sensor to sensor. Press the same object with the same force, and the three sensors still produce data that look nothing alike.

Data gathered separately for each sensor makes it hard to compare how one contact shows up on different sensors. When people press sensors by hand, force and position drift a little from press to press. Rosetta Touch removes that variation by having a robot press the same spot with the same force profile.

The procedure is simple. Once an indenter is chosen, the robot presses the same point on each of the three contact surfaces in turn. There are 15 force trajectories generated from a fixed seed, and the same trajectories are replayed unchanged on every sensor. Because the pressing conditions match, any difference left in the three recordings comes from the sensors themselves.
