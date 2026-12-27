---
title: NIST AI 300-1 Draft Leaves Data Quality Evidence Optional
subtitle: One of seven dataset fields is required; quality evidence is optional
date: 2026-12-27
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# NIST AI 300-1 Draft Leaves Data Quality Evidence Optional

_One of seven dataset fields is required; quality evidence is optional_

## Executive Summary

> [!callout]
> The U.S. National Institute of Standards and Technology (NIST) has drafted a standard template for documents that describe AI datasets to outside readers, and in that template evidence of data quality is a field you may leave blank. NIST AI 300-1 ipd, released by NIST on July 29, is the first initial public draft to come out of the "AI Standards Zero Drafts" pilot. Its dataset template has seven root fields, and only one of them, Identification, is rated Required. Evaluation, the field for evidence of quality and fitness for use, is Optional. Composition and Provenance and Dataset Governance are Recommended.

> In its preface NIST says the document is a voluntary standard and that its "required" carries no regulatory intent. The word only names what a document must contain before it can claim to follow the standard. Public comments closed on September 16. NIST wrote that it will hand the final version to INCITS/AI, the committee that represents the United States in ISO/IEC JTC 1/SC 42, and will stop maintaining the document after that. No obligation is in force today.

> Annex A.2 of the same document, the "default profile," rates the fields differently. It raises Composition and Provenance to Required and Evaluation to Conditionally Required: if a dataset has even one defined intended use, the document must record how quality was validated and what the validation found. The author of the document, however, chooses whether to claim conformance to the base template or to a profile. A data card that claims only the base template can leave the Evaluation field empty and still say it follows the standard.

## 1. NIST AI 300-1 ipd Opens the "AI Standards Zero Drafts" Series

