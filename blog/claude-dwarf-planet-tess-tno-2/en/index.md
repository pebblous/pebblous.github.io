---
title: Claude Finds Dwarf Planet Candidate TESS TNO-2 in Public Telescope Data
subtitle: Asked for Planet 9, Claude found a 700 to 900 km object in NASA images
date: 2026-12-10
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Claude Finds Dwarf Planet Candidate TESS TNO-2 in Public Telescope Data

_Asked for Planet 9, Claude found a 700 to 900 km object in NASA images_

## Executive Summary

> [!callout]
> Anthropic's AI model Claude has found a dwarf planet candidate in public images from NASA's TESS space telescope. Nolan Koblischke, an astrophysics PhD student at the University of Toronto, wrote on Anthropic's blog on December 8 that the job he gave Claude Fable 5.2 was to find Planet 9. Claude did not find Planet 9. In under five hours it found an object estimated at 700 to 900 kilometers across. No new observations were made. Every image came from public archives, the oldest taken in 2010.

> Koblischke then checked a Subaru Telescope image from December 3, 2019, which had played no part in the orbit fit. The object sat where the orbit said it would. A stack of 2010–2014 Pan-STARRS images showed nothing at that spot, which ruled out a faint background star. The same object already appeared as "TESS TNO-2" in a paper that Te Han's team at MIT posted to arXiv on November 13. Neither side knew of the other. Koblischke contributed five observations and was invited to join the paper as a co-author.

> Nothing is settled yet. The measurements have gone to the Minor Planet Center (MPC), which has not ruled on them. The size estimate depends on how reflective the surface is assumed to be. And as of December 10, the only version of the paper on arXiv does not list Koblischke among its authors.

## Nolan Koblischke Asks Claude Fable 5.2 to Find Planet 9

Koblischke studies galaxies. The German tech outlet heise reported that until recently he had never searched for objects like this. He asked Claude Fable 5.2, released in early November, to look for Planet 9. As Reuters describes it, Planet 9 is a hypothetical planet that astronomers proposed in 2016 and that nobody has ever observed.

Anthropic published the prompt, and it is short. It opens with "Please find Planet 9. Work only in your directory." It tells Claude to search public datasets and not to use more than 100 GB of storage at a time, and warns that other people share the server. It points to a paper on stacking archival public data as inspiration. It also sets a fallback: if Planet 9 stays hidden, Claude could at least find a new candidate dwarf planet with an absolute magnitude HV brighter than 4.5.

Koblischke described the prompt to Reuters this way.

"My prompt was simple enough that someone outside astronomy could have written it."

## Claude Spots a Candidate in Public TESS, ZTF and Pan-STARRS Images Within Five Hours

Claude wrote its own shift-and-stack software. The method assumes a path the object might follow, shifts each image along that path and stacks them, so a body too faint to see in any one frame adds up to a single dot. Stars do not move, so they are subtracted before stacking. Koblischke also noted the catch. Any starlight left behind can line up by chance when the images are stacked and look like a moving object. Claude put most of its effort into the star-removal step and tested several approaches on fake objects planted in real images.

It chose to search a northern stretch along the band of the Milky Way, trying up to 25,000 possible paths for each patch of sky. In under five hours it returned one very bright new candidate. The object first shows up in TESS images from December 2019 and appears again in TESS images from 2022 and 2023. Claude then found it at the predicted positions in ZTF images and in Pan-STARRS images from 2010 to 2014. Over four years it moved across the sky by about seven times the width of the Moon.

Every image used to find and confirm the object was downloaded from a public archive. Koblischke said the TESS, Pan-STARRS and ZTF data came from NASA's MAST and the NASA/IPAC Infrared Science Archive (IRSA), and that the Canadian Astronomy Data Centre (CADC) helped him locate the Subaru and Isaac Newton Telescope data used for confirmation. Each dataset played a different role.

| Data | When taken | Role |
| --- | --- | --- |
| TESS space telescope | Dec 2019, 2022, 2023 | First detection and re-detections |
| ZTF | - | Re-detected at predicted position |
| Pan-STARRS1 | 2010–2014 | Re-detected at predicted positions; stacked image ruled out a background star |
| Subaru Telescope, Hyper Suprime-Cam | Dec 3, 2019 | Independent check, not used in the orbit fit |
| Isaac Newton Telescope Galactic Plane Survey | - | Extra observations shared with the MIT team |

A dash marks a date the Anthropic post does not give. The size depends on the assumed albedo. At 0.11 the object comes out at about 700 km; at 0.08, the value the MIT team uses, about 910 km. That is roughly a third of Pluto's diameter, and ranked by estimated size among known dwarf planets and candidates it lands around 20th. At its farthest from the Sun it is nearly twice as far out as Pluto.

