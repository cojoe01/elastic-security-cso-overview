# Elastic Security CSO Overview

Current version: 0.4.0 (see `CHANGELOG.md` and the hidden `slides/version.html`). Draft.

## Audience and occasion
CSO / CISO and their leadership team, including government and regulated-industry buyers. A technical overview pitch of Elastic and Elastic Security.

## Goal
The audience should believe: Elastic's data engine is the right foundation for security; Elastic Security is a SIEM plus endpoint (XDR) that works with the endpoint tools they already own; the agentic SOC (Agent Builder, Attack Discovery, Workflows) is native and keeps humans in the loop; and it meets government-grade requirements. Not death by slides: one idea per slide.

## Flow (slide files)
1. Cover: `cover.html`
2. From ingest to action, one engine (copied from security-quick-nov12 slide 3): `one-engine.html`
3. Who is Elastic: security through public scrutiny, 16 year enterprise platform, high-stakes customers: `who-is-elastic.html`
4. Track record of innovation timeline: `track-record.html`
5. Security is a data problem; our cloud, your cloud, on-prem: `data-is-the-problem.html`
6. Speed, scale, flexibility: hot, optional warm and cold, cache-backed frozen, one query, cross-cluster search: `speed-scale-architecture.html`
7. Your AI, your ingest, your call (AI agnostic incl. OpenAI-compatible, Eland, Automatic Migration, integrations or AI ingest, adjustable autonomy): `your-ai-your-ingest.html`
8. XDR: your endpoint, ours, or both: `xdr-your-endpoint.html`
9. Agents do the work, analysts decide (AlertZero Watches): `agents-and-analysts.html`
10. Workflows: deterministic by default, agentic when needed: `workflows-deterministic.html`
11. Thank you: `closing.html`
12. Version history (hidden): `version.html`

## Source material (verbatim from the brief)
Technical overview of Elastic & Elastic Security pitching to a CSO / CISO. Explain the major differentiators of Elastic Security in a SIEM use case and a possible endpoint use case per existing CrowdStrike, but tell the whole story of Elastic in the context of Elasticsearch and the Elastic Stack and generally its speed, scale, design flexibility. Cover what is Elastic and why this stack and the data plane, how Elastic Security is architected, SIEM + endpoint as Elastic Security XDR, third-party endpoint response actions for CrowdStrike, S1, and MSDE (native, bring your own, or both; with CS and S1 you pay for FDR or CloudFunnel in addition to your endpoint). A great Elastic Agent Builder, agentic SOC and security analyst motions, and orchestration via Elastic's native Workflows.

Revision 2 comments (summary): drop the platform, architecture, endpoint-choice, and government slides; rework the context slide; who is Elastic with public and private sector stories; hot to frozen with one query and cross-cluster search plus open telemetry schema; AI agnostic, Automatic Migration from Splunk, keep the ingest, humans in the loop; XDR with existing endpoint, native Defend, or both; timeline from the track record screenshot with the future filled in; agentic slide from alert-zero-pitch-template slide 8. Then: drop all notes to Joe and placeholders, this is a draft.

Revision 3 comments (summary): swap slides 2 and 3; platform subhead on extremely fast, scalable search and analytics with our cloud, your cloud, on-prem, add Applications and Metrics, restore animation, Search AI Lake is the data plane; rethink who is Elastic (community, security through scrutiny, mix private and public weighted to high-risk targets, use the customer-story brief); drop Keep your ingest in favor of integrations or AI ingest into ECS; fourth SIEM box is transparent agentic SOC with adjustable autonomy; timeline adds AlertZero and ECS and is cleaned up.

Revision 4 comments (summary): nov12 slide 3 becomes the new slide 2; public scrutiny slide leans less on open source (16 year old enterprise system); rethink tiers (grey out Warm, Cold HA in Enterprise, Frozen cache tier at near-hot speed); add OpenAI formats and Eland; timeline moves after the public scrutiny slide and is rethought; new Workflows slide (deterministic, token-efficient, used with agents).

## Sources used (public, checked 2026-12-16)
- Elastic docs: third-party response actions, Agent Builder with Workflows, AI-assisted operations, Automatic Migration.
- Elastic customer stories verified on elastic.co/customers: Smart DCC, Siemens, Chainguard, Texas A&M University System, US city government, SNC. Results are customer-reported. Air Force and Lawrence Livermore appear on Joe's customer logo slide. The ESG total cost of ownership study could not be verified and is not used.
- Workflows: Elastic Security Labs (Feb 3, 2026), Elastic blog (Mar 23, 2026), Elastic docs (AI-augmented workflows, workflow tools). No published token figure, so none is claimed.
- Data tiers and Eland and OpenAI-compatible models: Elastic docs.
- AlertZero: Elastic press release (October 8, 2026) and Security Labs posts; technical preview, available with Elastic Security 9.6 from December 7, 2026.
- Elastic blog and press: FedRAMP High for Elastic Cloud Hosted, Gartner SIEM 2025, IDC MarketScape SIEM 2026, Forrester Wave Q2 2025, ECS and OpenTelemetry convergence, Keep and other acquisitions.

## Assumptions
- Timeline items for 2024 to 2025 (Attack Discovery, Search AI Lake and Serverless, Keep becoming Workflows, Automatic Migration) are year-level and drawn from public announcements and docs.
- The statement that CrowdStrike and SentinelOne full telemetry typically needs FDR or Cloud Funnel is as given in the original brief.

## Status
Published, public (as of v0.3.1; later commits are local until a push is requested). Repo: https://github.com/cojoe01/elastic-security-cso-overview. Live: https://cojoe01.fslides.dev/elastic-security-cso-overview/ (topic `fslides`). Later commits stay local until a push is requested.
