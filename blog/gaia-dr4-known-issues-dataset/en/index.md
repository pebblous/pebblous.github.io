---
title: ESA Releases Gaia DR4 Star Catalog With 35 Known Issues Listed
subtitle: ESA opened 400 TB of data on 2.8 billion sources and, the same day, posted known defects such as duplicates and missing values, with workarounds
date: 2026-12-17
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# ESA Releases Gaia DR4 Star Catalog With 35 Known Issues Listed

_ESA opened 400 TB of data on 2.8 billion sources and, the same day, posted known defects such as duplicates and missing values, with workarounds_

## Executive Summary

> [!callout]
> The European Space Agency (ESA) released Gaia DR4, the fourth data release from its Gaia space telescope, and on the same day opened a "known issues" page listing the defects still in it. DR4 covers 2.8 billion sources observed over 66 months, from July 2014 to January 2020, with their positions, brightness, motions and individual observation time series. It comes to about 400 TB. The release date was 2 December 2026.

> The known issues page lists 35 items in 13 categories. The main catalogue table still holds 118,920 pairs of duplicate sources lying within 0.12 arcseconds of each other, and about 3.54 million sources with binary-star solutions are missing their parallax and proper motion because of a table-generation bug. A flag saying a radial-velocity time series exists is set on 296.46 million sources, while only about 40 million actually have one. For most items ESA gave a query that picks out the affected rows or named a table to use instead.

> A few points need care. ESA did not announce a defect count; 35 is the number of items on the page. The missing-parallax item's title says "nearly 3 million", but the three groups in its body add up to 3,536,522. The figure of 1.5 trillion observations appears in press coverage of ESA's announcement and could not be found on an ESA page. Gaia data is licensed under CC BY-NC 3.0 IGO, which makes non-commercial use the default.

## ESA Releases Gaia DR4

ESA reopened the Gaia Archive at noon Central European Time on 2 December 2026 and published DR4. Gaia is an astrometry satellite launched in December 2013 from Kourou, French Guiana. From the Lagrange point L2, about 1.5 million km from Earth, it scanned the whole sky repeatedly. According to the Max Planck Institute for Astronomy (MPIA), Gaia measured the positions, motions, brightness and spectra of stars with two telescopes pointing in different directions and a camera of 106 CCDs, about a billion pixels.

The release is described in the overview paper "Gaia Data Release 4. Content and Properties" (arXiv 2612.06191). It is authored by the Gaia Collaboration, 470 people with A.G.A. Brown as first author. The paper appeared on arXiv on 3 December and has been accepted by the journal A&A. According to the paper, DR4 contains astrometry, photometry, radial velocities and time series for 2.8 billion sources brighter than about G = 23, and a high-quality subset of 2 billion of them is packaged separately. The data was processed by the Gaia Data Processing and Analysis Consortium (DPAC), which MPIA says involves about 400 European researchers.

The biggest change from earlier releases is the publication of individual observations. MPIA explains that previous catalogues gave an average value per star, while DR4 publishes every individual measurement for every source. That means about 130 billion individual position measurements, nearly as many brightness measurements, and just under 7 billion spectra for radial velocities. The time series are why the release grew to 400 TB. Press reports on ESA's announcement put the total number of observations at about 1.5 trillion.

The paper also gives the main outputs in numbers. Radial velocities are published for 250 million sources down to about GRVS = 16, of which 85 million are considered reliable. Of 281 million variable-source candidates, 27 million are classified into 36 variability types. There are 33 million entries for sources that a single star cannot explain, such as binaries, including several thousand exoplanet and substellar companion candidates. The release also includes 5 million quasar candidates, 8 million galaxy candidates and 437,000 solar system objects, comets and Kuiper Belt objects among them.

## Gaia DR4 Arrives With 35 Known Issues on Release Day

