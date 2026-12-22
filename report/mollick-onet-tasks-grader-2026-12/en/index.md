---
title: Ethan Mollick
subtitle: An AI agent took on computer tasks from 806 US occupations and was judged to need no human fixes on 52% of everyday ones, a rate that falls to 45% when rival AI models do the grading
date: 2026-12-23
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Ethan Mollick

_An AI agent took on computer tasks from 806 US occupations and was judged to need no human fixes on 52% of everyday ones, a rate that falls to 45% when rival AI models do the grading_

As of December 23, 2026. We read the README and sub-documents of the GitHub repository emollick/onet-tasks and Ethan Mollick's blog post directly. The occupation-group breakdown and the per-worker GDPval breakdown are Pebblous's own recounts of the repository's raw files (jobs.csv, gdpval_grades.csv).

## Executive Summary

> [!callout]
> In an experiment overseen by Ethan Mollick of the Wharton School, an AI agent took on the computer work of 806 US occupations and was judged to have finished 52% of everyday assignments with nothing left for a person to fix. The tasks came from O*NET, the US government's occupational database: the study kept the ones that can be done start to finish with a keyboard and mouse, wrote one everyday and one demanding assignment for each, and had Claude Opus 5.6 do the work. The raw material is public in the GitHub repository emollick/onet-tasks, whose author line reads "Claude, overseen by Ethan Mollick."

> The grader that produced the 52% was also Claude. The repository's first results sentence gives a range instead: "Between about 35% and 50% of the everyday assignments needed no more human effort, depending on how strict the grader is." When the same sample went to two judges from other AI companies, the no-fix rate dropped to 45%. The study devotes a whole section to the point ("These numbers probably flatter the AI") and publishes a test in which the same grading rules, applied to work by human professionals, passed only 2%.

> Demanding assignments reached only 11% even under self-grading, and a neutral judge re-reviewing a small sample found none that needed no fixes. Every assignment, output and grading rationale sits in per-occupation folders, so readers can open the tasks from their own job. Anyone repeating the "AI can do half the work" line should say who graded it, and on which sample.

<!-- stat-card -->
**52%** — Everyday tasks, no fixes — Self-graded, 5,324 cases

<!-- stat-card -->
**45%** — Judged by rival models — Same 837 cases; self-graded 54%

<!-- stat-card -->
**11%** — Demanding tasks, no fixes — Self-graded, 5,319 cases

<!-- stat-card -->
**2%** — Human expert work — Same rules, 98 GDPval cases

## Ethan Mollick's O*NET Experiment: 5,327 Tasks for Opus 5.6

Ethan Mollick teaches management at the Wharton School of the University of Pennsylvania and writes about his AI experiments in the newsletter One Useful Thing. On December 21, 2026, in a post titled "Machines I Built in My Sleep," he introduced an experiment called "Computer tasks from every job, done by AI," and the next day he released the assignments, outputs and grading records in the GitHub repository emollick/onet-tasks. The repository credits the work to "Claude, overseen by Ethan Mollick (The Wharton School, University of Pennsylvania)." In the post, Mollick wrote that "Opus did the rest, including the map and a 125-page paper."

The starting point is O*NET 31.0, the occupational information database sponsored by the US Department of Labor. O*NET describes what 923 occupations do in 18,838 task statements. The experiment kept 5,327 tasks (from 806 occupations) judged doable entirely on a computer, and dropped 4,640 tasks that are only partly computer work. For each task it invented two assignments: an everyday one, the kind of thing that comes up on an ordinary day, and a demanding one with traps hidden in the files.

That makes 5,327 × 2 = 10,654 assignments, of which 11 left no result. The 5,324 everyday and 5,319 demanding assignments with results add up to the 10,643 figure in press coverage. Some outlets called these "10,643 tasks," but there are 5,327 tasks; 10,643 counts assignments. The diagram below shows how a task moves from O*NET to a verdict.
