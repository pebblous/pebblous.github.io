---
title: Levent Alpöge
subtitle: Anthropic
date: 2026-12-25
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Levent Alpöge

_Anthropic_

## Executive Summary

> [!callout]
> Mathematicians are signing an open letter that calls for an end to collaboration with Anthropic researcher Levent Alpöge. The letter was posted on December 16 by Álvaro Lozano-Robledo, a mathematician at the University of Connecticut, and the tech outlet The Decoder put the number of signatories at 547 on December 24. Alpöge says he used Claude to prove 41 hard problems in number theory, including the abc conjecture and the extended Riemann hypothesis, and released 14.58 million lines of Lean code to back the claim. Every file, folder and theorem name in that code was a random string.

> When MIT mathematician Andrew Sutherland checked the code, Lean accepted the proofs of all 41 statements. Lean is a programming language in which a computer confirms a mathematical proof step by step. Sutherland wrote in his verification notes that whether the statements say what they are meant to say is a separate question, one his check did not settle. No person has yet reviewed or explained the mathematical argument behind the proofs.

> On December 18 Alpöge apologized on X, calling the rushed release a mistake. He said Claude's safeguards around cryptography had made the code hard to clean up. The dispute turns on what, exactly, has been guaranteed when a result passes a computer check but comes out in a form no person can read.

### Key Figures

Of the four figures below, the first two give the size of the released code and the result of the computer check. The last two give the scale of the renaming that made the code hard for people to read, and the size of the mathematicians' response to it.

Sources: Sutherland's verification notes as cited by [traictory (2026-12-19)](https://traictory.com/news/2026-12-19-alpoge-petition) · [The Decoder (2026-12-24)](https://the-decoder.com/mathematicians-call-for-boycott-of-anthropic-researcher-over-millions-spent-on-supposedly-historic-proofs-they-dismiss-as-leanslop/)

<!-- stat-card -->
**14.58M lines** — Lean code released — 15 projects, 100,327 modules

<!-- stat-card -->
**41 / 41** — Statements Lean accepted — Faithfulness of the statements not checked

<!-- stat-card -->
**282,317** — Names replaced — File, folder and theorem names turned into random strings

<!-- stat-card -->
**547** — Letter signatories — As reported Dec 24; 439 within three days

## Alpöge Sends MIT 14.58 Million Lines of Lean With the Names Stripped

On December 7 Alpöge published 41 statements in number theory and geometry, written in Lean, among them the abc conjecture, Vojta's conjecture and the extended Riemann hypothesis. He released only the statements, not the proofs. According to The Decoder, he said the same day that he had solved about 40 hard problems, the abc conjecture among them.

Five days later, on December 12, Alpöge sent MIT's Sutherland about 14.58 million lines of Lean code across 15 projects. Every file, folder and theorem name had been replaced by a random string. That same day OpenAI announced ChatGPT's results on an overlapping set of problems, including the abc conjecture, Vojta's conjecture, the Zilber–Pink conjecture and the extended Riemann hypothesis.

On December 14 Alpöge explained on X that renaming everything by program was the fastest way to get the code out. In the same post he said a model would "just understand no problem" and added, "I don't understand this incredible anger btw." In November, when he announced a proof of the Riemann hypothesis, he had likewise released 17 million lines of unedited Lean with no explanation. The Decoder reported that other researchers cut that down to about 70,000 lines within days.

## Sutherland's Check Passes All 41 Statements, but Nobody Has Checked What They Say

Sutherland posted his results in verification notes updated on December 16. By the figures traictory reported, the code runs to 14,579,190 lines in 100,327 modules built on top of the math library Mathlib, and 59 theorems in 56 proof files prove all 41 statements. It passed 448 checks, including 50 full replays through both the Lean kernel and an independent checker, lean4lean. Every proof relies only on Lean's three standard axioms.

According to the notes, 282,317 identifiers had been turned into random strings before release. Identifiers are the names that point to definitions, theorems and files. Mathlib has naming rules designed so that a reader can guess what a theorem proves from its name alone. Lean checks a proof just the same when the names are random strings, but a person has to start by working out which file handles which lemma.

What a Lean check confirms is that the written statement follows logically from the written proof. Lean does not judge whether that statement fully captures the abc conjecture as mathematicians understand it. Sutherland's notes say as much: "Whether those statements say what is intended is a separate question, not settled here." Around the same time Sutherland also checked OpenAI's Lean proofs, and attached the same caveat: he verified only the formal statements OpenAI supplied, and whether they match the claims in the accompanying manuscripts remains open.

A formalization can go wrong in several ways. If a definition loses a condition or gains an extra one, Lean can prove a weaker or entirely different claim than the original conjecture and still report a pass. If a statement's assumptions contradict each other, it becomes vacuous, and any conclusion can be proved from it. Such assumptions sit inside the statement rather than among the axioms, so a check that only counts standard axioms will not catch them. That is why a separate human review, reading each statement against the original conjecture, is still needed.

The Clay Mathematics Institute urged patience, saying that getting from formal verification to rigorous human understanding takes careful work and that a thorough review cannot be rushed. Theoretical computer scientist Scott Aaronson took the view that what matters more than the proofs themselves is the fact that AI can produce them, along with the ideas that came out of the process.

