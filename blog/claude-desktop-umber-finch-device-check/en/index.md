---
title: Anthropic Apologizes for Hidden Claude Desktop Device Check, Deletes Data
subtitle: A test to stop fake accounts read PC serial numbers and VPN use
date: 2026-12-30
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Anthropic Apologizes for Hidden Claude Desktop Device Check, Deletes Data

_A test to stop fake accounts read PC serial numbers and VPN use_

## Executive Summary

> [!callout]
> Anthropic has ended a device-checking test it ran inside the Claude Desktop app without telling users, and says it is deleting the data it gathered. According to Anthropic's support page, the test ran from December 15 to 27 on fewer than 10% of Free, Pro, Max and Ultra personal accounts. Its purpose was to catch account farms, operations that create fake accounts in bulk and resell access, and it collected information such as hardware serial numbers, TPM public keys and whether a VPN or proxy was in use.

> The test was not in the release notes. An outside developer known as Wild Variable found it while examining the Windows app. The module, nicknamed Umber Finch after a file name left in the app, could gather up to 136 fields of information, Engadget reported. Anthropic conceded that the code "was broader than the test required," and disclosed for the first time that its iOS and Android apps had contained similar test code.

> Desktop users need version 20.3155.2 or later on the stable channel to remove the leftover code. The deletion comes with an exception for data Anthropic is legally required to keep. The 136 figure is the most the code could have collected; the company has not disclosed what was actually sent from each account.

### Key Figures

