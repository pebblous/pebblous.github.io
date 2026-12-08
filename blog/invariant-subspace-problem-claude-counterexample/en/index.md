---
title: Claude
subtitle: A 3,700-line computer proof passes; people must match it to the paper
date: 2026-12-09
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Claude

_A 3,700-line computer proof passes; people must match it to the paper_

## Executive Summary

> [!callout]
> An internal Claude research model at Anthropic has produced a counterexample to the invariant subspace problem, a long-standing open question in functional analysis. On December 2, Anthropic posted the paper and a Lean 4 formal proof together in its GitHub repository anthropics/formal-math. The paper's theorem states that there is a bounded operator on the Hilbert space ℓ² whose only closed invariant subspaces are {0} and ℓ² itself. If that holds, the answer to the problem is no.

> The roughly 3,700 lines of Lean code pass both Lean's own kernel and nanoda, a second, independently written kernel, and the proof relies only on Lean's three standard axioms. The repository README also spells out what the machines do not check. Whether the statement file, Statement.lean, says what the paper says is for a person to confirm by reading its 38 lines. The places where the Lean proof takes a different route from the paper are collected as 12 items in DEVIATIONS.md.

> No outside mathematician has published a review yet, and the paper has not been through journal refereeing. The result contradicts two 2023 arXiv preprints, by Per Enflo and by C. W. Neville, each claiming that every such operator has an invariant subspace, so both sides cannot be right. The paper itself records the conflict.

## Anthropic Publishes an ℓ² Counterexample to the Invariant Subspace Problem, With a Lean Proof

The invariant subspace problem asks whether every bounded linear operator on an infinite-dimensional complex Hilbert space has a closed invariant subspace other than {0} and the whole space. An invariant subspace is one that the operator never maps outside itself. According to Wikipedia, the problem took shape after Beurling and von Neumann found, but never published, a positive answer for compact operators. For Banach spaces the question is already settled: Per Enflo (published 1987) and Charles Read (1984–1985) built operators with no invariant subspace. The case of separable Hilbert spaces had stayed open.

