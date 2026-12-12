---
title: robots.txt AI Training Opt-Out Backed by Google and Three Others
subtitle: Only Anthropic applies it now; Microsoft starts Feb 1, 2027, and Google targets 2027.
date: 2026-12-13
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# robots.txt AI Training Opt-Out Backed by Google and Three Others

_Only Anthropic applies it now; Microsoft starts Feb 1, 2027, and Google targets 2027._

## Executive Summary

> [!callout]
> Google, Microsoft, OpenAI and Anthropic have said they will support a shared signal: a `User-Agent: __usage_ai-training` group in a website's robots.txt file, read as a refusal to have the content used for generative AI training. Each company announced the plan in its own blog post or help page on October 30, 2026. The specification is an individual Internet-Draft that Anthropic's Kevin Kelley submitted to the IETF, and its current version, -01 of November 16, states that it is "not endorsed by the IETF and has no formal standing."

> The start dates differ. Anthropic began reading the signal on October 30. Microsoft has named February 1, 2027. Google says it aims to support the control "in 2027", and OpenAI says only "in the coming months". The signal does not stop crawlers from fetching pages, and nothing forces a company that ignores it to comply.

> None of the four announcements says what happens to data already used for training. The draft says the robots.txt in effect when an asset was retrieved decides that asset's preference. Pebblous's view is that a dataset which did not keep the robots.txt from collection time has no way to show later that it respected the signal.

## Google, Microsoft, OpenAI and Anthropic Each Announce Support on October 30

Google published "Supporting a shared AI training control for websites" on the Search Central Blog on October 30, under John Mueller's name. Instead of managing directives for each AI developer, Google said, sites will be able to "use a shared 'policy token' within robots.txt to set broad preferences across participating AI providers." Google's post does not give the token's name and does not name any other company. The only reference to others is the line "Other AI providers can handle it similarly."

OpenAI published "Making it easier for websites to express AI training preferences" the same day. OpenAI wrote that it was "joining other participants in the working group" but did not name them. It said the new signal "will not replace the controls we already provide through robots.txt" and added: "We encourage other AI providers to honor the signal."

Microsoft's Bing blog post, "Your content, your choice: clearer preferences for training and grounding", prints `User-Agent: __usage_ai-training` with `Disallow: /` as its example of a site-wide training opt-out. The post links to the IETF AI Preferences (AIPREF) working group and to Kelley's draft. Anthropic said on a Claude Help Center page that "As of October 30, 2026, Anthropic has begun recognizing a machine-readable signal."

The grouping of the four into one story comes from press coverage. Jon Henshaw of Coywolf, a US search industry outlet, reported on November 1 that the four companies "back a shared robots.txt AI training signal." The article cites no joint statement either; it links separately to the Google, OpenAI and Microsoft posts and to the IETF draft. Four company documents from the same day pointing at the same token can be verified. A document signed by all four together cannot.

## Anthropic Engineer Kelley's IETF Draft -01 Has No Standards Status

The specification is titled "Machine-Readable Training Preference Signal" and its document name is draft-kelley-aipref-training-preference-signal. Its sole author is Kevin Kelley of Anthropic. The first version, -00, appeared on the announcement day, October 30, and the current version, -01, on November 16. Version -01 expires on May 20, 2027.

The IETF Datatracker classifies the document as an individual submission. The AIPREF working group has not adopted it, and it has not been through the group's consensus process. The document header says "Intended status: Standards Track", but the Datatracker's intended RFC status field reads "(None)". The draft's own boilerplate says the Internet-Draft is "not endorsed by the IETF and has no formal standing" in the IETF standards process.

The definition of training comes from the AIPREF working group's vocabulary draft (draft-ietf-aipref-vocab-08). Kelley's draft defines AI training as "Using an asset to modify the learned parameters of a generative AI model." Microsoft describes its training preference in the same words. Because the definition is limited to generative models, the draft's wording alone does not settle whether training a non-generative model, such as a classifier or a ranking model, falls under the signal.

## The __usage_ai-training Group Uses Plain RFC 9309 Syntax, and `User-Agent: *` Does Not Count

Kelley's draft reuses the syntax of RFC 9309, the Robots Exclusion Protocol. It adds no new directive; the special token `__usage_ai-training` goes where a crawler name would normally go. The draft's example excludes the whole site from training and allows only a press-kit folder.

```
User-Agent: __usage_ai-training
Disallow: /
Allow: /press-kit/
```

The draft sets out three interpretation rules. First, "wildcard groups (i.e., User-Agent: *) MUST NOT be interpreted as matching the policy token." A site that already has `Disallow: /` under `User-Agent: *` still has to write this group separately to state a training opt-out. Second, "This policy token is not a directive for crawling behavior." To stop a crawler from fetching pages at all, a site still has to block it by its own name, such as GPTBot or ClaudeBot. Third, "The preferences that apply to an asset are those expressed in the robots.txt file in effect when the asset was retrieved."

