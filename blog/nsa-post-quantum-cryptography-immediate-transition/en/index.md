---
title: NSA Post-Quantum Cryptography Advisory Urges an Immediate Switch, Citing AI Firms
subtitle: U.S. spy agency says switch encryption now, names no firm or algorithm
date: 2026-12-03
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# NSA Post-Quantum Cryptography Advisory Urges an Immediate Switch, Citing AI Firms

_U.S. spy agency says switch encryption now, names no firm or algorithm_

## Executive Summary

> [!callout]
> The U.S. National Security Agency (NSA) has told the owners, operators and vendors of National Security Systems (NSS) to "immediately accelerate" their move to post-quantum cryptography (PQC). In a December 2 press release, the NSA gave two reasons. Frontier companies (the release's own words are "Frontier SI companies") have responsibly disclosed to the U.S. government recent discoveries that affect the security of some cryptographic systems now in use, and those discoveries add to the existing concern about quantum computers. The NSA also warned that adversaries are collecting encrypted data now so they can decrypt it once they have the means.

> The same day, the NSA, the Cybersecurity and Infrastructure Security Agency (CISA) and the Office of the National Cyber Director (ONCD) said in a joint statement that the recent developments "do not present an immediate and widespread threat" to that cryptography. Major outlets reported Anthropic's four lattice-cryptography papers, released on November 30, as background to the advisory. The attack in those papers is a theoretical result. The independent review group CIRG judged that even 21000 quantum operations fall far short of what it would take to break the smallest standard parameters.

> Much remains unconfirmed. The NSA did not name the companies that made the discoveries, the affected algorithms, or what was found. Linking Anthropic's research to the advisory is the outlets' interpretation; Anthropic's name appears in none of the three agencies' documents. The press release does not spell out "SI"; the accompanying advisory refers, in its closing section, to NSA's "super intelligence (SI)" missions.

<!-- stat-card -->
**0** — Companies or algorithms the NSA named — Withheld in the release, the joint statement and the advisory

<!-- stat-card -->
**21000** — Quantum operations cited by CIRG — The cost of attacking ML-KEM-512 is judged to be far higher

<!-- stat-card -->
**2027** — New commercial NSS must support PQC — Per NSA material; legacy systems phased out by 2030 (as reported)

## NSA Press Release Calls for an Immediate PQC Transition in National Security Systems

On December 2 (U.S. time), the NSA issued a press release titled "NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems." The passage that several outlets quoted word for word reads: "Frontier SI companies have engaged with the U.S. government to responsibly disclose recent discoveries that impact the security of some cryptographic systems currently in use." According to CNBC, the NSA wrote that this threat, "along with existing concerns about quantum computing," endangers the cryptographic systems that protect sensitive information.

The NSA also flagged the risk known as harvest now, decrypt later. The sentence quoted by Decrypt and The Quantum Insider is "Adversaries are already collecting encrypted information to decrypt once the capabilities become available." According to The Quantum Insider, the NSA added that delaying modernization would expose sensitive information, raise costs and put mission-critical systems at risk.

### 1.1. The Actions Listed in the Press Release

The NSA set out the steps to take now in an accompanying advisory, "Immediate Actions to Push Toward Post-Quantum" (seven pages). According to Gizmodo, the advisory is dated December 1 and reads as a migration checklist that does not mention the AI companies' disclosures. The press release told readers to prioritize implementing CNSA 2.0 (the Commercial National Security Algorithm Suite 2.0) and to identify dependencies on quantum-vulnerable cryptography and plan their modernization. It then listed six actions.

1. Inventory cryptographic dependencies, including public-key algorithms, digital signatures and firmware verification mechanisms.
2. Prioritize quantum resistance for firmware signing and hardware roots of trust, which are difficult or impossible to change after deployment.
3. Specify CNSA 2.0 in procurement requirements and favor validated products.
4. Plan the transition of equipment already deployed, replacing hardware where necessary.
5. Build in cryptographic agility: the processing power, memory and capacity to handle future algorithm changes.
6. Track and report quantum-vulnerable systems.

As next steps, the NSA told organizations to check their vendors' PQC readiness and to proceed in three phases: inventory first, then risk assessment, then classification and application. The Quantum Insider relayed the NSA's reasoning on firmware signing and hardware roots of trust. These parts are hard to fix over a device's lifetime, so if quantum-resistant protection is not built in at purchase, the result can be expensive hardware replacement later.

The algorithms the advisory specifies are the CNSA 2.0 pair ML-KEM-1024 (key establishment) and ML-DSA-87 (digital signatures). According to iTnews, an appendix to the advisory restates that both are required at all classification levels. VentureBeat reported that the seven-page advisory sets no new deadlines.

## NSA, CISA and ONCD Joint Statement: "Not an Immediate and Widespread Threat"

The NSA, CISA and ONCD issued a separate joint statement on December 2. The conclusion quoted by The Record and Gizmodo is that the recent developments "do not present an immediate and widespread threat to that cryptography." The statement says this judgment was reached in consultation with the technology companies involved. According to a summary by Digital Watch Observatory, the statement calls the disclosing firms "American SI companies" and uses SI as shorthand for superintelligence. The NSA press release does not spell out the abbreviation. The advisory's closing purpose statement refers to NSA's "cybersecurity and super intelligence (SI) missions."

The joint statement does not name any company or algorithm either. According to Gizmodo, it ties the response to Executive Order 14412, signed by President Trump in June 2026. As summarized by VentureBeat, the order's deadlines for federal high-value assets and high-impact systems outside national security systems are December 31, 2030 for quantum-resistant key exchange and December 31, 2031 for digital signatures. The Record reported 2035 as the target for the full transition.

There are two separate schedules. The 2030 and 2031 dates above are the executive order's deadlines for federal systems. National security systems follow the NSA's own CNSA 2.0 timeline. According to NSA material quoted by VentureBeat and Decrypt, new commercial national security systems must support quantum-resistant algorithms from 2027, and legacy systems that cannot comply are to be phased out by 2030.
