---
title: Vercel UI SDK Ships Agent Bridge So AI Agents Operate Screens Directly
subtitle: Vercel Labs
date: 2026-11-30
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Vercel UI SDK Ships Agent Bridge So AI Agents Operate Screens Directly

_Vercel Labs_

## Executive Summary

> [!callout]
> Vercel Labs has released UI SDK, a library of interface components built with AI agents in mind, as an Apache-2.0 beta. MarkTechPost reported the launch on November 13. The library packages screen behaviors such as focus, keyboard navigation, selection and popups as components that work the same way in React, Vue, Svelte, Solid and Web Components. It ships with Agent Bridge (`createAgent`). Once a page adds it, a coding agent no longer has to scan the page. It receives each component's state and the actions it allows, and works on them through three tools: `snapshot`, `act` and `query`.

> In a measurement Vercel published in its docs, an agent editing one project-settings page made 2 tool calls instead of 17. When the agent drove the same UI SDK page with ordinary browser tools, it still needed 17 calls, the same as a page built with another library. Vercel's explanation is that the savings come from Agent Bridge rather than from switching components.

> Some points need checking. Every figure comes from a single task that Vercel ran itself, and no independent replication has appeared yet. The launch-day comparison (16 calls down to 5, a 69% cut) set UI SDK against a page built with a different library, and the table has been revised twice since, on November 15 and November 24. Unless an `allow` callback is supplied, the bridge accepts every action it supports. Sections 1 to 5 report facts we checked in Vercel's repository, its docs and press coverage, along with Vercel's own claims. Section 6 is Pebblous's interpretation.

### Key Figures

The first two figures come from Vercel's benchmark, the third from how its headline reduction changed after launch, and the fourth from an outside developer's measurement.

Sources: [vercel-labs/ui agent benchmark](https://github.com/vercel-labs/ui/tree/main/benchmarks/agent), [gabs.app](https://www.gabs.app/blog/vercel-ui-sdk-vs-radix-base-ui).

<!-- stat-card -->
**17→2** — Tool calls on the settings-page task — React, browser tools vs. Agent Bridge. Vercel, Nov 24, median of 3 runs

<!-- stat-card -->
**17 = 17** — Same task, browser tools only — Base UI and UI SDK pages tied. Swapping components alone saved nothing

<!-- stat-card -->
**69%→88%** — Tool-call reduction in Vercel's docs — Launch day vs. Nov 24. Both the baseline and the bridge changed in between

<!-- stat-card -->
**64.2KB** — UI SDK Select component (gzipped) — Base UI: 45.5KB. Measured by an outside developer

## Vercel Labs Releases UI SDK, a Beta Library of Screen Behaviors

In its GitHub repository, `vercel-labs/ui`, Vercel Labs describes UI SDK as a behavior library for agents to build and operate the next generation of user interfaces. The repository was created on October 26. MarkTechPost covered the release on November 13 and reported that it contains more than 50 behaviors. The examples it named include popups (`createPopup`), selection (`createSelection`), type-to-search (`createTypeahead`), focus recovery (`createFocusRecovery`) and virtualization of long lists (`createVirtualizer`).

According to the README, keyboard navigation, focus, selection, dismissal, popups, drag and drop, and the accessibility attributes (ARIA) they need all live in the `@ui-sdk/core` package. Five adapters sit on top of it, for React, Vue, Svelte, Solid and Web Components. The library does not hand you styled buttons or menus. You decide how things look, and the library handles behavior and state.

### 1.1. Agents Are Expected to Write the Components Too

A component is defined once with `definePrimitive`. Its state, the actions that change that state (api) and its pieces of markup (slots) go into one object, and `createParts` renders the same structure in any of the five frameworks. The official docs use a mute button as the example: pressing it flips the `muted` value, and the `aria-pressed` attribute follows.

The README says people do not need to learn this code. In its words: "Don't worry, you don't need to learn how to write this. Your agents will." Vercel has agents install a set of working instructions with `npx skills@latest add vercel-labs/ui --skill ui-sdk`. Each package also ships Markdown docs matched to its version and testing utilities that check keyboard, focus and ARIA behavior. The whole setup assumes an agent writes the components and then tests them.

## Agent Bridge's snapshot, act and query Pass Component State Instead of the Page

Today an agent usually handles a web page through browser tools. Vercel's benchmark docs describe them as tools that read the page's accessibility tree, then click, type and press keys. The benchmark's browser tools follow the approach of the Playwright MCP server. The agent receives an accessibility tree with a number on each element. After every action, it gets the whole updated tree back.

Agents handle web pages in one of two broad ways. Some take a screenshot and pick coordinates to click. Others receive the page's structure as text and read it. The browser tools Vercel chose as its baseline belong to the second group. So the numbers in Section 3 do not compare Agent Bridge with agents that read pixels. They compare it with agents that were already reading the page's structure, and the difference lies in whether the agent gets the tree for the whole page or only the state of the components.

Agent Bridge is created with `createAgent()` before the page renders. Once the page is up, calling `agent.snapshot()` returns a list of the components on screen, each component's state and the actions currently available. Here is the entry the official docs give for a project-name field.

```
{
  "ref": "c1",
  "component": "input",
  "label": "Project name",
  "value": "Apollo",
  "actions": ["setValue", "clear"]
}
```

The agent uses that label to change the value. A single call, `agent.act({ steps: [{ ref: "Project name", action: "setValue", args: ["Atlas"] }] })`, renames the project to Atlas. The agent does not have to pick coordinates to click or reread the tree to find the field. `query` finds and reads specific components. Since the November 24 update, it can also read components inside closed tabs or collapsed sections in one call.

Changes go through the component's actions (api) and its change callbacks, the same path a person's typing takes. The app can approve or reject an agent's request with an `allow` callback. Change callbacks also receive a `source: "agent"` marker, so an app can block changes that come only from the agent. The three tools can be handed to your own agent or registered with a browser that supports WebMCP.