Sources: [Anthropic support page](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude), [Engadget](https://www.engadget.com/2358950/anthropic-removes-device-fingerprinting-code-from-claude-apps/)

<!-- stat-card -->
**<10%** — Accounts in the test — Of Free, Pro, Max and Ultra personal accounts on Claude Desktop

<!-- stat-card -->
**13 days** — Test with no prior notice — Dec 15–27, stopped the day it became public

<!-- stat-card -->
**136** — Fields the code could collect — Outside developer's analysis; actual amount sent not disclosed

## 1. Anthropic Ran a Claude Desktop Device Check for 13 Days

Anthropic explained the test on a support page titled "Removing a fraud prevention test from Claude." From December 15 to 27, it ran on fewer than 10% of Free, Pro, Max and Ultra personal accounts using Claude Desktop. Personal accounts on work devices may have been included. It did not run on Team, Enterprise or API accounts, on Claude Code in the terminal, on third-party Claude installations, or on Claude for Government.

The stated goal was fraud prevention. Anthropic has seen more fake accounts created in bulk and resold to people who were banned or who live in regions where Claude is not offered, and the test was meant to spot such accounts at the device level. Addy Osmani of the Claude Code team wrote on X on December 27 that "this was a test on some Claude Desktop accounts to help us catch account farms and people who resell access to Claude."

Umber Finch is the name of a file Claude Desktop created when it asked Anthropic's servers for permission to run the check. Anthropic says finding the file on a computer does not mean the check ran or that data was collected. In the company's words, the app created it "before collecting anything."

## 2. Anthropic's Official List Differs From Wild Variable's Analysis

Anthropic's support page lists seven groups of collected data. The device identifiers were machine IDs, hardware serial numbers and TPM public keys, which the company says were hashed on the device before being sent. The rest covered processor, memory, graphics card and disk models; operating system version, disk encryption and antivirus status; connection type, including VPN and proxy use; time zone, language and country; whether the device was accessed remotely or managed by a company or school; and whether tools that disguise a device's identity were installed. Anthropic says it did not read conversations, documents or anything users typed.

Outside analysis points to a wider scope. According to Engadget, Wild Variable found the module during an offline test of the Windows app and concluded it could gather 136 fields, including unique machine identifiers and the status of the computer's Windows license. It could also count keyboard and mouse activity within the Claude app, though it "did not capture the contents of keystrokes or cursor coordinates." BleepingComputer reported that the module ran 153 system queries and described the collection as going "well beyond conventional application telemetry."

The two lists come from different places. The first is what the company says it collected; the second is what an outside developer found by taking the code apart. Anthropic partly acknowledged the gap. Its support page says the code it added "led to confusion about what data we were collecting, and why," and that "this code was broader than the test required, and could have allowed for access to data that we did not collect."

| Item | Anthropic support page | Outside analysis (press) |
| --- | --- | --- |
| Device identity | Machine ID, hardware serial number, TPM public key (hashed on device) | Unique identifiers including Windows license status |
| Scale | No field count given; varied by device | Up to 136 fields, 153 system queries |
| Input activity | Not listed; typed content not read | Keyboard and mouse activity counts in the app (no content or coordinates) |
| Scope admitted | "broader than the test required" | BleepingComputer: well beyond conventional telemetry |

Sources: Anthropic support page; Engadget and BleepingComputer reporting. Compiled by Pebblous.

## 3. Claude's iOS and Android Apps Carried Similar Test Code

On the same support page, Anthropic said its iOS and Android apps contained code related to a similar test. The mobile test has been turned off and no longer collects data, and "upcoming iOS and Android app updates will remove the related code." The Decoder noted that the outside developer had found only the desktop module, and that Anthropic disclosed the mobile checks itself afterward.

The support page does not say when the mobile test started, how many users it reached or what it collected. For the desktop test, Anthropic published the dates, the share of accounts and the data groups. For the mobile test, it disclosed only that the test existed and has stopped.

## 4. Anthropic's Addy Osmani Apologizes as Users Object to the Lack of Notice

The module drew wide attention through a post on X on December 27. That day Osmani wrote, "It didn't read your chats and we've turned off the test." He later wrote, "That wasn't okay at all, whatever our reasons were," The Decoder reported. He said the feature should not have shipped in that form and that Anthropic is tightening its internal review process for software updates.

The backlash targeted both the code and the absence of any notice. Osmani wrote, according to Engadget, that "people have every right to be upset based on the code they found, and the lack of communication from us." Dan Woods, vice president of AI platforms at CVS Health, called the decision to include the code "insane," and his post spread widely. Osmani said regaining users' trust would be "my top priority going into the new year," and that fraud prevention tests remain necessary but will be run more openly.

The promise came with conditions. Engadget reported that Osmani would share more information "if we decide to make this part of our abuse prevention." The company's support page goes only as far as saying, "We will find ways to be more transparent with users when conducting similar tests in the future." When and in what form users would be told in advance has not been decided.

## 5. Claude Desktop 20.3155.2 Update and the Limits of Deletion

Anthropic has ended the test for all users and is removing the inactive code still in the app through updates. The support page gives these minimum versions by update channel:

- •Stable (default channel): 20.3155.2
- •Latest channel: 20.9373.0 or higher
- •Staggered channel: 19.39161.8 or higher

Automatic updates do not reach every installation. Linux users who installed through apt need to run `sudo apt update && sudo apt upgrade` themselves, and users on company-managed devices are told to ask their IT department for the update.

The collected data is being deleted, "except in limited circumstances where we're legally required to keep it." The support page refers readers to the Privacy Policy for which cases those are and says nothing more. It also gives users no way to check whether their own account was among the fewer than 10% in the test.

## 6. Why Pebblous Is Watching This

Blocking fake accounts is a legitimate goal, and device data is genuinely useful for it. What Anthropic itself named as the problem was scope: code written broader than the test needed, access that could reach data the company says it never collected, and a test users were never told about. From a data-practice standpoint, the missing steps were deciding what to collect based on the purpose and then publishing that list to users.

The whole episode came to light because one outside developer looked at the code. Had that not happened, the mobile test might never have been disclosed either. Osmani wrote that users "shouldn't have to rely on extra tools or scripts to understand how Claude is using your data." For a company that leads with safety, leaving a record of what it collects and how long it keeps it, in a form outsiders can check, is what trust rests on.

A day earlier, Korea's Personal Information Protection Commission issued guidance stating that businesses are responsible for personal data their AI agents process, and that switching memory off does not count as deletion. We covered it in [our piece on the PIPC agentic AI guide](/blog/pipc-agentic-ai-privacy-guide/en/). Both cases call for records that let a company prove later what it collected and what it deleted.

Data groups and version numbers follow Anthropic's support page; the discovery and Osmani's remarks follow The Decoder and Engadget. The 153 system queries come from BleepingComputer's reporting, and we did not review Wild Variable's original analysis post directly.

## References

### Official Documents

- 1.Anthropic. (2026). "[Removing a fraud prevention test from Claude](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)." Claude Help Center.

### Press Coverage

- 2.The Decoder. (2026). "[Anthropic apologizes for secretly collecting Claude users' device data and says it's deleting it](https://the-decoder.com/anthropic-apologizes-for-secretly-collecting-claude-users-device-data-and-says-its-deleting-it/)." The Decoder.
- 3.Engadget. (2026). "[Anthropic removes device fingerprinting code from Claude apps](https://www.engadget.com/2358950/anthropic-removes-device-fingerprinting-code-from-claude-apps/)." Engadget.
- 4.BleepingComputer. (2026). "[Anthropic removes Claude app system scanner after backlash](https://www.bleepingcomputer.com/news/security/anthropic-removes-claude-app-system-scanner-after-backlash/)." BleepingComputer.