The draft also says that "Private agreements MAY override preferences expressed via this mechanism." If a site operator and an AI company have signed a separate licence, the contract comes before the opt-out in robots.txt.

How the shared token relates to each company's existing tokens is up to each company. Google said that if a site opts out through the shared token and Google-Extended "is not explicitly specified", it plans to treat that as if the site had disallowed Google-Extended. Anthropic said that for ClaudeBot it treats "rules that name it directly as more specific than the general signal," so those rules apply even when they differ from the shared signal. Besides robots.txt, Microsoft also describes a page-level opt-out using the meta tag `<meta name="Bingbot" content="ai-training:disallow">` or the `X-Robots-Tag` header.

## Anthropic Already Applies It, Microsoft Starts February 1, 2027, Google and OpenAI Give No Date

The table records each company's start date in the wording of its own announcement. Microsoft is the only one to give a firm date.

| Company | Start (as stated by the company) | Relation to the company's existing controls |
| --- | --- | --- |
| Anthropic | Began recognizing the signal October 30, 2026; rolling out across its services over time | Rules that name ClaudeBot take precedence over the shared signal |
| Microsoft (Bing) | New preferences take effect February 1, 2027 | After March 1, 2027, NoArchive and NoCache are no longer read as training or grounding preferences |
| Google | Aims to support it "in 2027"; no specific date | An opt-out from a site that does not specify Google-Extended is treated as a Google-Extended disallow |
| OpenAI | Aims to implement it "in the coming months"; details to follow | Existing robots.txt crawler controls stay in place |

Coywolf reported that Google "plans to support it sometime in early 2027." Google's own post says: "We aim to support this new control along with other AI providers in 2027, and will provide updates on our progress." It does not say whether that means early, mid or late 2027.

Microsoft's schedule has more steps. Microsoft splits training and grounding into two independent preferences. Grounding means using content as input when an AI answer is generated, and it can be stated only with a page-level tag (`ai-grounding:disallow`), not in robots.txt. Temporary grounding transition settings open in Bing Webmaster Tools on December 15, 2026, and the new preferences "begin taking effect" on February 1, 2027. After March 1, 2027, Bing stops reading NoArchive and NoCache tags as training or grounding preferences, and the remaining temporary settings expire on September 30, 2027.

## Data Already Trained On, Enforcement and Payment Fall Outside All Four Announcements and the Kelley Draft

Neither the Google, OpenAI, Microsoft and Anthropic announcements nor Kelley's draft say what happens to data already used for training. Google and OpenAI do not mention the question. Microsoft says the preferences cover whether content "can be used for future AI generative model training" and that it "will honor the new preferences as it crawls." Under the draft's retrieval-time rule, an opt-out does not apply to pages that were fetched before the site added the group.

There is no enforcement either. The signal is a preference that companies have promised to honour voluntarily, and the draft itself says it has no standards status. Coywolf's subheadline notes that "the signal isn't enforceable," and the article says sites "must also use services like Cloudflare's Bot Mitigation service if they want to stop bots that ignore and bypass site directives." Anthropic adds: "Because standards in this space are still evolving, the way we read and apply these settings may change too."

Compensation is not addressed. Microsoft writes that "Neither choice guarantees inclusion, traffic, or payment," that the preferences do not change eligibility for regular Bing search results, and that "They do not establish licensing or payment arrangements."

The table below is Pebblous's sorting of the documents and commitments in this story into confirmed, draft and target.

| Document or commitment | Content | Status |
| --- | --- | --- |
| RFC 9309 | Robots Exclusion Protocol (robots.txt syntax) | Published standard (2022) |
| AIPREF vocabulary draft | Definitions of AI training and other uses | Working group draft, under discussion |
| Kelley draft -01 | The `__usage_ai-training` token and its interpretation rules | Individual draft, no formal standing |
| Anthropic | Recognizing the signal since October 30 | In effect (company policy) |
| Microsoft | Takes effect February 1, 2027 | Date fixed (company notice) |
| Google | Support in 2027 | Target |
| OpenAI | In the coming months | Target, no date |

None of these rows is a legal obligation. What the law requires of companies that train on web data is set country by country. In Europe, the EDPB's draft guidelines on web scraping recommend leaving out sites that have refused scraping through robots.txt.

The draft does not name who must honour the signal either. It defines two roles: the service operator, which publishes a robots.txt file and expresses a preference, and the consumer, "An entity that interprets preference signals that a service operator expresses". By that wording, AI developers beyond the four companies, or firms that collect web data themselves, could act as consumers, but so far only the four companies have said publicly that they will read the signal. Site operators are under no obligation to add the group.

## The Retrieval-Time Rule Means Web Datasets Need Their robots.txt Records

Kelley's draft does not make record-keeping mandatory. But because the robots.txt in effect at retrieval decides the preference, anyone training on web data needs the file from collection time to show that the signal was respected. A site can change its robots.txt at any time, and downloading today's file months later says nothing about what it said at collection.