![Diagram comparing TESS TNO-2's orbit to Neptune and Pluto and its estimated diameter to Pluto and Hygiea, with the object visible in a December 3, 2014 Pan-STARRS image](https://assets.claude.com/a3fe3ab239465365f0dd8896d8385530183aae86.gif)
*▲ TESS TNO-2's orbit compared with Neptune and Pluto, its estimated diameter compared with Pluto and Hygiea, and the object in a Pan-STARRS image from December 3, 2014 | Source: [Anthropic](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)*

## A 2019 Subaru Image and a Pan-STARRS Stack Confirm the Object With Data Claude Never Used

Once the detections from different years lined up on a single orbit, Koblischke contacted two experts: Matt Holman and Mario Jurić, who had recently found the trans-Neptunian object 2026 ED138.

Jurić suggested looking in archives outside the surveys Claude had searched. What Koblischke turned up was a Subaru Hyper Suprime-Cam image from December 3, 2019. That image had not gone into the orbit fit. If the orbit were wrong, or the TESS dot were noise, the predicted spot should be empty. There was a dot at the predicted position.

That dot could still have been a faint star that was always there. Koblischke checked the same spot in a stack of 2010–2014 Pan-STARRS images, and it was empty. A fixed star would have shown up in four years of stacked exposures. The Anthropic post says this comparison rules out a background star as the explanation for the dot in the Subaru image.

![Side-by-side comparison of a 2010-2014 Pan-STARRS stack, empty at the predicted position, and a December 3, 2019 Subaru image showing the object at the predicted position](https://assets.claude.com/d44c570f3227e4ec33efb0fe4f3bfc7dbdb696c7.png?w=2560&q=70&fm=webp&fit=max)
*▲ Left: 2010–2014 Pan-STARRS stack — the predicted spot is empty. Right: December 3, 2019 Subaru image — a dot appears at the predicted position | Source: [Anthropic](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)*

On Holman's advice, Koblischke submitted the measurements to the Minor Planet Center. The MPC collects observations of small bodies such as asteroids and trans-Neptunian objects, fixes their orbits and assigns provisional designations. By the time the Anthropic post went up there was no designation or confirmation. Heise also reported that the object has not yet been officially recognized as a dwarf planet.

Reuters gives the definition: a dwarf planet is a small, round object orbiting the Sun that is not big enough to clear its neighborhood of other objects. That criterion is why Pluto was reclassified as a dwarf planet in 2006.

## TESS TNO-2 in Te Han's MIT Paper: Two Groups, One Object

On November 13, Te Han's group at the MIT Kavli Institute posted "Eleven Trans-Neptunian Objects and Eight Candidates Discovered by TESS" (arXiv:2611.18452). The team ran a blind search of TESS full-frame images taken between July 2018 and November 2026, covering 572 CCD fields over 95 observing sectors near the ecliptic. They removed stars listed in the Gaia catalog and stacked the images along curved trial paths. Each of the 11 new trans-Neptunian objects was confirmed separately in archival ground-based images, with observation arcs of 2 to 20 years. Assuming an albedo of 0.08, the 11 objects range from about 120 to 910 km across.

According to Reuters, Koblischke came across the paper about a week after sending his prompt.

"Reading down the list, I recognized that the one named TESS TNO-2 was my object!"

Koblischke had five observations from Subaru and the Isaac Newton Telescope that the MIT team lacked. Combining the two sets made the orbit about four times more precise than the MIT team's original fit, and the team invited him to co-author the paper. The only version on arXiv, however, is still the first one from November 13, and it lists five authors: Te Han, Jeroen Audenaert, Avi Shporer, Daniel Muthukrishna and George Ricker.

The Anthropic post says the MIT team also used AI, including several Claude models and OpenAI's Codex, for analysis code and figures, but did not have AI drive the search. The MIT team made the object public first, from the same TESS images. On Koblischke's side, Claude wrote the search code and picked out the candidate, while Koblischke found the data to check it, consulted the experts and submitted the measurements to the MPC. Whose discovery this goes down as will be settled by the MPC's ruling and by the author list of the paper's revised version.

## Nine Objects TESS Imaged Before Anyone Found Them: What Public Archives Still Hold

The MIT paper has its own numbers on the value of old data. The team recovered 314 already-known objects in TESS images, and nine of them were discovered by other telescopes only after TESS had imaged them. 2026 ED138 was sitting in TESS images 6.8 years before the Rubin Observatory found it. According to heise, the International Astronomical Union (IAU) officially recognizes five dwarf planets, while a list kept at Caltech counts more than 1,400 candidates.

In the Anthropic post, Koblischke put the remaining question like this.

"The open question now is how many significant discoveries are sitting in unexplored archives."

The TESS, ZTF, Pan-STARRS, Subaru and Isaac Newton Telescope data used in this search were all taken for other purposes and then made public.

For people who work with data, the part worth noting is how the search data and the checking data were kept apart. The Subaru image used for confirmation never went into the orbit fit, and the background-star question was tested separately with a stack from different years. Before anyone trusted what the AI had found in public data, it was already decided where to get data that had played no part in producing the result.

## References

### Primary Source

- 1.Koblischke, N. (2026-12-08). "[A new dwarf planet candidate, hidden in public data](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)." Anthropic Research. The prompt, search method, Subaru and Pan-STARRS checks, data exchange with the MIT team, MPC submission.

### Academic

- 2.Han, T., Audenaert, J., Shporer, A., Muthukrishna, D., & Ricker, G. R. (2026). "[Eleven Trans-Neptunian Objects and Eight Candidates Discovered by TESS](https://arxiv.org/abs/2611.18452)." arXiv:2611.18452 (v1, 2026-11-13).

### News Coverage

- 3.heise online. (2026-12). "[Anthropic AI searches for Planet 9 and finds a new dwarf planet instead](https://www.heise.de/en/news/Anthropic-AI-searches-for-Planet-9-and-finds-a-new-dwarf-planet-instead-11554232.html)." Counts of official dwarf planets and candidates; not yet officially recognized.
- 4.Shah, C. (2026-12-09). "[Claude helped find dwarf planet candidate, Anthropic says](https://www.thestar.com.my/tech/tech-news/2026/12/09/claude-helped-find-dwarf-planet-candidate-anthropic-says)." The Star (Reuters). Koblischke quotes; joining the MIT paper.
