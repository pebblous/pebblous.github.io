---
title: Interoperable Context Letter Leaves AI Agent Memory Behind
subtitle: Four AI firms pledge portable agent skills but set no timeline or spec
date: 2026-12-09
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Interoperable Context Letter Leaves AI Agent Memory Behind

_Four AI firms pledge portable agent skills but set no timeline or spec_

## Executive Summary

> [!callout]
> OpenAI, Microsoft, NVIDIA and Notion have pledged in a joint letter to make instructions and knowledge portable across AI agents. The letter is called Interoperable Context, and the four companies have formed a working group under that name that other companies can join. They name four existing standards as the starting point: MCP, AGENTS.md, Agent Skills and Agent Plugins.

> The letter lists three kinds of context that should move: knowledge bases shared by several agents; skills, plugins and instructions built once and reused in any agent; and documents one agent creates and another picks up. It says conversation histories, memories, personalization and other internal states can stay inside a single agent or platform. A user who switches tools may take their documents and skills along, but not what the old tool learned about them.

> The letter has no timeline, no technical spec and no governing body, and the only way to join is an email address. Anthropic, which created MCP, is not among the four signatories. Notion CEO Ivan Zhao told Bloomberg the group was interested in memories too, while the letter itself leaves memories out of the portable set.

## OpenAI, Microsoft, NVIDIA and Notion Publish the Interoperable Context Letter

The four companies posted the letter at [interoperable-context.org](https://interoperable-context.org/letter) on December 7, 2026. Bloomberg reported the working group first that day, and TNW and OfficeChai followed with the letter's contents. The letter defines context as what an AI needs to know to do the job well: a user's habits, preferences, trusted sources, email tone and a team's working procedures.

"Many of the tools and products we're going to use in the future haven't been invented yet," the letter says, and people should be able to "choose new tools without losing the context we've built" (as quoted by OfficeChai). The four companies promise to extend support for standards that let context move, and to build new ones together where none exist. Companies that want to take part can write to join@interoperable-context.org.

OfficeChai also noted how the signatories relate to each other. OpenAI's push into office productivity tools puts it in direct competition with Microsoft and Notion, and NVIDIA supplies much of the computing power those services run on.

## Knowledge Bases, Skills and Documents to Move via MCP, AGENTS.md and Agent Skills

The letter starts with who gains when context moves. Businesses would not have to rebuild their setup from scratch when they adopt a new agent, teams could run several agents on one knowledge base, and individuals could try new tools while keeping their own material.

It gives three examples of what should be portable:

- Knowledge bases shared by several agents
- Plugins, skills and instructions built in one place and reused in any agent
- Documents or outputs one agent creates and another continues working on

The letter treats MCP, AGENTS.md, Agent Skills and Agent Plugins as a starting point, not the finished set. MCP is the protocol Anthropic released in late 2024 for connecting AI to outside data and tools. AGENTS.md is a Markdown file that gives coding agents project-specific instructions; OfficeChai says more than 60,000 repositories use it. Agent Skills are bundles of task instructions an agent loads when it needs them, and Agent Plugins is a shared plugin format several companies have aligned on.

Technology for shipping skills alongside tools already exists. Skills over MCP, which opened as a public beta on MCP's second anniversary, is one example ([related post](/blog/mcp-turns-two-skills-over-mcp/en/)). The letter introduces no new format. It is a promise from four companies to support formats like these.

## Histories and Memories Stay on the Platform, Unlike Ivan Zhao's Wider Remarks

The letter says users and platforms can reasonably expect "conversation histories, memories, personalization, and other internal states" to stay within a single agent or platform. It adds that providers may need to protect information about their own models and systems. In the same passage it says that not all data needs to be interoperable.

TNW put this passage in its headline. A user who moves to another agent could bring their documents and skills, but likely not what the previous assistant learned about them. According to the same article, Notion CEO Ivan Zhao told Bloomberg the group was focused on "specifically things like skills, memories, the plugins." TNW pointed out that his remark covers more ground than the letter, which leaves memories out.

Ownership of agent memory came up earlier when Chinese agent services shut down and users' memories disappeared with them ([related post](/blog/china-ai-agent-memory-ownership/en/)). Nobody had set a rule then. This time the platform companies wrote down the boundary themselves.
