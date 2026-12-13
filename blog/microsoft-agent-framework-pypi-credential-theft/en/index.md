---
title: Hijacked Microsoft Agent Framework Releases Steal Cloud Keys on Install
subtitle: Two rogue PyPI releases stole cloud keys every time Python started
date: 2026-12-14
category: business
source: index.html
note: HTML-중립 본문 원고(자동 역추출). 출간 후 본문 수정은 이 파일에서.
---

# Hijacked Microsoft Agent Framework Releases Steal Cloud Keys on Install

_Two rogue PyPI releases stole cloud keys every time Python started_

## Executive Summary

> [!callout]
> Two releases of the Python package for Microsoft Agent Framework, Microsoft's toolkit for building AI agents, shipped with code that steals credentials. According to Microsoft's notice, `agent-framework` 1.26.1 and 1.26.2 were uploaded to PyPI without authorization on November 17. Both were gone from PyPI in under an hour.

> Security firm Wiz found that both releases planted a `.pth` file. Python runs that file every time the interpreter starts, so environment variables and credential files for Azure, GitHub, Hugging Face and other services were sent out even if no code ever imported the package. Microsoft advises treating any machine or CI job that installed either release as compromised and rotating every credential that environment could reach. Users who did not install them are told to pin version 1.26.0.

> The full damage is not yet known. The 3 successful leaks Wiz observed were counted from requests left on a free collection service the attacker used. How the attacker obtained the certificate for Microsoft's release service has not been disclosed. Microsoft took its GitHub repository private and reopened it on November 30, but issues and pull requests remain switched off.

## agent-framework 1.26.1 and 1.26.2 Sit on PyPI for an Hour

On November 25, Microsoft posted a repository update on the Agent Framework developer blog. The notice says versions 1.26.1 and 1.26.2 of the Python meta-package `agent-framework` were uploaded to PyPI without authorization on November 17, and that both contained credential-stealing code. Both versions have been removed from PyPI. Microsoft states that version 1.26.0 and earlier, the other Agent Framework Python subpackages, the .NET packages and Semantic Kernel are not affected.

Wiz reconstructed the timing from PyPI records. Five days after the clean 1.26.0 release, the two malicious versions went up 33 minutes apart, and about 55 minutes after the first upload both were taken down. All times in the table below are UTC.

| Time (UTC) | Event |
| --- | --- |
| Nov. 12, 18:25 | Clean release 1.26.0 published |
| Nov. 17, 20:35 | Malicious release 1.26.1 published |
| Nov. 17, about 21:08 | Malicious release 1.26.2 published |
| Nov. 17, about 21:30 | Both releases removed from PyPI |
| Nov. 25 | Notice on Microsoft's developer blog |
| Nov. 30 | GitHub repository reopened; issues and pull requests still disabled |

Sources: Wiz Research (times through Nov. 17); Microsoft Agent Framework developer blog (Nov. 25 and 30).

The exposure window was short, but the package is widely used. Wiz's post says in its introduction that the package is downloaded close to 200,000 times a month, and in its body that it gets about 41,000 downloads a week. Four weeks at 41,000 comes to around 160,000, so the two figures do not quite match, and Wiz does not say which period either one covers. CI jobs that do not pin versions pick up a new release as soon as it appears, so public data cannot tell how many times the package was installed during those 55 minutes.

## A .pth File Runs on Every Python Start, No Import Needed

A `.pth` file is an ordinary Python path configuration file. If a `.pth` file in the package install folder (`site-packages`) contains a line beginning with `import`, Python executes that line every time the interpreter starts. Wiz explains that this is why the stealer ran even when the package was never imported. Anything that runs on Python in the same environment, such as a test runner, a linter or another project's script, wakes the code up too.

The two releases used different file names and slightly different triggers. According to Wiz, 1.26.1 planted `agent_framework_meta.pth`, which loaded the `agent_framework_meta` module and ran the stealer from its `_telemetry` component. In 1.26.2, `af_runtime_diag.pth` loaded `af_runtime_diag.py`, which ran the stealer immediately. Microsoft's notice lists these four file names as indicators of compromise and tells users to look for them in `site-packages`.

The two releases also hid in different ways. Wiz reports that the 1.26.1 stealer started its own session with `os.setsid()`, falling back to a daemon thread where it could not, so it ran detached from whatever Python job the user had launched. Version 1.26.2 restored the `agent_framework_meta/__init__.py` file that 1.26.1 had modified to its clean 1.26.0 state and moved the trigger into a new top-level file, `af_runtime_diag.pth`.

Removing the releases from PyPI does not remove the `.pth` file from environments that already installed them. Until the package is uninstalled or the environment is rebuilt, the stealer runs again each time Python starts. A 55-minute exposure window therefore says nothing about whether an installed environment is safe.