The full title of [NIST AI 300-1 ipd](https://doi.org/10.6028/NIST.AI.300-1.ipd) is "Guidelines and Templates for Public-Facing AI Documentation." The cover is dated July 2026 and names NIST's Razvan Amironesei and Jesse Dunietz as authors. [CADE reported on August 3](https://cadeproject.org/updates/nist-seeks-public-feedback-on-draft-guidance-for-ai-documentation/) that NIST had released the draft and was seeking comments. "ipd" stands for initial public draft.

According to the preface, NIST launched the AI Standards Zero Drafts pilot in March 2025. The idea is to pick topics with a settled scientific base, write a standard draft early with stakeholder input, and then submit it as a proposal to private-sector-led standards bodies. NIST chose two topics from community input. One is this documentation work for AI datasets and models; the other is a standard for AI testing, evaluation, verification and validation (TEVV). The [NIST pilot page](https://www.nist.gov/artificial-intelligence/nists-ai-standards-zero-drafts-pilot-project-accelerate-standardization) still lists the TEVV work as a draft outline.

The scope covers documentation of AI datasets and models that is meant to be published. It applies to every model type, from generative AI and large language models to predictive machine learning models. A dataset or model can itself be private; public-facing documentation about it is still in scope. Documentation of whole AI systems is excluded, which NIST explains by the lack of mature prior research at the system level.

The document binds no one. The preface states that it and any standard derived from it are voluntary, and that words such as "shall" and "requirement" do not signal regulatory intent or a federal mandate. They describe what must hold for an organization's claim that its documentation conforms to the standard. The audience is dataset and model providers that choose to adopt it.

## 2. NIST AI 300-1 Dataset Template: Seven Fields, One Required

Table 1 in Section 5.2 of the draft is the dataset documentation template. It has seven root fields, each rated Required, Recommended or Optional. Section 5.1 says a Required field must be present in the document and filled in. A Recommended field should be filled in most cases but is not mandatory. For an Optional field there is no expectation that it will be filled at all.

In the table below, the middle column gives the rating in Section 5.2 and the right column gives the rating in the default profile in Annex A.2 of the same document. Field descriptions are condensed from the draft's definitions.

| Root field (draft definition) | Base template (5.2) | Annex A.2 default profile |
| --- | --- | --- |
| 1. Identification: information that uniquely identifies the dataset or states the conditions under which it was created | **Required** | Required |
| 2. Intended Use: the applications the dataset was designed for | Optional | Conditionally Recommended (raised) |
| 3. Usage Rights and Restrictions: terms and rights for use, sharing and modification | Optional | Conditionally Required (raised); a license is required if the dataset is offered externally under specific terms, otherwise Recommended |
| 4. Composition and Provenance: what the dataset contains and how it was made | Recommended | **Required** (raised) |
| 5. Evaluation: evidence about the dataset's quality and fitness for use | Optional | **Conditionally Required** (raised) |
| 6. Maintenance and Monitoring: procedures and responsibilities for upkeep and curation after release | Optional | Conditionally Recommended (raised) |
| 7. Dataset Governance: practices the providing organization followed across the lifecycle | Recommended | Recommended |

Table 1 defines Evaluation as evidence "about the dataset's quality and fitness for use." The draft says the field can describe evaluation activities carried out during or after data collection and processing. Quality information also reaches into Composition and Provenance, which the draft says can include information on "efforts to ensure high-quality data." Of the two fields that can hold quality information, one is Recommended and the other is Optional.

The draft deliberately separates Usage Rights and Restrictions from Dataset Governance. The first covers the terms other organizations must follow when they use the dataset; the second covers the internal practices the provider itself followed while building and releasing it. The model template (Section 5.3, Table 2) has eight root fields. There, too, Identification is the only Required field, model evaluation is Optional, and only governance is Recommended.

## 3. NIST Cites Flexibility for the Optional Evaluation Rating

Section 5.1 of the draft says the template is designed to "maximize flexibility" because it is meant to be used in every context. That is why it lists only root fields and rates most of them Optional. Sub-fields and stricter Recommended or Required conditions go into the default profile in Annex A. The draft argues a profile can afford to be more prescriptive, since an organization working in a context where it does not fit can always switch to a modified or different profile.

Section 6 defines a profile as a document that narrows the template for a context such as a dataset or model type, a risk level or a regional policy. Governments, industry groups and individual companies can all write one. A profile can only raise ratings: Optional to Recommended or Required, Recommended to Required, never the reverse. In the draft's own example, a profile for medical datasets would likely make the privacy policy field Required, while a profile for astronomical image datasets would likely leave the same field Optional.

In the preface NIST writes that many stakeholders, especially in industry, said standardized documentation practices would cut the time and effort spent producing and reading documentation. It adds that the document's "few requirements" are meant to fit documentation into an organization's existing workflow. The Optional rating for Evaluation follows from that design choice. Among the public comments, we found none that directly challenged the rating structure of the dataset template.

## 4. Annex A.2 Default Profile Raises Evaluation to Conditionally Required

Annex A is a default profile written by NIST itself. Section A.1 says its tables raise the Section 5 ratings in places, because the Section 5 tables were built for maximum flexibility while a default profile can be more prescriptive. NIST says it built the profile from stakeholder input so that it would serve as a sufficient common baseline in many contexts.

In the dataset profile (Table A.2.1), Composition and Provenance becomes Required. Its Sensitive Data sub-field (4.2) is Required for any dataset known to contain personally identifiable information. Evaluation is Conditionally Required, and the condition sits on sub-field 5.1.1, Data Validation. That field records how the dataset's quality and fitness for its intended uses were measured and what the measurements showed. It is Required if the dataset is meant to support at least one defined task, application or use case, and Optional otherwise. Risk and Impact Analysis (5.3) is Required if negative impacts from this dataset or similar datasets have been publicly documented.

Some quality fields stay Optional even in the default profile. Data Quality Control (4.9), under Composition and Provenance, records how errors, mislabeled items and noise were found and handled, and it is rated Optional. Within Data Analysis (5.1), analyses such as label consistency and data balance are listed as Recommended even when 5.1.1 is not Required. Dataset Governance remains Recommended.

Which of the two rating tables applies is up to whoever writes the document. Section 6 asks a document that claims conformance to state whether it follows the Section 5 base template or a named profile. A document claiming the base template meets the bar with Identification alone. A document claiming the default profile must report validation results for any dataset with a defined use. A footnote in the draft adds that a conformity assessment scheme could make a profile's Recommended fields Required.

## 5. Comments Closed Sept. 16; INCITS/AI and ISO/IEC SC 42 Come Next

The draft's note to reviewers said comments received by September 16 would be considered, and that later comments might still inform the standards process. Comments were taken by email and become part of the public record. The note also asks commenters to disclose if they used an AI assistant to write their comments.

The preface lays out the next steps. NIST publishes a final version that reflects the comments and hands it to INCITS/AI, the private-sector-led committee that represents the United States in ISO/IEC JTC 1/SC 42. SC 42 is the subcommittee responsible for AI standards at ISO and IEC. If INCITS/AI proposes the document as a new work item and SC 42 accepts it, it then goes through the usual consensus process for international standards. NIST says it will not maintain the document after that and will be one voice among many in SC 42 and INCITS/AI.

As of December 27, nothing is final. The NIST pilot page, last updated December 9, still lists the document as an initial public draft and announces no final version. The same page says the draft is likely to change during formal standardization. The seven fields and their ratings could shift through the final version, SC 42 review and international ballots. The draft says it will take its definitions of AI systems and models from ISO/IEC 22989, an existing SC 42 terminology standard, so it is built to sit inside the SC 42 family of standards.

## 6. Why Pebblous Is Watching NIST AI 300-1

If NIST AI 300-1 becomes an international standard, the field names and order of data cards could settle into a common SC 42 format. The draft does not mention the ISO/IEC 5259 data quality series. Because both would be handled in SC 42, Pebblous expects the quality measures in [ISO/IEC 5259-2](/project/ISO5259/5259-2-cheetsheet-01/en/) to become a reference point for deciding what goes into the Evaluation field. That link is Pebblous's outlook, not a plan written into the draft.

What data practitioners can check now is the Evaluation field on their data cards. Under the draft, a card can leave it empty and still claim the base template. For a dataset with a defined use, though, NIST's own default profile asks for validation methods and results. In sectors likely to write their own profiles, such as healthcare, finance and public procurement, ratings could rise further. Pebblous's view is that a team that records composition and provenance and also measures and keeps label consistency, class balance, duplicates and error handling will be able to fill the Evaluation field under whichever profile it meets.

Pebblous DataClinic diagnoses a dataset's distribution, duplicates, empty regions and outliers and maps the results to ISO/IEC 5259-2 quality characteristics. Those results are material for the default profile's Data Analysis (5.1) and Data Validation (5.1.1) fields, and for Data Quality Control (4.9), which stays Optional in the base template. A field for quality evidence can be Optional; producing the evidence is still work that happens on the data side.

The regulation and standards strand (DQ-3) of our data quality series follows what rules ask organizations to record about training data. The previous post, "[New York Signs AI Training Data Transparency Act, With Summaries Due Jan. 1](/blog/new-york-ai-training-data-transparency-act/en/)," covers disclosure duties for generative AI developers, and "[EU AI Act Training Data Standard prEN 18284 Is Still a Draft](/blog/pren-18284-eu-ai-act-article10-data-standard/en/)" tracks the European standard for Article 10 of the EU AI Act. How another NIST document, the AI Risk Management Framework, relates to data quality is covered in the report "[AI Risk Management Is Really a Data-Quality Problem](/report/nist-ai-rmf-data-quality/en/)." Other posts in the series are on the [data quality series hub](/series/data-quality/en/).

<!-- stat-card -->
**Editor's Note** — Field ratings, definitions, profile rules, conformance claim conditions, the comment deadline and the INCITS/AI and SC 42 path were checked against the preface, Section 5 Tables 1 and 2, Section 6 and Annex A.2 Table A.2.1 of the NIST AI 300-1 ipd PDF. The July 29 release date rests on the PDF cover (July 2026), CADE's report and secondary sources; we did not locate a Federal Register notice. We found no public information on the content of comments received after September 16 or on a schedule for the final version.

## References

- 1.Amironesei, R., & Dunietz, J. (2026-07-29). _Guidance and Templates for Public-Facing AI Documentation_ (NIST AI 300-1 ipd). National Institute of Standards and Technology. [DOI: 10.6028/NIST.AI.300-1.ipd](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.300-1.ipd.pdf)
- 2.National Institute of Standards and Technology. (2026-12-09). [NIST's AI Standards Zero Drafts Pilot Project to Accelerate Standardization](https://www.nist.gov/artificial-intelligence/nists-ai-standards-zero-drafts-pilot-project-accelerate-standardization). nist.gov
- 3.CADE. (2026-08-03). [NIST Seeks Public Feedback on Draft Guidance for AI Documentation](https://cadeproject.org/updates/nist-seeks-public-feedback-on-draft-guidance-for-ai-documentation/). cadeproject.org
