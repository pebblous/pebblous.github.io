---
title: China Payment AI Hack Goes Through Corporate Accounting Software
subtitle: Caixin reports attackers altered companies
date: 2026-12-28
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# China Payment AI Hack Goes Through Corporate Accounting Software

_Caixin reports attackers altered companies_

## Executive Summary

> [!callout]
> Hackers using AI tools attacked corporate payment accounts linked to more than 50 third-party payment companies in China. The Chinese business outlet Caixin (财新) reported the attacks on December 26, citing industry sources, and Bloomberg and the South China Morning Post (SCMP) relayed the story. The most recent attack came on the night of December 24, and one affected company lost several million yuan.

> The attackers broke into companies' enterprise resource planning (ERP) and office automation (OA) systems. They got in through system vulnerabilities, altered the code, and then sent unauthorized payment orders to banks. Most of the targeted companies ran ERP software from Kingdee (金蝶) and Yonyou (用友), and had switched on a bank-enterprise direct connection that lets the ERP send payment orders straight to the bank.

> Much remains unconfirmed. Caixin did not name the affected companies or payment firms, and the reports give neither a total loss nor an account of exactly what the AI did in the attacks. That more than 50 firms were targeted does not mean money left all of them. Huifu (汇付天下), a payment company named in market chatter, denied any involvement.

### Key Figures

Caixin's report contains few hard numbers. The last of the three cards below marks a gap the reporting leaves open.