The split between what the Lean check guarantees and what still awaits human review looks like this.

| Question | Result of this check | Checked by |
| --- | --- | --- |
| Does the proof logically establish the statement? | All 41 pass | Lean kernel, lean4lean |
| Were any non-standard axioms slipped in? | Only the 3 standard axioms | Sutherland's check |
| Does each statement faithfully capture the original conjecture? | Not reviewed | Needs human review |
| Can the key idea of the proof be explained? | No explanation released | Needs human review |

## Lozano-Robledo's Open Letter Asks Mathematicians to Stop Working With Alpöge

On December 16 Lozano-Robledo posted a letter on Math and Cobb titled "Condemn Alpöge and Anthropic's anti-scientific behavior." It describes the code as released "in a highly obfuscated way that makes even the Lean unreadable to a human" and refers to "the 14.5M lines of Leanslop files." The letter makes four demands: the mathematical community should condemn the conduct of Alpöge and Anthropic; Anthropic should explain why it allows it; individual mathematicians should stop collaborating with Alpöge; and the Lean community should not process code that "has been maliciously obfuscated."

Signatures came in quickly. By traictory's count, 196 people signed on the first day, December 16, followed by 172 on the 17th and 71 on the 18th, for 439 by December 19. Of those 439, 267 listed an institution, 109 left the field blank, and 39 identified as students or graduate students. The Decoder put the total at 547 on December 24. Signatures are checked by hand before they are posted, so the real number may be higher.

The letter also raises a question of credit. Alpöge's rank 30 and 31 elliptic curves relied on the work of Noam Elkies and Zev Klagsbrun, the letter says, but the two were not credited until researcher Samuel Li reconstructed the examples. Lozano-Robledo estimated that the search for Hadamard matrices probably cost about $4 million in compute, and the Riemann hypothesis proof perhaps tens or even hundreds of millions of dollars. These are the letter writer's estimates; Anthropic has not disclosed any figures. Lozano-Robledo added that the letter "does not defend OpenAI either."

## Alpöge Apologizes on December 18 and Points to Claude's Safeguards

On December 18 Alpöge posted a long explanation on X. He wrote that Claude had had "robust internal and external safeguards on cryptography and related math for several weeks now," and that because the subject straddled complexity theory and number theory, getting Claude to clean up the Lean code had been "a tremendous struggle." In the end he dropped to a weaker model and processed the code by program, which was the only code he could release externally that Saturday morning, and he sent it in a hurry.

"This was obviously a mistake," he wrote, adding, "I apologize massively." He acknowledged that, taken together with the state of the Riemann hypothesis code, it could read as a very worrying pattern. He maintained, however, that withholding the key concept behind the proofs over cryptography concerns was the right call. He also said that his Anthropic colleague Luke Sernau had produced much higher-quality Lean code for all of the results.

As of The Decoder's December 24 report, no expert had reviewed or explained the mathematical argument of the proofs. In its December 19 article, traictory reported that neither Alpöge nor Anthropic had given a sufficient public answer.

▲ Original Pebblous diagram | Sources: [The Decoder](https://the-decoder.com/mathematicians-call-for-boycott-of-anthropic-researcher-over-millions-spent-on-supposedly-historic-proofs-they-dismiss-as-leanslop/), [traictory](https://traictory.com/news/2026-12-19-alpoge-petition)

## Why Pebblous Is Watching the Alpöge Dispute

The same pattern turns up often in data quality checks. A schema check confirms that values have the right format and meet their constraints, but not what a column records or where it came from. Data that lacks column names, provenance and descriptions can pass the check and still be hard for another team to reuse. Alpöge's code passed the Lean check, but with some 280,000 names erased, people had a hard time following what the statements mean and how the proofs proceed.

A checker guarantees that fixed rules were followed; whether those rules capture the original intent has to be confirmed separately. In mathematics that role falls to the formalization of the statement, and in data it falls to label definitions and metadata. As more output is generated by AI, the question of who does that second check, and on the basis of what records, becomes part of quality management. Whether a result that a machine has passed but no person has yet read can be called knowledge is a question mathematics has now faced in public for the first time.

## References

### Primary sources

- 1.Lozano-Robledo, Á. (2026-12-16). "[Condemn Alpöge and Anthropic's anti-scientific behavior](https://mathandcobb.org/cosign/)." Math and Cobb.
- 2.Alpöge, L. (2026-12-18). "[It is probably time I wrote something understandable.](https://x.com/__alpoge__/status/2134034224642773475)" X.

### Press

- 3.Uth, M. (2026-12-24). "[Mathematicians call for boycott of Anthropic researcher over millions spent on supposedly historic proofs they dismiss as 'Leanslop'](https://the-decoder.com/mathematicians-call-for-boycott-of-anthropic-researcher-over-millions-spent-on-supposedly-historic-proofs-they-dismiss-as-leanslop/)." The Decoder.
- 4.traictory. (2026-12-19). "[Condemn Alpöge, a mathematician's open letter says. 439 have added their names](https://traictory.com/news/2026-12-19-alpoge-petition)." traictory.
