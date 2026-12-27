---
title: Google ADK for Java 2.0 Puts Agent Steps on a Fixed Flowchart
subtitle: Free Java 17 release adds human sign-off pauses and per-step retries
date: 2026-12-28
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Google ADK for Java 2.0 Puts Agent Steps on a Fixed Flowchart

_Free Java 17 release adds human sign-off pauses and per-step retries_

## Executive Summary

> [!callout]
> Google has released version 2.0 of the Java edition of ADK (Agent Development Kit), its toolkit for building AI agents, and added a way to fix an agent's execution order as a graph. According to the announcement on the Google Developers Blog, LLM agents, plain Java functions, ADK tools and sub-workflows all become nodes in a single graph. Each node passes a typed value to the next, and the types on the graph's connections are checked when the graph is built. It runs on Java 17 or later, and the code is on GitHub under the Apache 2.0 licence.

> There are four control mechanisms: a classifier node in which an LLM picks the next branch (`ClassifierNode`), a join node that waits for every parallel branch to finish (`JoinNode`), per-node retries and timeouts (`NodeConfig` and `RetryConfig`), and a pause that holds the workflow until a person approves or rejects (`FunctionNodes.requestInput`). Google says the aim of 2.0 is to give "deterministic, strongly typed control" when LLM agents, business logic and tools run together. The GitHub release notes say apps built on 1.x run without code changes unless they depend on behaviour covered by four security defaults that this release tightens.

> Google's Java announcement says only that the graph model comes from ADK Python and ADK for Kotlin. GitHub release records show that Python (May 19), Go (June 30) and Kotlin (December 7) shipped 2.0 first, and Java 2.0.0 arrived on December 14, the last of the four language editions to adopt the graph model. The announcement gives no example value for node timeouts, and no edition has published adoption figures. The build-time check it describes covers only the types of values passed between nodes; a step that checks whether the data values themselves are correct has to be added by the developer as a separate node.

## 1. ADK for Java 2.0 Makes Agents, Functions and Tools Nodes in One Graph

