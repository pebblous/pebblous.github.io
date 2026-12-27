---
title: An AI Proof of the Riemann Hypothesis: Can It Win the Millennium Prize?
subtitle: The Clay Mathematics Institute lists Riemann, BSD and Navier–Stokes as ‘active’, but prize review waits for journal publication, two years and broad acceptance
date: 2026-12-27
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# An AI Proof of the Riemann Hypothesis: Can It Win the Millennium Prize?

_The Clay Mathematics Institute lists Riemann, BSD and Navier–Stokes as ‘active’, but prize review waits for journal publication, two years and broad acceptance_

## Executive Summary

> [!callout]
> An AI-produced proof of the Riemann Hypothesis is not yet eligible for Millennium Prize review. The Clay Mathematics Institute (CMI), the US foundation that administers the Millennium Prize Problems, has taken three problems with AI-produced proofs, the Riemann Hypothesis among them, off its unsolved list. Its website now places the Riemann Hypothesis, the Birch and Swinnerton-Dyer (BSD) conjecture and the Navier–Stokes equations under the heading "Active problems." In a statement on December 23, the institute called the announced proof of the Riemann Hypothesis "a moment of enormous historic significance" and the BSD solution released on December 19 "an event of comparable importance." It declared no problem solved and awarded no prize.

> CMI describes both the Riemann and the BSD announcements as formally verified; each came with a proof written for the Lean proof assistant. MIT mathematician Andrew Sutherland confirmed that OpenAI's Lean proofs, including one for a form of the BSD conjecture, passed all 48 of his checks. The institute wrote that the road to the rigorous human understanding such announcements require "will undoubtedly be arduous," and that it will follow the process closely.

> CMI acknowledged that its prize rules, last revised in 2018, were written when computers and formal verification were far less developed than they are now. It still holds that the underlying principles, correctness and broad acceptance by mathematicians, remain valid. Under the rules, a solution becomes eligible for review only two years after it appears in a qualifying journal. OpenAI itself says it did not prove the full, more precise BSD formula, and no independent human review of any of the three proofs has been published.

### Key Figures

Two of the four numbers below show what changed, and two show what did not. Three problems moved to the active group, and Sutherland's checks passed 48 out of 48. The two-year waiting period after publication has not started, and the official list of solved problems still holds just one.

