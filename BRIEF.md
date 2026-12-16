# Elastic Security CSO Overview

Current version: 0.3.1 (see `CHANGELOG.md` and the hidden `slides/version.html`). Draft.

## Audience and occasion
CSO / CISO and their leadership team, including government and regulated-industry buyers. A technical overview pitch of Elastic and Elastic Security.

## Goal
The audience should believe: Elastic's data engine is the right foundation for security; Elastic Security is a SIEM plus endpoint (XDR) that works with the endpoint tools they already own; the agentic SOC (Agent Builder, Attack Discovery, Workflows) is native and keeps humans in the loop; and it meets government-grade requirements. Not death by slides: one idea per slide.

## Flow (slide files)
1. Cover: `cover.html`
2. Who is Elastic: open code, security through scrutiny, high-stakes customers (nation state, critical infrastructure, public and private): `who-is-elastic.html`
3. Security is a data problem, one engine; our cloud, your cloud, on-prem (inspired by security-quick-nov12 slides 3 and 4): `data-is-the-problem.html`
4. Speed, scale, flexibility: hot to frozen with one query, cross-cluster search, ECS and OpenTelemetry: `speed-scale-architecture.html`
5. Your AI, your ingest, your call (AI agnostic, Automatic Migration, integrations or AI ingest into ECS, transparent agentic SOC with adjustable autonomy): `your-ai-your-ingest.html`
6. XDR: your endpoint, ours, or both: `xdr-your-endpoint.html`
7. Track record of innovation timeline, 2010 to 2026 with AlertZero and ECS: `track-record.html`
8. Agents do the work, analysts decide (AlertZero Watches, Agent Builder, Workflows): `agents-and-analysts.html`
9. Thank you: `closing.html`
10. Version history (hidden): `version.html`

## Source material (verbatim from the brief)
Technical overview of Elastic & Elastic Security pitching to a CSO / CISO. Explain the major differentiators of Elastic Security in a SIEM use case and a possible endpoint use case per existing CrowdStrike, but tell the whole story of Elastic in the context of Elasticsearch and the Elastic Stack and generally its speed, scale, design flexibility. Cover what is Elastic and why this stack and the data plane, how Elastic Security is architected, SIEM + endpoint as Elastic Security XDR, third-party endpoint response actions for CrowdStrike, S1, and MSDE (native, bring your own, or both; with CS and S1 you pay for FDR or CloudFunnel in addition to your endpoint). A great Elastic Agent Builder, agentic SOC and security analyst motions, and orchestration via Elastic's native Workflows.

Revision 2 comments (summary): drop the platform, architecture, endpoint-choice, and government slides; rework the context slide; who is Elastic with public and private sector stories; hot to frozen with one query and cross-cluster search plus open telemetry schema; AI agnostic, Automatic Migration from Splunk, keep the ingest, humans in the loop; XDR with existing endpoint, native Defend, or both; timeline from the track record screenshot with the future filled in; agentic slide from alert-zero-pitch-template slide 8. Then: drop all notes to Joe and placeholders, this is a draft.

Revision 3 comments (summary): swap slides 2 and 3; platform subhead on extremely fast, scalable search and analytics with our cloud, your cloud, on-prem, add Applications and Metrics, restore animation, Search AI Lake is the data plane; rethink who is Elastic (community, security through scrutiny, mix private and public weighted to high-risk targets, use the customer-story brief); drop Keep your ingest in favor of integrations or AI ingest into ECS; fourth SIEM box is transparent agentic SOC with adjustable autonomy; timeline adds AlertZero and ECS and is cleaned up.

## Sources used (public, checked 2026-12-16)
- Elastic docs: third-party response actions, Agent Builder with Workflows, AI-assisted operations, Automatic Migration.
- Elastic customer stories verified on elastic.co/customers: Smart DCC, Siemens, Chainguard, Texas A&M University System, US city government, SNC. Results are customer-reported. Air Force and Lawrence Livermore appear on Joe's customer logo slide. The ESG total cost of ownership study could not be verified and is not used.
- AlertZero: Elastic press release (October 8, 2026) and Security Labs posts; technical preview, available with Elastic Security 9.6 from December 7, 2026.
- Elastic blog and press: FedRAMP High for Elastic Cloud Hosted, Gartner SIEM 2025, IDC MarketScape SIEM 2026, Forrester Wave Q2 2025, ECS and OpenTelemetry convergence, Keep and other acquisitions.

## Assumptions
- Timeline items for 2024 to 2025 (Attack Discovery, Search AI Lake and Serverless, Keep becoming Workflows, Automatic Migration) are year-level and drawn from public announcements and docs.
- The statement that CrowdStrike and SentinelOne full telemetry typically needs FDR or Cloud Funnel is as given in the original brief.

## Status
Published, public. Repo: https://github.com/cojoe01/elastic-security-cso-overview. Live: https://cojoe01.fslides.dev/elastic-security-cso-overview/ (topic `fslides`). Later commits stay local until a push is requested.
