---
title: Strands Box Puts Every AI Agent Request Through a Policy Check
subtitle: On AgentCore, it blocks agent file, command or web calls not allowed
date: 2026-12-07
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Strands Box Puts Every AI Agent Request Through a Policy Check

_On AgentCore, it blocks agent file, command or web calls not allowed_

## Executive Summary

> [!callout]
> On December 1, AWS made it possible to run Strands Box, an open-source agent sandbox, on Amazon Bedrock AgentCore Runtime. According to the AWS announcement, Strands Box checks the file paths an agent opens, the commands it runs, the HTTP requests it sends and the MCP tools it calls against a policy, and refuses anything the policy does not allow. The AgentCore developer documentation labels the feature as a preview.

> Policies are written in Dogwood, an open-source policy language from AWS. In one example on the Strands blog, a customer-support agent may not request a replacement shipment unless an eligibility check for the same order succeeded within the last 300 seconds. API keys and tokens are inserted by a gateway, only into requests that pass, so the agent sees placeholder values. Every allow and deny decision is written to CloudWatch Logs.

> There are caveats. The day after the launch, AWS disclosed a path-check flaw in the macOS build of Strands Box (CVE-2026-141517), fixed in version 0.2.0. The official Limitations page says file rules only decide what Box's own shell and Python touch, and the AgentCore documentation says the policy does not apply to the agent's file access inside storage attached to a session.

## AgentCore Runtime Deploys Strands Box Agents in a Few CLI Commands

In its December 1 What's New post, AWS said AgentCore Runtime now supports Strands Box. The post says that, until now, running Strands Box in the cloud meant packaging it yourself and setting up AWS resources by hand. The AgentCore CLI now creates a project that runs inside a Box from the start, lets developers test it locally under the same policy used in production, and deploys it in a few commands.

The AgentCore getting-started guide shows a short workflow. Give `agentcore create` the `agent-python-strands-box-container` template, and the CLI writes a Box profile (`.box/agent/local/profile.toml`), a policy file and a dedicated gateway named `agent-box-egress`. `agentcore dev` runs the agent locally; `agentcore build` and `agentcore deploy` ship it. The guide states, "You do not write any infrastructure code."

In the guide's example, the agent calls `api.github.com` and is refused with `403 Forbidden`, because no rule in the profile allows that host. After the two lines below are added to the end of the profile and the project is rebuilt, the same request goes through. In the guide's words, "You declare the hosts that your agent can reach in the Box profile, and nowhere else."

```
[egress.github]
destinations = ["api.github.com"]
```

Those two lines become infrastructure at build time. According to the guide, `agentcore build` turns each allowed host into a target on the project's Box gateway; this entry produces a target called `egress-github`. The guide tells developers not to edit the gateway: "To allow or remove a host, change the profile and build again." The profile is the only place where the allowed scope changes.

On AgentCore, each session runs in its own microVM, and the AWS announcement describes Strands Box as a second check inside it. For deployments that should have no internet route at all, the project can be created with `--containment private-vpc`. The runtime then sits in a VPC with neither an internet gateway nor a NAT gateway. The guide cites a CLI estimate of about $88 a month for that VPC, for a container runtime, while the VPC is deployed.

### 1.1. Dogwood Rules That Look Back: The 300-Second Eligibility Check

Strands Box policies go beyond a plain allowlist. The AWS announcement says Box checks each request against the policy "including what the agent has already done." In its November 5 post announcing Linux support, the Strands Agents blog gave two such rules as examples.

The first is a customer-support agent. Before it can send a replacement request (a POST to `/orders/*/replacement` on `orders.example.com`), an eligibility check for the same order must have received a successful response within the last five minutes. In the policy file, a time condition does that work; the blog explains that "the formerly within 300s expression looks back five minutes for the matching response." Because the rule also matches the path (`input.path: context.input.path`), an eligibility check on a different order cannot satisfy it.

```
unless temporal {
    formerly within 300s (
        Box::Action::"http:request"::response{
        …
```

Source: opening lines of the `policy.dw` example on the Strands Agents blog (2026-11-05). The omitted part is in the original.
