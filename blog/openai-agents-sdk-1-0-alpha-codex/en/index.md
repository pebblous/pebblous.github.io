---
title: OpenAI Agents SDK 1.0 Alpha Makes Codex the Default Agent Engine
subtitle: Seven test builds change the result field and remove the 10-call cap
date: 2026-12-21
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# OpenAI Agents SDK 1.0 Alpha Makes Codex the Default Agent Engine

_Seven test builds change the result field and remove the 10-call cap_

## Executive Summary

> [!callout]
> OpenAI has swapped the default engine in the 1.0 alpha of the OpenAI Agents SDK, its toolkit for building AI agents in Python, for Codex, its coding agent. According to the GitHub release notes, starting with alpha.3 on Dec. 2, `from openai_agents import Agent, Runner` selects Codex, and the existing Python run loop has moved to the `openai_agents.classic` module. OpenAI shipped seven alpha builds in four weeks, from alpha.1 on Nov. 20 to alpha.7 on Dec. 14.

> The alpha.3 notes say the build runs the same agent loop as the Codex CLI inside the Python process. The Codex engine ships compiled into the wheel, while tools, access checks, approvals and storage stay with the application. The field that holds the result text also changes, from Classic's `result.final_output` to `result.output_text`. On Dec. 9, alpha.6 removed the default limit of 10 model calls per run.

> The stable line is still 0.x. v0.28.0 reached PyPI on Dec. 18, while the 1.0 alphas are published only as GitHub releases. Because both lines use the same distribution name, `openai-agents`, OpenAI tells developers to install v1 in a separate virtual environment. Its migration guide (MIGRATION.md) advises keeping existing conversations on their original SDK version and loop until compatibility is confirmed, and recording the SDK version and loop with every session ID.

## OpenAI Agents SDK 1.0 Alpha Ships Seven Builds in Four Weeks

OpenAI released the 1.0 alpha as [GitHub releases in the openai/openai-agents-python repository](https://github.com/openai/openai-agents-python/releases). [alpha.1](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.1), published Nov. 20, added Codex as an optional model provider. Codex ran only if the caller passed `RunConfig(model_provider=CodexProvider())`; otherwise the SDK behaved as before.

The alpha.1 notes say the wheel embeds an unmodified Codex Core, `rust-v0.166.0`, through PyO3, a library that lets Python call Rust code. OpenAI wrote that calling Core directly removes the step of launching a separate `codex app-server` and exchanging JSON-RPC messages with it. A separate preview line came before this build, including `v0.24.0-alpha.8` on Nov. 16, and the alpha.1 notes include migration steps for its users.

The seven builds and their main changes are listed below. Dates are GitHub release dates (UTC).

| Build | Date | Main changes (per release notes) |
| --- | --- | --- |
| alpha.1 | Nov. 20 | Codex added as an opt-in model provider (`CodexProvider`). Embeds Codex Core `rust-v0.166.0` |
| alpha.2 | Nov. 23 | Conversations and pending approvals can resume across workers. New snapshot format, with readers to be upgraded first |
| alpha.3 | Dec. 2 | `Agent` and `Runner` in `openai_agents` select Codex by default. Old loop moves to `openai_agents.classic` |
| alpha.4 | Dec. 4 | User instructions replace the Codex base prompt. Codex-side `Runner` deprecated in favor of `agent.run()` |
| alpha.5 | Dec. 7 | Setting for sandbox environment-variable inheritance; guardrails and handoffs added |
| alpha.6 | Dec. 9 | Default limit of 10 model calls removed (`max_turns=None`). Guardian reviews every MCP tool call on agents that enable it. Model provider selectable per agent |
| alpha.7 | Dec. 14 | Each command retry asks for approval again. MCP responses checked against output schemas. Experimental Temporal adapter |

Each build's notes open with upgrade warnings. The alpha.6 notes label the call-limit removal a "Breaking change in v1," and the alpha.7 notes label the approval change "Breaking behavior for existing apps."

The saved-state format changed between builds as well. According to the [alpha.2 notes](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.2), that build reads alpha.1's run-state snapshots (`RunState` schema 1.22) but always writes schema 1.24, and alpha.1 cannot read the new snapshots. That is why the notes lead with "Upgrade checkpoint readers before writers." Reversing the order would leave workers still on the old build unable to pick up conversations saved by the new one.

## From alpha.3, Agent and Runner Run Codex While the Old Loop Moves to openai_agents.classic

The default changed in [alpha.3](https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.3), released Dec. 2. Its notes open by describing Python agents built on the Codex harness and say the build "runs the same agent loop as the Codex CLI inside your Python process." Codex CLI is OpenAI's coding agent for the terminal. The same notes say the application owns tools, access checks, approvals and storage.

The import name changed too. v0 code uses `from agents import ...`; v1 starts from `openai_agents`. The alpha.3 notes state that this build has no `agents` alias and no top-level switch for choosing a provider. Code that wants the existing Python loop has to import from `openai_agents.classic`. Voice support and adapters for other vendors' models, such as LiteLLM and AnyLLM, stay in Classic, and realtime voice conversation moves to `openai_agents.realtime`.

alpha.4, released Dec. 4, deprecated the Codex-side `Runner` call and pointed developers to `agent.run()`. From that build on, instructions given to an agent replace the Codex base prompt. To append them to the base prompt as alpha.3 did, developers set `instructions_mode="codex"`.

Model selection widened in alpha.6. Its notes say four providers can be imported from `openai_agents.codex` and assigned per agent: the Responses API, Chat Completions, an app-supplied callback, and local ChatGPT sign-in. The migration guide says Codex "takes a model ID and sends its own requests," and directs developers who need Python model adapters to Classic.

The distribution name did not change. Both v0 and v1 are published under the PyPI name `openai-agents`. The alpha.3 notes warn that installing by that name without pinning a version can pull in v0, and the alpha.4 and alpha.5 notes say to keep v0 in a separate virtual environment.
