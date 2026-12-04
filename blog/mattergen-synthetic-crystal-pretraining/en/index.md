---
title: MatterGen and Other Synthetic Crystals Improve Materials Property Prediction on All Seven Tasks
subtitle: Three computer-made crystal sources all helped; none won every task
date: 2026-12-03
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# MatterGen and Other Synthetic Crystals Improve Materials Property Prediction on All Seven Tasks

_Three computer-made crystal sources all helped; none won every task_

## Executive Summary

> [!callout]
> Pretraining a materials property model only on computer-generated crystal structures makes it more accurate than a model that starts from scratch, according to a new paper. Aamod Varma, Shuyi Jia and Victor Fung of the Georgia Institute of Technology posted the work to arXiv (2611.22140) on November 17. They built crystal structures three ways: by sampling MatterGen, Microsoft Research's crystal generation model; by perturb-and-relax, which shakes up known structures and lets them settle again; and by protostructure enumeration, which lays out structural skeletons from symmetry rules. To settle the structures they used MACE-MP, a machine-learned interatomic potential, instead of costly quantum-mechanical DFT calculations. The paper was accepted to the NeurIPS 2026 AI4Mat workshop.

> Pretraining the graph neural network Orb-v2 on 20,000 structures from each source cut test error below random initialization on all seven MatBench property tasks. Averaged over the seven tasks, MatterGen reduced error by 31.8%, the closest of the three to the 32.7% from 20,000 real Materials Project structures (MP-20k). The winning source changed from task to task. Among the synthetic sources, perturb-and-relax was best on dielectric and perovskites, protostructures on phonons, and MatterGen on exfoliation energy (jdft2d).

> Scaling protostructures up to 165,000 gave lower error than MP-20k on seven of eight tasks. That comparison comes with a catch. Pretraining was fixed at 400 epochs, so the 165k run processed 8.25 times as many structures as the 20k run, and the authors themselves describe the gain as a mix of more data and more compute. The only comparison against an equal amount of real data is at the 20k scale. Sections 1 to 6 report what we checked against the paper's text and tables; Section 7 is Pebblous's interpretation.

### Key Numbers

The first two cards show how useful the synthetic structures were; the last two are conditions for reading that result. 31.8% and 7/8 come from the paper's Tables 2 and 3, 8.25× from the authors' limitations section, and 13.2 minutes from the computational cost section.