Sources: [CMI Millennium Prize Problems page](https://www.claymath.org/millennium-problems/) · [Prize rules](https://www.claymath.org/millennium-problems/rules/) · [AI Times (2026-12-26, Korean)](https://www.aitimes.com/news/articleView.html?idxno=218886)

<!-- stat-card -->
**3** — Listed as Active — Riemann, BSD, Navier–Stokes

<!-- stat-card -->
**48 / 48** — Sutherland checks passed — Six OpenAI results, BSD included

<!-- stat-card -->
**2 yrs** — Minimum wait after publication — None of the three proofs is published

<!-- stat-card -->
**1** — Officially solved — Only the Poincaré conjecture since 2000

## Clay Mathematics Institute's December 23 Statement Calls the Riemann Announcement Historic

On December 23 the Clay Mathematics Institute posted a statement titled "Millennium Prize Problems Update" on its website. It carries no individual's name and is signed by the institute. The statement described the November 20 announcement by Levent Alpöge, a mathematician at Anthropic, that he had found and formally verified a proof of the Riemann Hypothesis as "a moment of enormous historic significance." It called the formally verified BSD solution document released on December 19 "an event of comparable importance."

The statement does not name the company behind the BSD solution. The December 19 document is an 896-page paper released by OpenAI, and the Korean outlet AI Times reported that the institute ranked OpenAI's announcement alongside Alpöge's. On the Navier–Stokes equations, the statement pointed back to CMI's September 10 statement. There the institute acknowledged interest in claims that the problem had been settled and said it hoped new understanding would emerge as the ideas behind them were analyzed.

The central passage concerns how the institute evaluates claims. It wrote that "the journey from these announcements to the required state of rigorous human understanding will undoubtedly be arduous" and added, "CMI will monitor it closely." It also said an unhurried evaluation process is still worth keeping. The statement restated why the seven problems were named in Paris in 2000: to show the public that the mathematical frontier "is open, close at hand, and abounds with important unsolved problems," to stress the value of working on the hardest problems, and to recognize achievements of historic magnitude.

## Clay Website Lists Riemann, BSD and Navier–Stokes as Active Problems

The change in status appears on the institute's Millennium Problems list page, not in the statement itself. The page sorts the seven problems into three groups: solved, active and unsolved. The statement does not mention any regrouping, and the institute has not said exactly when the list changed. AI Times reported on December 26 that CMI had removed the three problems from its unsolved list, and noted that this is not an official recognition that they are solved.

The line between the groups is clear. Every problem with an announced AI proof moved to active, and the three without one stayed unsolved. The solved group holds only the Poincaré conjecture, as it has since the problems were named in 2000. The last column of the table shows when each proof was announced and by whom.

As of December 27, the list page groups the problems as follows.

| Group | Problem | AI proof announced |
| --- | --- | --- |
| Active | Riemann Hypothesis | Nov 20 · Alpöge (Anthropic), using Claude |
| Active | Birch and Swinnerton-Dyer (BSD) conjecture | Dec 19 · OpenAI, unreleased internal model |
| Active | Navier–Stokes equations | September · OpenAI |
| Unsolved | Hodge conjecture · P vs NP · Yang–Mills mass gap | None |
| Solved | Poincaré conjecture | Not applicable · Grigori Perelman, 2003 |

"Active" is not a term found in the prize rules. The rules set out only when a solution becomes eligible for review; the labels on the website list sit outside them. The $1 million prize for each of the three problems remains unclaimed.

## OpenAI's BSD Proof Passes All 48 of MIT Mathematician Andrew Sutherland's Checks

The three announcements came within just over three months. OpenAI released its Navier–Stokes result first, in September. Alpöge followed on November 20 with a Riemann Hypothesis proof produced with Claude, and OpenAI posted its BSD paper on December 19. The Riemann and BSD announcements, the two that CMI's statement describes as formally verified, each paired a manuscript for human readers with Lean code. Lean is a language in which mathematical statements and proofs are written as code, so that a computer can confirm each logical step.

*▲ Pebblous original diagram — timeline from the three proof announcements to CMI's December 23 statement (spacing is not proportional to the actual date gaps)*

The three results do not all point the same way. The Riemann and BSD proofs argue that the conjectures are true. OpenAI's Navier–Stokes result, released on September 8, argues the other way: that solutions of the equations develop a singularity in finite time, meaning they stop being smooth. The Clay problem accepts an answer in either direction as a solution. We covered that announcement, and the Fields medalists' declaration three days later, in an [earlier post](/blog/fields-medalists-declaration-proof-provenance/en/), and Alpöge's Riemann proof in a [separate post](/blog/riemann-hypothesis-claude-lean-proof/en/).

OpenAI's BSD paper was written by an internal model whose name has not been released. Its main theorem states that for every elliptic curve over the rational numbers, the rank of the group formed by its rational points equals the order to which the curve's L-function vanishes at s=1. That is the core statement the Clay problem asks about. OpenAI said it did not prove the more precise formula Birch and Swinnerton-Dyer proposed, which expresses the leading coefficient of the L-function in terms of arithmetic invariants.

In a check log updated on December 20, Sutherland reported that the Lean proofs of six OpenAI results, including a weak form of the BSD conjecture, passed all 48 of his checks. According to AI Times, a December 24 rerun under stricter conditions gave the same result. The checks ran on an isolated computer. What they confirm is that the statements written in Lean follow logically from the standard axioms. Whether those statements fully capture the conjecture as mathematicians mean it, and whether the argument in the 896-page manuscript is correct, still needs separate human review.

Alpöge's Riemann proof stands at the same point. It passed Lean's checks, but the code first released was too long for a person to follow, and a much shorter version came out later. As of late December, none of the three proofs had a mathematical explanation that experts had independently reviewed.

## Clay Prize Rules Require Publication, Two Years and Broad Acceptance

The current prize rules are the version adopted by the Clay Mathematics Institute's board on September 26, 2018. Under them, a solution must first appear in a Qualifying Outlet. At least two years must then pass, and the solution must achieve general acceptance in the global mathematics community. Only after all three conditions are met can the institute begin its review. The rules say nothing about computers or AI.

*▲ Pebblous original diagram — the three conditions in the Clay Mathematics Institute's prize rules (2018-09-26 revision)*

The December 23 statement addressed that gap directly. The institute wrote that the rules were devised when the use of computers and the power of formal proof verification were far less developed than today. It went on to say that the principles behind the rules, correctness and the broad acceptance that comes from understanding, still hold. It closed the passage with the sentence "These principles remain undimmed in the new era of mathematics."

None of the three proofs has been published in a journal yet, so under the rules the two-year clock has not started. Even if one appeared in a journal during 2027, prize review could open in 2029 at the earliest. The computer checks took days. The human understanding and community acceptance the institute requires have no fixed deadline.

## Why Pebblous Is Watching the Clay Mathematics Institute Statement

Data quality checks have the same structure. A schema check confirms that values have the right format and satisfy their constraints, but not whether the label definitions describe the real-world objects correctly. Just as someone has to confirm separately that a statement Lean accepted is the original conjecture, data that passes its checks gets used only once people can read its definitions and sources and accept them.

The Clay Mathematics Institute took the machine-verification results seriously without changing its standard for a verdict. For any organization that adopts AI-generated results, the statement points to a record kept apart from the pass/fail result: who understood the result, on what evidence, and how much time they spent on it.

## References

### Official Documents

- 1.Clay Mathematics Institute. (2026-12-23). "[Millennium Prize Problems Update](https://www.claymath.org/news/millennium-prize-problems-update-2/)." claymath.org.
- 2.Clay Mathematics Institute. "[Millennium Prize Problems](https://www.claymath.org/millennium-problems/)." claymath.org (accessed 2026-12-27).
- 3.Clay Mathematics Institute. (2018-09-26). "[Rules for the Millennium Prize Problems](https://www.claymath.org/millennium-problems/rules/)." claymath.org.

### News Coverage

- 4.Lim Dae-jun. (2026-12-26). "[Clay Institute removes three Millennium Problems with AI solutions from its 'unsolved' list](https://www.aitimes.com/news/articleView.html?idxno=218886)" [in Korean]. AI Times.
- 5.math.observer. (2026-12). "[OpenAI releases a claimed proof of the rank part of the Birch and Swinnerton-Dyer conjecture](https://math.observer/breakthroughs/openai-bsd-rank-conjecture-claim-2026/)."
- 6.DataCamp. (2026-12). "[Birch and Swinnerton-Dyer: OpenAI's AI Proof Explained](https://www.datacamp.com/blog/openai-claims-proof-birch-and-swinnerton-dyer)."