On release day ESA opened a page titled "Known issues with the Gaia DR4 data" on its Gaia site, cosmos.esa.int. The header says the list covers problems that could not be fixed in the official release and problems found after the data and documentation were published, and it asks users to report anything they find to the Gaia Helpdesk. All 35 items are marked as posted on 2 December 2026. Limitations already known and documented at release time are summarized on a separate DR4 content page.

Each item title starts with a category name. There are 13 categories. Non-single stars such as binaries lead with 7 items, followed by astrophysical parameters with 5 and source environment analysis with 4. Photometry, synthetic photometry and variability have 3 each; astrometry, solar system objects and performance verification have 2 each; and catalogue integration, the reference frame, residual images and spectroscopy have 1 each.

The defects take several forms. Some values are empty (missing parallax and proper motion, 51 blank residual images). Some are wrong (astrophysical parameters for 71,213 sources). In some cases a flag saying "this data exists" disagrees with the data itself (the radial-velocity and photometric time series flags). In others the unit or time reference differs from the documentation. The phase angle in the solar system object observation table is stored in radians rather than the documented degrees, and the timestamps in the astrophysical parameter time series table are nanosecond values on the on-board mission timeline (OBMT) instead of barycentric coordinate time (TCB).

The smallest item concerns a single asteroid. The near-Earth asteroid (433) Eros appears twice in the solar system object table under the same identifier, and ESA says only the record with 329 observations is correct. Items affecting hundreds of millions of rows and an item affecting one row sit side by side in the same format.

## Gaia DR4 Keeps 118,920 Duplicate Pairs and a Misleading Radial-Velocity Flag

The three items touching the most rows are the duplicate sources, the missing parallaxes and the radial-velocity time series flag. The first two arose in sources that are hard to process. Most duplicates came from the steps that separately analyse crowded fields and source environments, and the missing parallaxes affect only sources that went through the processing path for non-single stars such as binaries. The radial-velocity flag is a different kind of problem. In that item the time series are fine; what is wrong is the flag that says a time series exists.

### 3.1. 118,920 Duplicate Pairs Left in the Main Catalogue

DR4 treats two sources within 120 milliarcseconds (0.12 arcseconds) of each other as duplicates. According to ESA, duplicates were supposed to be marked with a separate field in other tables and kept out of the main catalogue table `gaia_source` entirely. Yet 118,920 pairs closer than 120 milliarcseconds remain in that table. In 87,970 pairs, a source found separately by the source environment and crowded-field analyses was added without being matched to the main list, so both copies went in; ESA says these can be picked out with the `both_in_gaia_source` field of the cross-match table. About 20,000 pairs fell below the threshold when their positions were replaced with values from another processing module, and about 8,000 pairs are separated by exactly zero.

### 3.2. About 3.54 Million Sources With Binary Solutions Lack Parallax

ESA says a bug in building the `gaia_source` table caused sources whose astrometric solution came from the non-single-star pipeline to be published without parallax and proper motion. The item title says "nearly 3 million", but the body lists 2,995,624 sources with JerkColour solutions, 539,790 with OrbitalPoorlyConstrained solutions and 1,108 with AstroSpectroSB2 solutions, a total of 3,536,522. The values themselves were not lost. ESA provides a query that joins them back by source identifier from the non-single-star tables (`nss_acceleration_astro`, `nss_two_body_orbit`), where they remain.

These gaps are not scattered at random. Every affected source received a particular type of binary solution. Anyone who keeps only rows with a parallax will drop those binaries from the sample wholesale.

### 3.3. A Radial-Velocity Time Series Flag Set on 296 Million Sources

The `has_epoch_rv` field in the `all_source_flags` table was meant to mark sources for which a per-epoch radial-velocity time series is provided. According to ESA, those time series were computed only for sources brighter than GRVS = 14. An error set the field to true regardless of whether a time series is actually present, so it is on for 296,460,293 sources. About 40 million actually have one. A list built on the flag alone brings along roughly 250 million empty time series. ESA advises also checking whether `all_source_rvs.external_apparent_grvs` is below 14.