Google developer advocate Guillaume Laforge announced ADK for Java 2.0 on the [Google Developers Blog](https://developers.googleblog.com/announcing-adk-for-java-20-graph-based-workflows-for-production-jvm-agents/) on December 16. The code went up two days earlier, on December 14, as [GitHub release v2.0.0](https://github.com/google/adk-java/releases/tag/v2.0.0), and version 2.0.1, which fixes a session-storage bug, followed on December 18.

The structural change centres on class inheritance. According to the announcement, the base agent class `BaseAgent` now extends `BaseNode`, and `Workflow`, the flow itself, is also a node. That lets four kinds of node share one graph: `LlmAgent`, which calls an LLM; `FunctionNodes`, which wraps a Java method; `ToolNodes.asNode`, which wraps an ADK tool; and a sub-workflow, which drops in another `Workflow` whole.

Values passed between nodes carry types. The announcement explains that a node's input and output can be declared as Java classes, records or Jackson `TypeReference`s, and that the first node can take the user's message directly as a `String`. Each node hands its return value straight to the next, so there is less writing values into session state and reading them back out. Google writes that "ADK validates graph structure and edge port assignability when the workflow is constructed", so a miswired graph shows up before it runs. The bug-fix list in the release notes includes an item that makes the framework reject an INTEGER output wired to a NUMBER input.

A finished graph runs on the same runner as 1.x. According to the release notes, an app passes the workflow as its `rootNode` instead of an agent, and `runAsync` still returns an RxJava `Flowable<Event>` as in 1.x. The developer interface (Dev UI) draws the workflow graph, and OpenTelemetry tracing records the workflow as an `invoke_workflow` span, each node as `invoke_node` and each model call as `generate_content`.

The graph API did not ship as an experiment. The feature list in the release notes includes an item marking the workflow, node and agent mode APIs stable. Edges are not the only way to set order, either: the notes say a node can run another node directly from code with `Context.runNode`.

Built from the components in the announcement, an example graph looks like this. A classifier node splits a user enquiry into branches, two branches run in parallel and meet at a join node, and the flow stops at a human approval pause before any reply goes out.

*▲ Concept diagram drawn from the components in Google's announcement. The 0.7 threshold and five retries are values from the announcement's examples, and the wiring may differ from the actual example code | Original Pebblous diagram*

## 2. ClassifierNode Routing, JoinNode, RetryConfig and requestInput Approval

Routing can be set in two ways. According to the release notes, a node picks the next branch in code by calling `ctx.routes(...)`, and on the graph side each branch name gets its own edge, as in `route(r -> r.on("billing").then(billing))`. To hand the choice of branch to an LLM, developers use `ClassifierNode`. The announcement explains that this node, built on `LlmClassifier`, supports `Question.Choice`, which picks one of several options, and `Question.Binary`, which checks only whether a threshold is crossed. Its example decides whether an enquiry is urgent with a threshold of 0.7.

Parallel work and loops are also written into the graph. An edge can fan out to several nodes at once, and `JoinNode.create(...)` waits until every branch has finished before moving on. Edges can also point back to an earlier node. The review loop in the announcement's example is capped at two rounds with `reviewGate(maxRounds = 2)`.

Failure handling is attached node by node. The release notes say `NodeConfig` can put a timeout and an exponential-backoff `RetryConfig` on any node, `LlmAgent` nodes included. The retry settings in the announcement's example are five attempts at most with a one-second initial delay. The announcement gives no example timeout value.

The point where a person steps in is created with `FunctionNodes.requestInput(...)`. According to the announcement, the workflow stops at this node and waits until someone approves, rejects or sends revision notes. When the answer arrives, ADK rebuilds node progress from the session event history and picks up where it stopped. The four mechanisms, as described in the announcement and release notes, compare as follows.

| Mechanism | What it does | Setting in Google's example |
| --- | --- | --- |
| `ClassifierNode` | An LLM classifier picks the next branch. Multiple choice (`Question.Choice`) and binary decision (`Question.Binary`) | Binary urgency decision, threshold 0.7 |
| `JoinNode` | Waits until every parallel branch has finished | Used with a review loop capped at two rounds (`maxRounds = 2`) |
| `NodeConfig`·`RetryConfig` | Per-node timeout and exponential-backoff retries | Up to 5 attempts, 1-second initial delay (no timeout value given) |
| `requestInput` | Stops until a person approves, rejects or sends revision notes, then resumes from session events | Example with a human approval step |

The order-processing example graph in Google's announcement shows how classifier routing, a join node and a human-approval recheck loop actually interlock inside a single graph.

![Order-processing example graph from Google's ADK for Java 2.0 announcement, showing classifier routing, parallel joins and a human-approval recheck loop](https://storage.googleapis.com/gweb-developer-goog-blog-assets/images/figure-2-java-order-processing-workflow.original.png)
*▲ Figure 2: Order Processing Workflow. The recheck edge looping back into review_gate is the revision loop, and the auto_approve/otherwise edges are the branches | Source: [Google Developers Blog](https://developers.googleblog.com/announcing-adk-for-java-20-graph-based-workflows-for-production-jvm-agents/)*

Calling sub-agents has changed too. According to the announcement, an `LlmAgent` set to `AgentMode.SINGLE_TURN` and given input and output schemas appears to its parent agent as a typed tool, and the sub-agent's own tool calls stay in the session history. There are three modes: `SINGLE_TURN`, which answers once; `TASK`, which runs until its assigned job is done; and `CHAT`, which converses with the user.

## 3. How 2.0 Graphs Differ From ADK 1.x's SequentialAgent and LoopAgent

ADK 1.x stacked agents in a hierarchy. Google's announcement says hierarchical setups such as `SequentialAgent`, `ParallelAgent` and `LoopAgent` suit open-ended tasks where an LLM coordinates the work. In enterprise Java backends, it writes, "production workflows frequently demand strict guarantees", such as running every policy check in the same order without skipping any. The 2.0 graph writes that order into code and narrows LLM judgment to the inside of a single node, such as classification or answer generation. The announcement does not say the 1.x hierarchical classes are being removed or deprecated.

Google has kept the cost of moving low. According to the release notes, 1.x apps built from a root agent and sub-agents run on 2.0 without code changes. The exceptions are four security defaults that this release tightens.

- **File URIs.** File URIs sent by a caller or a remote agent (A2A) are no longer passed to the model by default and are replaced with a text placeholder. The session's own artifact references are still allowed. `FileUriPolicy.allowPrefixes(...)` opens up trusted locations.
- **Code execution.** `ContainerCodeExecutor` uses a fresh container for every run. The defaults are no network, a read-only root file system (/tmp 64MiB), 512MiB of memory, 128 processes, a 60-second timeout and all Linux capabilities dropped.
- **YAML config paths.** An agent config's `config_path` rejects absolute paths, relative paths that climb out of the parent directory and symbolic links that point outside it.
- **Dev server.** `adk.agents.confine-to-source-dir` now defaults to `true`, and HTTP clients can no longer write `app:` or `user:` state.

Three of the four have a setting that restores the old behaviour. According to the release notes, `FileUriPolicy.allowStandardUris()` passes `gs`, `http` and `https` addresses to the model again, `setNetworkEnabled(true)` opens the sandbox to the network, and `setStrictSandbox(false)` goes back to the old shared container. The dev server setting can simply be switched to `false`. Only the YAML path has no switch: it must be rewritten as a path relative to the parent config file.

Session stores come with a condition as well. The release notes recommend saving events whole, in `Event.toJson()` form. Google's own `VertexAiSessionService`, `FirestoreSessionService` and `InMemorySessionService` already handle events whole and need no changes, the notes say. But if a custom store that splits event fields into separate columns drops fields such as the node output (`output`), node information (`nodeInfo`) or the chosen branch (`route`), the notes warn, workflows lose node outputs and routing decisions between turns, and a paused workflow restarts from the beginning. The same notes set out the policy for 1.x. Google expects 1.x users to move to 2.0 and will add fixes to the 1.x branch only when a specific bug is requested.

### 3.1. Compared With Agent Toolkits Covered Earlier in This Series

Set beside the tools covered in earlier articles of this AI Agents series, the design directions diverge. Microsoft's Microsoft Agent Framework, according to its repository description, has graph-based workflows supporting sequential, concurrent, handoff and group-collaboration patterns, and supports Python and .NET. OpenAI's Agents SDK 1.0 alpha takes its default execution loop from the compiled engine of Codex, its coding agent. ADK for Java 2.0 is closer to the first: the developer sets the execution order as a graph, and the model's judgment stays inside nodes. The difference ADK stresses on the JVM side is Java 17 syntax and Spring integration. The announcement describes integration in both directions: Spring AI models and tools can be used inside ADK agents, and ADK agents can be embedded in Spring Boot apps.

## 4. After ADK Python, Go and Kotlin, Java Is the Fourth Graph Edition

Google's Java announcement presents the graph model as the "graph-based orchestration model introduced in ADK Python and ADK for Kotlin" and does not mention the Go edition. Yet Google announced [ADK Go 2.0](https://developers.googleblog.com/announcing-adk-go-20/) on June 30, bringing graphs of nodes and edges and human-in-the-loop features to Go as well. The [Kotlin 2.0 announcement](https://developers.googleblog.com/announcing-adk-for-kotlin-20-graph-based-workflows-and-production-ready-agents-for-the-jvm/) on December 9 said "ADK for Java 2.0 is planned to follow right behind this release." ppc.land also described the Java edition as the last of four language editions to adopt the graph model.

The 2.0.0 GitHub release dates for the four editions are below. Dates are each repository's release publication date (UTC).

| Edition | 2.0.0 GitHub release | Notes |
| --- | --- | --- |
| ADK Python | May 19, 2026 | First alpha, 2.0.0a1, on March 18. ppc.land dated Python 2.0 to March |
| ADK Go | June 30, 2026 | Announced on the Google Developers Blog the same day |
| ADK for Kotlin | December 7, 2026 | Announced December 9, named Java 2.0 as next |
| ADK for Java | December 14, 2026 | Announced December 16; 2.0.1 on December 18 |

The Java and Kotlin editions are linked. The Java 2.0.0 release notes include an item bumping the Kotlin integration module to ADK Kotlin 2.0.0 and a fix aligning telemetry span attributes with the Python edition's schema. ppc.land reported that Java 1.0 was announced on March 30, 2026; on GitHub, the last 1.x release, 1.16.0, came out on November 30, and 2.0.0 followed two weeks later.

## 5. google/adk-java: Apache 2.0 Licence and Five Maven Modules

ADK for Java is published in the [google/adk-java repository](https://github.com/google/adk-java) under the Apache License 2.0. The repository describes it as "an open-source, code-first Java toolkit for building, evaluating, and deploying sophisticated AI agents with flexibility and control." According to the GitHub API, it had 1,840 stars on December 27.

Distribution is through Maven Central. According to the announcement, the group ID is `com.google.adk` and the only required module is the core, `google-adk`. The rest are optional: the developer interface with graph visualisation, `google-adk-dev`; Spring AI integration, `google-adk-spring-ai`; integration with the A2A agent-to-agent protocol, `google-adk-a2a`; and a LangChain4j adapter, `google-adk-langchain4j`. The developer interface now binds to localhost by default and adds `/health` and `/version` endpoints.

Model support has widened as well. The announcement says Anthropic Claude support was updated to handle extended thinking blocks, and the Gemini context cache manager and BigQuery Agent Analytics logging were reworked. ppc.land read features tied to Google services, such as the Gemini cache and BigQuery logging, as a commercial angle to a free tool. The same article pointed out that the announcement includes no adoption figures for any edition.

## 6. Why Pebblous Is Watching: Where Data Quality Work Checks and Where People Approve

In ADK for Java 2.0, Google fixes the execution order as a graph and keeps LLM judgment inside classification and generation nodes. Type checks and human approval pauses go into the graph definition as code. Pebblous sees this structure as forcing a question that comes up whenever data quality work is handed to agents, namely where to check automatically and where a person should stop the flow, to be settled at design time.

The build-time check is narrow, though. The check described in the announcement and release notes covers graph structure and the port types on edges, such as not wiring an integer output to a number input. Neither document mentions checks on whether the values themselves are right, such as missing values, outliers or label errors. Pebblous's view is that anyone building data validation with this tool should put those checks in a separate `FunctionNodes` node and write branching on its results into the graph.

### 6.1. What to Decide Before Moving a Data Workflow Onto It

The graph fixes the order in which nodes run; what each node is given is left to the developer. Pebblous sees that gap showing up in four places in particular in data quality work. The four below were chosen by Pebblous from the features described in the announcement and release notes.

- **Who sets the classification threshold?** The binary threshold in a `ClassifierNode` (0.7 in the example) decides which items go to automatic handling and which go to human review. Recording the threshold and its rationale alongside the graph code makes it possible to trace later why the split changed.
- **Where does the human approval node go?** `requestInput` takes approvals, rejections and revision notes. Placed directly before a node that edits or deletes data, it leaves a human decision in the session history for every change that is hard to undo.
- **Does the approval record survive in storage?** As the release notes describe, if a custom session store drops the `output`, `nodeInfo` and `route` fields, a paused workflow runs again from the start and routing decisions disappear. The notes advise that saving events whole as JSON avoids this. They also say values must be kept exactly as written: an integer route read back as `3.0` fails to parse, and an empty list must be kept distinct from a missing value. Pebblous thinks type preservation at the storage step belongs on the validation checklist too.
- **Could a retry change the same data twice?** Per-node retries (up to five in the example) are meant for failed external calls. If a node that writes data is retried, the first thing to check is whether a write that seemed to fail had in fact completed.

Pebblous has not downloaded or run ADK for Java 2.0. The features and defaults described here rely on the Google Developers Blog announcement, the GitHub v2.0.0 and v2.0.1 release notes and ppc.land's report. The threshold and retry count in the announcement's examples are example values, not presented as recommendations.

### 6.2. Earlier Articles in This Series

The AG-1 strand of the AI Agents series covers news about the tools and standards used to build agents.

- [OpenAI Agents SDK 1.0 Alpha Makes Codex the Default Agent Engine](/blog/openai-agents-sdk-1-0-alpha-codex/en/): the previous article in the same strand (AG-1), on OpenAI switching its agent toolkit's default execution loop to the Codex engine and what changed from v0.
- [Hijacked Microsoft Agent Framework Releases Steal Cloud Keys on Install](/blog/microsoft-agent-framework-pypi-credential-theft/en/): on malicious PyPI releases of Microsoft's agent toolkit, which has graph-based workflows.
- [DecodingTrust-Lab Attacks Four Science AI Agents and Gets Through Up to 60% of the Time](/blog/decodingtrust-lab-scientific-agents/en/): a recent article in the same series (AG-3), on security testing of agents for scientific research.

The other articles in the [AI Agents series](/series/ai-agent/en/) are collected on the series hub.

## References

### Official announcements and release notes

- 1.Laforge, G. (2026-12-16). "[Announcing ADK for Java 2.0: Graph-Based Workflows for Production JVM Agents](https://developers.googleblog.com/announcing-adk-for-java-20-graph-based-workflows-for-production-jvm-agents/)." Google Developers Blog.
- 2.Google. (2026-12-14). "[v2.0.0](https://github.com/google/adk-java/releases/tag/v2.0.0)." google/adk-java, GitHub Releases. Graph workflows, 1.x→2.x migration guide, security default changes, session store fields.
- 3.Google. (2026-12-18). "[v2.0.1](https://github.com/google/adk-java/releases/tag/v2.0.1)." google/adk-java, GitHub Releases. Session storage bug fixes.
- 4.Google. "[google/adk-java](https://github.com/google/adk-java)." GitHub. Apache License 2.0, checked 2026-12-27.
- 5.Google. (2026-06-30). "[Announcing ADK Go 2.0](https://developers.googleblog.com/announcing-adk-go-20/)." Google Developers Blog.
- 6.Google. (2026-12-09). "[Announcing ADK for Kotlin 2.0: Graph-Based Workflows and Production-Ready Agents for the JVM](https://developers.googleblog.com/announcing-adk-for-kotlin-20-graph-based-workflows-and-production-ready-agents-for-the-jvm/)." Google Developers Blog.
- 7.Google. (2026-05-19). "[v2.0.0](https://github.com/google/adk-python/releases/tag/v2.0.0)." google/adk-python, GitHub Releases.

### Press

- 8.PPC Land. (2026-12-17). "[Google's ADK for Java 2.0 gives AI agents a flowchart to follow](https://ppc.land/googles-adk-for-java-2-0-gives-ai-agents-a-flowchart-to-follow/)." ppc.land.
