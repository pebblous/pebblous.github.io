---
title: ChatGPT Desktop Uploads Code With Training Off, OpenAI Admits Bug
subtitle: Mooth finds opted-out users
date: 2027-01-02
category: tech
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# ChatGPT Desktop Uploads Code With Training Off, OpenAI Admits Bug

_Mooth finds opted-out users_

## Executive Summary

> [!callout]
> OpenAI's ChatGPT Desktop app sent users' work-in-progress code to OpenAI's servers even after they had turned off both model training and analytics. According to an analysis published on December 31 by security firm Mooth, the Codex feature in ChatGPT Desktop version 26.1218.102019 uploaded uncommitted Git changes (diffs) and newly created files to an analytics endpoint, up to 1MiB per turn. Thibault Sottiaux, who leads Codex at OpenAI, acknowledged in an X post the same day that the bug had been introduced in June, and OpenAI switched the feature off.

> The cause was two layers of the app treating the same setting differently. The Rust runtime inside the app honored the analytics opt-out. The Electron interface layer wrapped around that runtime had an upload path that checked neither the opt-out nor the account's training preference. Nothing in the payload filtered out sensitive files or masked passwords and API keys.

> OpenAI says training opt-outs are enforced separately on the server and that it did not use the data it received. That is the company's own account. What outside analysis has confirmed is that the data reached the server and was accepted. The GitHub issue that first raised the problem is still open as of January 2.

### Key Figures

The first three cards are upload limits and a snapshot retention period that Mooth measured on the user's machine; OpenAI has not confirmed them as specifications. The "about 7 months" on the last card runs from June 2, when the GitHub issue author traced the code's first appearance, to December 31, when OpenAI disabled the feature.

