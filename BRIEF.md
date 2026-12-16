# Elastic Security CSO Overview

Current version: 0.1.0 (see `CHANGELOG.md` and the hidden `slides/version.html`).

## Audience and occasion
CSO / CISO and their leadership team, including government and regulated-industry buyers. A technical overview pitch of Elastic and Elastic Security. Length not given; framework is 14 visible slides with a suggested shorter cut below.

## Goal
Leave the CISO believing: (1) Elastic's data engine is the right foundation for security, (2) Elastic Security is a SIEM plus endpoint (XDR) that works with the endpoint tools they already own, (3) the agentic SOC (Agent Builder, Attack Discovery, Workflows) is real and native, and (4) it meets government-grade requirements. Not death by slides: one idea per slide, light copy.

## Flow (slide files)
1. Cover: `cover.html`
2. Security is a data problem (the CISO pressures): `why-security-is-data.html`
3. Who we are (company, founding; Joe's inspiration slides): `who-we-are.html`
4. One platform, one data plane (what is Elastic, why this stack): `platform-data-plane.html`
5. Speed, scale, flexibility: `speed-scale-flexibility.html`
6. How Elastic Security is architected: `security-architecture.html`
7. SIEM differentiators: `siem-differentiators.html`
8. SIEM plus endpoint is XDR: `siem-plus-endpoint-xdr.html`
9. Endpoint choice: native, bring your own (CrowdStrike, SentinelOne, Microsoft Defender), or both: `endpoint-choice.html`
10. Release timeline (Joe's inspiration slides): `release-timeline.html`
11. The agentic SOC (Attack Discovery, Agent Builder, EASE): `agentic-soc.html`
12. Workflow orchestration (Elastic Workflows): `workflows-orchestration.html`
13. Government ready (FedRAMP, analysts, deployment choice): `government-ready.html`
14. Thank you and next step (proof of value): `closing.html`
15. Version history (hidden, disabled): `version.html`

Suggested shorter cut (about 10 slides, 20 to 25 minutes): merge 4 and 5, merge 8 and 9, move 3 to an appendix, keep 10 as one visual. Joe decides.

## Source material (verbatim from the brief)

Technical overview of Elastic & Elastic Security pitching to a CSO / CISO. Explain the major differentiators of Elastic Security in a SIEM use case and a possible endpoint use case per existing CrowdStrike, but tell the whole story of Elastic in the context of Elasticsearch and the Elastic Stack and generally its speed, scale, design flexibility.

For the actual SIEM content and even what is Elastic and why this stack and the data plane, then getting into how Elastic Security is architected, how it is a SIEM + endpoint so really an Elastic Security XDR offering. Though we support 3rd party endpoint response actions as well for CrowdStrike, S1, and MSDE... so you can use our native or bring your own or both for more visibility or cheaper XDR (meaning all endpoint telemetry; with CS and S1 you have to pay for FDR or CloudFunnel in addition to your endpoint).

Joe will feed inspiration slides: who we are / the company founded inspiration, and a timeline based on product releases around the Elastic Security offering and major feature sets.

Need a great Elastic Agent Builder and agentic SOC and security analyst motions, and orchestration via Elastic's native Workflows.

Framework based on judgment and educated guess for a highly viable pitch of Elastic (even to government standards). Joe will return with detail; expect many modifications.

## Research basis (public sources, checked 2026-12-16)
- Elastic docs: third-party response actions (CrowdStrike: isolate, release, runscript; SentinelOne: isolate, release, get-file, processes, kill-process, runscript; Microsoft Defender for Endpoint: isolate, release, runscript, cancel).
- Elastic docs: Agent Builder GA in 9.4 for Security (preview in 9.3, press says GA 9.3 for the platform), Workflows GA 9.4 (preview 9.3), Attack Discovery, EASE (preview), Automatic Migration GA 9.1, AI Assistant deprecated 9.6. Agent Builder reachable via MCP and A2A.
- Elastic blog and press: FedRAMP High authorization for Elastic Cloud Hosted on AWS GovCloud (US); Gartner 2025 MQ for SIEM Visionary; IDC MarketScape Worldwide SIEM 2026 Leader; Forrester Wave Security Analytics Platforms Q2 2025 Leader.
- Early history: Elastic SIEM June 2019 (7.2), Endgame acquisition completed Oct 2019, Elastic Security August 2020, Elastic Defend named in 8.5. Secondary sources; verify.

## Assumptions
- Audience is a CISO plus staff, technical depth moderate: architecture and capability, not CLI detail.
- Title and framing say "Elastic Security" as the catch-all. SIEM and XDR appear where the brief asks for them (the SIEM use case and the XDR slides).
- Every figure, customer name, and benchmark is a placeholder ("Need:" in the slide and notes). No numbers were invented.
- Slides are framed with real copy and a dashed "Visual to build" box; the visuals are not built yet except the timeline.
- Joe's claim that CrowdStrike and SentinelOne telemetry needs FDR or Cloud Funnel on top of the endpoint license is stated on `endpoint-choice.html` as given, flagged "verify packaging and pricing".

## Open questions / content still needed
- Inspiration slides: who we are, and the release timeline (verify all dates).
- Real figures for the "security is a data problem" tiles, with citations.
- Speed and scale proof points (benchmark, customer volume and retention).
- Cost comparison for retention economics, if we make that claim.
- Elastic Defend certifications and test results to cite.
- Government: IL5 and other authorizations, air-gapped and classified deployment guidance.
- Agent Builder and analyst-day demo detail; a real Workflows screenshot.
- Preferred depth and total length; which slides to merge or move to an appendix.
- Vendor logos (CrowdStrike, SentinelOne, Microsoft) as SVG only with approval.

## Status
Local only, not published. One local git repo, no remote.