Source: [Synthetic Crystal Data Generation for Diffusion Pretraining in Material Property Prediction](https://arxiv.org/abs/2611.22140) (arXiv 2611.22140).

<!-- stat-card -->
**31.8%** — Average error reduction from 20k MatterGen structures — Vs. random init, mean of 7 tasks. Real MP-20k: 32.7%

<!-- stat-card -->
**7/8 tasks** — Where 165k protostructures beat MP-20k — Only jdft2d lagged, 21.716 vs. 21.288

<!-- stat-card -->
**8.25×** — Structure presentations in the 165k run — Vs. the 20k run. Same 400 epochs, so compute grew too

<!-- stat-card -->
**13.2 min** — Time for MatterGen to make 100 structures — One A40 GPU. Protostructures 39.4 min, perturb-and-relax 66.4 min

## Varma's Team Builds Three Synthetic Crystal Sources With MACE Instead of DFT

The team's target was the data supply for diffusion pretraining. In this approach, noise is added to the atomic coordinates in a crystal and the model learns to predict that noise, which pretrains a graph neural network without quantum-mechanical labels such as energies or forces. No labels are needed, but the inputs are demanding: the structures have to sit near local minima of the potential energy surface, that is, in stable configurations. The paper says such structures have mostly come from relaxing already-known compounds with DFT, and that this cost has limited the size and diversity of pretraining data. It also points out that databases such as the Materials Project lean toward compounds that have already been explored.

The researchers built three generation paths that do not run DFT on each new structure. The two paths that need relaxation use the MACE-MP large machine-learned interatomic potential, with the FIRE algorithm optimizing atomic positions and the lattice together for up to 5,000 steps. Structures that did not converge were discarded.

| Method | How structures are made | Relaxation and filtering |
| --- | --- | --- |
| Perturb-and-relax | Randomly alters the composition, atomic coordinates (Gaussian, standard deviation 1) and lattice of 30,000 Materials Project structures | Relaxed with MACE-MP, then filtered down to 20,000 |
| MatterGen sampling | Unconditional sampling from Microsoft Research's diffusion model `mattergen_base`, default settings, batch size 64 | Used as is, with no extra relaxation, filtering or deduplication |
| Protostructure enumeration | Builds symmetry-constrained labels, draws lattice and Wyckoff parameters by Latin hypercube sampling, then fills sites with elements below atomic number 90 (noble gases excluded) | L-BFGS-B refinement and MACE-MP relaxation, keeping only structures with 5–60 Å³ per atom and a minimum interatomic distance of at least 1.5 Å; 165,000 collected |

MatterGen is a generative model for inorganic materials that Microsoft researchers published in Nature in 2025. In this paper it is not used to search for new material candidates. It is one of three candidate suppliers of synthetic pretraining data. Because the team applied no post-processing to MatterGen's output, this condition shows what happens when a generative model's structures are used exactly as they come out.

### 1.1. Time per 100 Structures: MatterGen 13.2 Minutes, Perturb-and-Relax 66.4

The team timed how long each method took to produce 100 structures that survive to the final dataset, on a single NVIDIA A40 GPU. MatterGen took 13.20 minutes, protostructures 39.36 minutes and perturb-and-relax 66.36 minutes. Getting those 100 took 100, 158 and 858 attempted candidates respectively. Perturb-and-relax was slowest because many of the perturbed structures failed relaxation or filtering.

The paper does not directly measure the speedup over DFT. The authors cite a separate study in which MACE ran on average 378 times faster than DFT for molecular dynamics of solid electrolytes, but they note that the systems and hardware differ, so they cannot quantify the speedup of their own crystal relaxation pipeline.

## Orb-v2 From Random Weights to Seven MatBench Tasks: Five Conditions at 20k Each

The test model is the graph neural network Orb-v2. Rather than using its released weights, the team initialized Orb-v2 randomly and pretrained it with a per-atom noise prediction head and a diffusion time embedding. Noise went only into atomic coordinates; element types and the lattice were held fixed. Pretraining ran for a fixed 400 epochs (AdamW, learning rate 5×10⁻⁵, batch size 16), and the last checkpoint was used.

The pretraining objective was chosen first, using MP-20k alone. Comparing coordinate denoising, variance-preserving (VP) diffusion and sub-VP diffusion, the two diffusion objectives beat denoising on all three tasks tried: jdft2d, log_gvrh and dielectric. VP and sub-VP were close, and the authors picked VP for training stability. Every later experiment uses VP diffusion.

Each pretrained model was then fully fine-tuned on each MatBench task separately. MatBench is a materials property benchmark released by Alexander Dunn and colleagues in 2020. There are five conditions: a randomly initialized model with no pretraining, 20,000 real DFT-relaxed structures (MP-20k), and 20,000 synthetic structures each from MatterGen, perturb-and-relax and protostructures. All five share the same fine-tuning settings, and each checkpoint was fine-tuned five times, with the mean test mean absolute error (MAE) reported. Evaluation used a single predefined MatBench split, fold 0.

The seven tasks and their targets are listed below, following MatBench's definitions. The paper names `matbench_2d` without saying what it predicts, so that row is left blank.

| Task | Prediction target |
| --- | --- |
| log_gvrh · log_kvrh | Shear and bulk modulus (log scale). The paper groups them as mechanical-property tasks |
| jdft2d | Exfoliation energy, the energy to peel one layer off a layered material (meV/atom) |
| dielectric | Refractive index |
| perovskites | Formation energy of perovskite structures |
| phonons | Frequency of the last peak in the phonon density of states |
| 2d | Not described in the paper |
| mp_gap (Section 4 scaling only) | Band gap |

## At 20k, MatterGen, Perturb-and-Relax and Protostructures All Beat Random Init, With a Different Winner Per Task

In the paper's Table 2, all three synthetic conditions had lower mean MAE than random initialization on all seven tasks. Averaging the per-task error reductions over the seven tasks, the authors report 31.8% for MatterGen, 30.9% for protostructures and 30.4% for perturb-and-relax, against 32.7% for real MP-20k. On average, the three synthetic sources trail real data by one to two percentage points.