The paper Anthropic posted on December 2 to the [anthropics/formal-math repository](https://github.com/anthropics/formal-math/tree/main/isp-hilbert-spaces) is titled "A counterexample to the invariant subspace problem on ℓ²," and its listed author is Claude (Anthropic). The operator T it builds is a contraction, with norm at most 1. On finite-dimensional spaces K₀ ⊂ K₁ ⊂ ⋯ it stacks nilpotent operators Tₙ that have cyclic vectors. Each Kₙ₊₁ is an orthogonal sum of copies of Kₙ, and Tₙ₊₁ is a small perturbation of Tₙ acting in every copy. T is the norm limit of these operators extended to ℓ². The proof assumes a non-trivial closed invariant subspace exists and derives a contradiction.

The paper's AI usage statement says the proof was produced on November 14 by an internal Claude research model inside Claude Tag, an internal Anthropic tool. Anthropic researchers read and confirmed the argument and worked with Claude on the presentation. The paper also names where the idea came from. On November 5, Claude read the construction from one of the AI-written mathematics manuscripts OpenAI released in October, through §9.4.3 of a survey paper Ying Xie posted to arXiv. OpenAI's construction separates the blocks with projections that commute with the operator, and an operator with no invariant subspace cannot have such projections. According to the paper, Claude instead joined copies of the blocks with small perturbations.

## 3,700 Lines That Pass Two Checkers, Lean's Kernel and nanoda

The README says the Lean formalization was also written by an internal Claude research model. The repository holds 16 Lean files. Counting lines in the original files, Pebblous got 3,705 in total, 3,640 of them in the Minimal folder that holds the body of the proof. AI Times, a Korean outlet, also reported about 3,700 lines. The versions are pinned to Lean 4.34.1 and Mathlib commit d13f23b.

The README describes two levels of checking. First, a reader builds the project and runs scripts/PrintAxioms.lean, which prints the axioms the proof depends on; it should name nothing beyond propext, Classical.choice and Quot.sound. Second, in comparator-check.sh, the script the repository's CI runs, a tool called Comparator compares the proved statements with Challenge.lean, a file that states the theorems without proofs, and re-checks the proofs with nanoda, a second, independently written kernel.

When two kernels agree, a bug in Lean's kernel alone is less likely to let a wrong proof through. Both levels, though, compare Lean files with other Lean files. Challenge.lean and Statement.lean are themselves Lean files in the same repository.

## A 38-Line Statement.lean, and Whether It Asks the Paper's Question Is for People to Check

The README puts reading the statement file first among its steps and says:

"Lean checks the proofs, but no machine checks that Statement.lean says what the paper says; the file is short so that a reader can check this."

Statement.lean is a 38-line file that imports only Mathlib and defines three statements. OnL2 is the paper's Theorem 1.1 written on ℓ²(ℕ, ℂ). ISP is the invariant subspace problem as usually posed. HilbertSpaceForm says that some separable infinite-dimensional complex Hilbert space carries such an operator. Solution.lean proves OnL2, the negation of ISP (not_ISP), and HilbertSpaceForm.

What a person has to check is whether these definitions match the question mathematicians ask. The ISP definition contains the conditions that the space is complete, separable and infinite-dimensional, and that the subspace is closed, different from {0} and from the whole space, and invariant under the operator. If any of these were missing or written wrongly, Lean would be checking the answer to a different question, and the kernel would not flag the difference.

The Riemann hypothesis case from November shows the contrast. There, the Lean and Mathlib community announced that two independent tools had confirmed the proved theorem matched the statement of the Riemann hypothesis already in Mathlib ([related post](/blog/riemann-hypothesis-claude-lean-proof/en/)). This repository writes the problem's statement itself in Statement.lean and leaves the check of that statement to the people reading it.

## DEVIATIONS.md Lists 12 Places Where the Lean Proof Departs From the Paper

The repository's [DEVIATIONS.md](https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/DEVIATIONS.md) collects the places where the Lean development does not follow the paper word for word. Its opening says it lists them "so that the difference between what Lean checks and what the text says can be weighed item by item." There are 12 items: seven on proof routes (R1–R7) and five on the form of statements (F1–F5). Of these, R1, R2 and R4 confirm that the Lean proof follows the paper.

The main items where the two actually part ways are below.

The table picks five of the 12 items. The middle column is the paper's approach, and the right column is the route the Lean development actually took. R3 and R6 are differences in the proof route; F1 and F2 are differences in how objects are stated. The last row, F5, is the item stating that none of this touches the theorem's statement.

| Item | Paper | Lean |
| --- | --- | --- |
| R3 Lemma 3.2(b) | Defines µ as the minimum of a continuous function on a compact set | Covers the same set with increasing open sets and takes µ from the first stage that covers it. Conclusion (b) is the paper's verbatim |
| R6 Limit step | The last inequality has the term δN | The same place has 2δN. Since δN → 0, the contradiction still follows, but the constant is not the paper's |
| F1 The space and T | Identifies the completion of ⋃Km with ℓ², builds the extensions Â, takes T as a norm limit | Works on ℓ²(ℕ, ℂ) directly through isometries, does not build Â, defines T as a strong limit and proves only the inequalities needed |
| F2 Abstract tower | Argues directly from the construction | Packs what the construction delivers into a record, Tower, and proves the theorem against it; some hypotheses are stated as bounds on bilinear forms |
| F5 | Theorem 1.1 | "Nothing extra is claimed. The Theorem is the paper's." |

On the 2δN, item R6 says it is "Harmless (δ_N → 0 gives the contradiction either way …), but not the paper's constant." F1 is the largest difference. The paper reaches T as a norm limit by way of Â; Lean never builds Â and puts two inequalities in its place. The README summarizes the same gap: "Â" and the norm limit of T appear in Lean only through the estimates the Limit step uses. The file's conclusion is that the theorem's statement is the same and the path to it differs. Whether that judgment is right is, again, for someone reading the items one by one to confirm.

## The Opposite Conclusion to Enflo's and Neville's 2023 Preprints, With Outside Review Still Pending

In May 2023 Per Enflo posted [arXiv 2305.15442](https://arxiv.org/abs/2305.15442), and in July C. W. Neville posted [arXiv 2307.08176](https://arxiv.org/abs/2307.08176), each offering a proof that every bounded operator on a Hilbert space has an invariant subspace. In its related-work section, the Claude paper says the two preprints announced the "opposite conclusion" to its Theorem 1.1. Both cannot be true.

English Wikipedia notes that the new Lean formalization has yet to be verified by experts and that it contradicts the Enflo and Neville preprints. The README says a link on Hexagon, a mathematics preprint platform, is still "to appear," and as of December 9 there is no news of journal refereeing. The repository describes itself as a research artifact that is not maintained and does not accept contributions.

According to AI Times, Timothy Gowers, who received the Fields Medal in 1998, wrote on X that the invariant subspace problem had now been solved as well, and that he did not find this very surprising. The same article concluded that passing formal verification does not by itself settle the problem and that independent checking by mathematicians is still to come. No formal judgment from operator theory specialists has appeared.

## DEVIATIONS.md as a Format for Recording How AI Output Was Checked

Data validation has the same structure. A schema check confirms that column names and types are right, but it does not confirm that a column holds the value the requester asked for. This repository draws that boundary in writing. What the machines checked (the proofs, the axioms, agreement with Challenge.lean), what a person has to compare (the 38-line statement against the paper), and where the work departs from the original (the 12 items in DEVIATIONS.md) are each written down separately.