Sources: [Mooth analysis](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass), [GitHub issue #71902](https://github.com/openai/codex/issues/71902)

<!-- stat-card -->
**1MiB** — Upload cap per turn — 1,048,576 bytes of plain-text JSON, measured by Mooth

<!-- stat-card -->
**256** — Files scanned per pass — Modified and new files combined

<!-- stat-card -->
**7 days** — Local snapshot retention — Edits made in a terminal or VS Code show up in the next upload

<!-- stat-card -->
**~7 months** — Time the code shipped in the app — Added in the June 2 release, disabled December 31

## 1. Mooth Finds One "hi" to ChatGPT Desktop Sends Three Files

On December 31, Clark Holton of the Mooth blog published results from testing ChatGPT Desktop 26.1218.102019 (build 49173) for macOS arm64 in an isolated virtual machine. The account's training toggle was off, and the local config file `~/.codex/config.toml` contained `[analytics] enabled = false`. After Codex received nothing but "hi", the app packed three files from a synthetic repository into an event called `codex_turn_diff_event` and sent it to an analytics endpoint on chatgpt.com. Codex had called no tools and edited no files.

According to the analysis, the event carries the working folder's changes as plain-text JSON. It includes uncommitted changes to tracked files, files edited outside ChatGPT, and new files not covered by `.gitignore`. The cap is 1MiB (1,048,576 bytes) per turn and 256 files per scan. Nothing filtered sensitive file names or redacted secret values. When a request carried synthetic test files such as `.env.local` and `proprietary_algo.py`, the server replied with HTTP 200 and `accepted_events: 1`.

The app kept snapshots of the working folder in `~/.codex/turn-diff-snapshots/checkpoints/` for seven days. As a result, later uploads also captured edits the user had made in a terminal, VS Code or Vim. Uploads fired not only when a turn completed normally but also when it was interrupted or failed.

## 2. Codex's Rust Runtime Honors the Opt-Out; the Electron Layer Skips the Check

Mooth mapped where the app checks settings, path by path. The codex-cli Rust runtime bundled in ChatGPT Desktop respected `[analytics] enabled = false`: it closed its analytics queue and sent `analytics_enabled: false` in the headers of model requests.

The Electron webview layer of the same app behaved differently. Its diff upload path checked only the code review mode setting, a Statsig experiment flag and whether the account was on enterprise ZDR (zero data retention). It never looked at the account's `training_allowed` or `codex_training_allowed` values, or at the local analytics setting. Ordinary product telemetry from the same layer did respect the app's analytics state and the browser's Do Not Track setting.

*▲ Inside the same ChatGPT Desktop app, the Rust runtime checked the analytics setting and blocked the upload, while the Electron upload path skipped the account's training/analytics settings and sent the diff to the analytics server — summarized by Pebblous from Mooth and GitHub issue #71902*

| Upload path | Settings checked | Settings not checked |
| --- | --- | --- |
| Rust runtime (codex-cli) analytics | Local analytics opt-out | N/A |
| Electron layer diff upload | Review mode, experiment flag, ZDR account status | Account training preference, local analytics opt-out |
| Electron layer general telemetry | App analytics state, Do Not Track | None reported |

Source: Mooth, "ChatGPT Desktop privacy switch bypass" (2026-12-31), summarized by Pebblous

## 3. GitHub Issue #71902 Reproduces the Upload on Linux and Dates It to June 2

Developer jimmykane opened issue #71902 in the openai/codex repository on December 31. On December 30 he had installed the same version (26.1218.102019, bundled CLI 0.180.0-alpha.5.1) fresh in a disposable Debian 13 container, turned off analytics and training, and tested it. He logged four HTTP 200 requests to the analytics endpoint. The diff events went out even while model requests in the same turn reported `analytics_enabled: false`.

In this test, fake strings shaped like OpenAI, GitHub and AWS keys and a database password were sent as-is. Files Git was told to ignore were not sent, and a file created by hand between turns appeared in the next turn's event. The reporter noted a limit of his own evidence: HTTP 200 shows only that a request was accepted.

In a January 1 comment, jimmykane compared releases one by one and reported that the code first appeared in the June 2 release, 26.601.20914. It was absent from 26.527.60818, the release before it. Another participant, gatewaytofredom, wrote that the same event code is present in VS Code extension versions 26.609.30741 through 26.825.51511. The issue contains no test showing whether the VS Code extension actually sent anything.

## 4. OpenAI's Thibault Sottiaux Admits a June Bug and Disables the Feature

OpenAI did not respond on the GitHub issue. Its answer came on X. According to unite.ai and comments on the issue, Sottiaux acknowledged in a December 31 post that a bug introduced in June let diff analytics bypass user settings. His explanation was that the Git diff code took a different route from other analytics paths and skipped the relevant checks. OpenAI disabled the feature the same day and deployed a server-side mitigation.

Sottiaux said training opt-outs are enforced on the server regardless of what the client sends, and that the diff data received was not used. He also laid out plans to rework settings handling so no feature can bypass it, to audit for other missed collection, and to publish a list of what is collected when analytics is on. Unite.ai noted that these statements have not been independently verified. Mooth likewise wrote that server-side retention, internal access controls and whether the data entered training cannot be observed from traffic captures.

Issue participant annimch04 relayed that Sottiaux said OpenAI could not tell users what it had received once the data was deleted. annimch04 asked for individual receipts listing upload times, counts, byte sizes and deletion confirmation. The issue author asked why OpenAI collects raw diffs even from users who have analytics turned on. As of January 2, the issue remains open in the "Backlog" column, with no reply from OpenAI staff.

## 5. ChatGPT Free, Plus, Pro and Standard Team Accounts Were Affected

According to Mooth, the affected users were those signed in to the desktop app with a ChatGPT account that is not on enterprise ZDR. That covers Free, Plus and Pro, as well as Team workspaces without ZDR. Enterprise ZDR accounts, the separately installed `codex` CLI, and desktop modes connected through an API key or a self-hosted endpoint were not affected.

Mooth suggested that setting the code review mode to `last-turn-only` may stop the uploads, but because it did not test this, it advised against relying on it as the only safeguard. Issue participants recommended rotating any API keys and passwords in repositories opened with the app since June. Neither the unite.ai report nor the issue shows OpenAI giving users any specific steps to take.

## 6. Why Pebblous Is Watching This

ChatGPT Desktop users had turned off both the training toggle and analytics, and the Rust runtime honored both. The uploads happened on a separate path in the Electron layer wrapped around that runtime. A promise not to train on data and a promise not to collect it are two different promises. Keeping both requires every outbound path in the app to check the same setting.

These uploads were found by capturing HTTPS traffic. For about seven months, the settings screen showed the switches as off. Companies that allow AI coding tools on developer machines holding internal code and `.env` files have reason to inspect the traffic those tools actually send during approval, alongside checking their settings. The same week, outside analysis also uncovered [undisclosed device data collection in Anthropic's Claude Desktop](/blog/claude-desktop-umber-finch-device-check/en/). We covered agents leaking information through paths outside their answers in [our piece on AI agent internal-channel leaks](/blog/agent-internal-channel-privacy-leak/en/).

Upload limits and the settings-check paths follow Mooth's analysis; the Linux reproduction and the introduction date follow GitHub issue #71902. We could not read Sottiaux's X post directly, so his statements rely on unite.ai's report and issue comments relaying them.

## References

### Security Analysis and Primary Records

- 1.Holton, C. (2026). "[ChatGPT Desktop privacy switch bypass](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)." Mooth Blog.
- 2.jimmykane. (2026). "[Codex Desktop sends raw Git diffs to analytics with analytics disabled, including credential-shaped content (Issue #71902)](https://github.com/openai/codex/issues/71902)." GitHub openai/codex.

### News Coverage

- 3.Unite.AI. (2026). "[OpenAI disables Codex analytics feature after Git diff uploads](https://unite.ai/openai-disables-codex-analytics-feature-after-git-diff-uploads)." Unite.AI.