Source: [Bloomberg](https://www.bloomberg.com/news/articles/2026-12-27/china-payment-accounts-hit-in-christmas-eve-cyberattacks-caixin) and [SCMP](https://www.scmp.com/tech/tech-trends/article/3379453/ai-hacks-target-chinese-corporate-payment-links-banks-causing-millions-losses-report) (2026-12-27), citing Caixin's report of 2026-12-26

<!-- stat-card -->
**50+** — Third-party payment firms linked to the attacked accounts — Not confirmed that all suffered losses

<!-- stat-card -->
**Millions of yuan** — Loss at one affected company — No total loss reported

<!-- stat-card -->
**0** — Victim companies or payment firms named — Huifu denies involvement

## 1. Caixin Reports Attacks on Accounts Tied to 50-Plus Payment Firms

On Saturday, December 26, Caixin reported, citing payment-industry sources, that hackers using AI tools had attacked corporate settlement accounts linked to more than 50 Chinese third-party payment firms on the night of December 24. Bloomberg ran the story the next day under the headline "China Payment Accounts Hit in Christmas Eve Cyberattacks: Caixin," and SCMP and Reuters also cited Caixin. All foreign coverage so far traces back to that single Caixin article.

A third-party payment firm is a non-bank company that handles payments and settlement for businesses and consumers. In China these firms operate under a license from the People's Bank of China. The accounts attacked this time belonged to companies connected to these firms. The only loss Caixin described was one company's several million yuan; other reports put losses per company at anywhere from hundreds of thousands to several million yuan. One of Caixin's sources said internal response teams expected further attacks over the weekend after the report.

## 2. Unauthorized Payment Orders Travel From Kingdee and Yonyou ERP to Banks

According to Caixin, the attackers got in by exploiting vulnerabilities in companies' ERP and OA systems. They then changed the system code to send unapproved payment orders to banks. No consumer card or mobile-wallet account was drained. The money left through the payment orders a company's accounting system sends to its bank.

Most of the targeted companies used ERP software from Kingdee International Software Group or Yonyou Network Technology, the two leading vendors in China's business accounting and ERP market. Several of the victims had a bank-enterprise direct connection (银企直连) switched on. With it on, a payment order the ERP creates goes straight to the bank, without a staff member logging in to the bank's website separately. The attackers rode that path.

The diagram below lays out, step by step, the sequence the reports support. The stretch where payment orders pass to the bank automatically is marked in orange.

*▲ Attack path compiled from Caixin's report (as cited by Bloomberg and SCMP). The reports do not say where exactly the vulnerabilities were or what role the AI tools played. | Original Pebblous diagram*

The reports do not say which vulnerability in which product was used. Nor has any evidence emerged of a flaw in Kingdee's or Yonyou's own products. Whether the AI tools were used to find vulnerabilities or to rewrite code has also not been disclosed.

One account comes from a slightly different angle. The Chinese business paper 21st Century Business Herald interviewed the security chief of a payment firm that said it had been attacked but lost no money. The security chief described the attack as theft rather than ransomware demanding payment. By that account, the attackers entered through exposed admin pages and leaked keys, pulled out business data, and stole the firm's private keys and merchant keys in an attempt to tamper with the payment step, but were rejected at a verification check. The article did not name the firm. Whether this account reflects one firm's experience or the method of the whole campaign is not yet known.

## 3. A Shanghai Payment Firm's Agent and the "Fourth-Party Payment" Layer

According to two payment-industry sources cited by Caixin, one affected company used its bank connection service through an agent of a Shanghai-based payment firm. The company had no direct contract with the bank; an agent working as a kind of subcontractor to the payment firm supplied the bank-enterprise link. The industry calls this agent layer "fourth-party payment."

Chinese-language reports say Caixin also got confirmation from a source on the side of UnionPay (银联), China's card payment network operator, that a fourth-party agent's connection channel had been breached. A bank-enterprise direct connection links a company straight to its bank's account system without passing through UnionPay, so the network operator has that much less chance to filter transactions along the way. Some of the attacked channels were provided directly by third-party payment firms and some by fourth-party agents. The one company confirmed to have actually lost money was on the agent side.

Third-party payment firms are licensed and supervised by the People's Bank of China. The agents operating beneath them are not held to the same standard. The reports pointed to looser identity checks and supervision in this layer than for third-party firms, which made it a weak link. From a company's point of view, it is hard to know how many other firms' systems its payment orders pass through before they reach the bank.

## 4. Kingdee Tells Customers to Pause Direct Payments

Kingdee and Yonyou sent urgent notices to their customers. Caixin said both companies issued them on December 25, while some outlets wrote that Yonyou sent its notice on the 24th and Kingdee the following day. Kingdee advised customers to stop direct bank-connection payments until an extra approval step on the bank side was in place. It also recommended transaction limits and restrictions on payees.

21st Century Business Herald also reported the order of events leading to the notices. On the morning of December 25, some institutions received a cybersecurity risk alert from regulators, and that afternoon Kingdee and Yonyou sent urgent notices to customers. Huifu, which had been rumored to be involved, denied it on the afternoon of the 26th and said it had already added verification measures a month earlier, Tencent News reported.

According to the reports, banks also urged corporate clients to add one more approval step to online transfers, and the People's Bank of China issued a cybersecurity warning. What the recommendations share is a person checking, one more time, the payment orders a machine used to send on its own. It is a stopgap that restores approval steps that automation had removed.

## 5. Caixin Calls It the Mainland's First Case in a Wave Since Late September

Caixin described the incident as the first case reported in mainland China in a wave of AI-assisted cyberattacks that has targeted the global financial system since late September. According to Bloomberg, the Hong Kong Monetary Authority (HKMA) also rolled out measures to help defend against AI-driven attacks, saying many recent attacks had targeted banks' service providers and partners rather than the banks themselves. The Wall Street Journal reported on December 18 that banks were pointing to state actors, including China, as behind many of the recent AI-driven attacks.

The Pebblous blog has covered this trend twice this month. On December 13 it reported that the security firm Group-IB had documented AI hacking agents breaking into 54 financial firms ([related post](/blog/group-ib-heist-on-autopilot-ai-agent/en/)), and on December 26 it covered Cloudflare's announcement of a 3,000% rise in incident-response calls ([related post](/blog/cloudflare-ai-attack-dev-servers/en/)). Those two were a security company's tally and case reports; the Caixin story is an incident with an actual monetary loss. No report has said whether the attackers are the same group.

## 6. Why Pebblous Is Following This Story

In this incident, the banks processed unauthorized payment orders that arrived over registered connections. The orders came from code the attackers had altered, but the data that reached the banks looked the same as orders the companies themselves would send. The more data moves between corporate systems, banks, and payment agents, the more such stretches there are.

People who handle data have three things to check. Is there a list of the data your company's systems send automatically to outside parties such as banks, payment firms, and partners? If the code or settings that produce that data change, who notices? Is there a step that compares the data against the original business records just before it goes out? The extra approval and transaction limits Kingdee recommended are a stopgap answer to the last question. Only once the first two can be answered can those approval steps be cut back again.

## References

- 1.Bloomberg. (2026-12-27). China Payment Accounts Hit in Christmas Eve Cyberattacks: Caixin. [bloomberg.com](https://www.bloomberg.com/news/articles/2026-12-27/china-payment-accounts-hit-in-christmas-eve-cyberattacks-caixin)
- 2.South China Morning Post. (2026-12-27). AI hacks target Chinese corporate payment links to banks, causing millions in losses: report. [scmp.com](https://www.scmp.com/tech/tech-trends/article/3379453/ai-hacks-target-chinese-corporate-payment-links-banks-causing-millions-losses-report)
- 3.The Pioneer. (2026-12). Over 50 Chinese payment firms hit with AI-powered cyberattack, Caixin reports. [dailypioneer.com](https://dailypioneer.com/business/over-50-chinese-payment-firms-hit-with-ai-powered-cyberattack-caixin-reports)
- 4.BigGo Finance. (2026-12). AI-Assisted Cyberattacks Hit 50+ China Payment Accounts on Christmas Eve. [finance.biggo.com](https://finance.biggo.com/news/bdde43d2-9e21-4ef2-b1c3-b3fac81c4877)
- 5.21st Century Business Herald (21世纪经济报道). (2026-12-27). 警铃大作！银企直连端口遭入侵，有企业出现百万元级损失 [Alarm bells: bank-enterprise direct connection ports breached, one company suffers million-yuan-level losses]. [21jingji.com](https://www.21jingji.com/article/20261227/herald/bacd3361f0dd072e6789feb3a86f4c42.html)
- 6.Tencent News (腾讯新闻). (2026-12-27). 黑客借AI攻破50多家支付端口，有企业被盗划数百万元，钱怎么被划走的？能追回吗？ [Hackers use AI to breach 50-plus payment ports; a company loses millions of yuan — how was the money moved, and can it be recovered?]. [news.qq.com](https://news.qq.com/rain/a/20261227Q05AK900)

We could not open the original Caixin article or the Bloomberg and SCMP pieces, which were blocked or paywalled. Facts were cross-checked against English- and Chinese-language reports that cite them. The HKMA measures and the Wall Street Journal report are also relayed from Bloomberg and other coverage, not from the originals.
