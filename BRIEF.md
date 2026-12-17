# Elastic Security CSO Overview

Current version: 0.8.2 (see `CHANGELOG.md` and the hidden `slides/version.html`). Draft.

## Audience and occasion
CSO / CISO and their leadership team, including government and regulated-industry buyers. A technical overview pitch of Elastic and Elastic Security.

## Goal
The audience should believe: Elastic's data engine is the right foundation for security; Elastic Security is a SIEM plus endpoint (XDR) that works with the endpoint tools they already own; the agentic SOC (Agent Builder, Attack Discovery, Workflows) is native and keeps humans in the loop; and it meets government-grade requirements. Not death by slides: one idea per slide.

## Flow (slide files)
1. Cover: `cover.html`
2. Security is a data problem; our cloud, your cloud, on-prem: `data-is-the-problem.html`
3. Land it, age it, keep it in region: hot to frozen under ILM, regional deployments, cross-cluster search: `speed-scale-architecture.html`
4. High stakes, real results: six customer stories: `who-is-elastic.html`
5. Security is not new here, the experience is: five-era timeline with ECS as the pivot: `track-record.html`
6. XDR: your endpoint, ours, or both: `xdr-your-endpoint.html`
7. Your AI, your ingest, your call: `your-ai-your-ingest.html`
8. Workflows orchestrate, agents never fatigue: `agents-and-workflows.html`
9. Thank you: `closing.html`
10. Version history (hidden): `version.html`

## Source material (verbatim from the brief)
Technical overview of Elastic & Elastic Security pitching to a CSO / CISO. Explain the major differentiators of Elastic Security in a SIEM use case and a possible endpoint use case per existing CrowdStrike, but tell the whole story of Elastic in the context of Elasticsearch and the Elastic Stack and generally its speed, scale, design flexibility. Cover what is Elastic and why this stack and the data plane, how Elastic Security is architected, SIEM + endpoint as Elastic Security XDR, third-party endpoint response actions for CrowdStrike, S1, and MSDE (native, bring your own, or both; with CS and S1 you pay for FDR or CloudFunnel in addition to your endpoint). A great Elastic Agent Builder, agentic SOC and security analyst motions, and orchestration via Elastic's native Workflows.

Revision 2 comments (summary): drop the platform, architecture, endpoint-choice, and government slides; rework the context slide; who is Elastic with public and private sector stories; hot to frozen with one query and cross-cluster search plus open telemetry schema; AI agnostic, Automatic Migration from Splunk, keep the ingest, humans in the loop; XDR with existing endpoint, native Defend, or both; timeline from the track record screenshot with the future filled in; agentic slide from alert-zero-pitch-template slide 8. Then: drop all notes to Joe and placeholders, this is a draft.

Revision 3 comments (summary): swap slides 2 and 3; platform subhead on extremely fast, scalable search and analytics with our cloud, your cloud, on-prem, add Applications and Metrics, restore animation, Search AI Lake is the data plane; rethink who is Elastic (community, security through scrutiny, mix private and public weighted to high-risk targets, use the customer-story brief); drop Keep your ingest in favor of integrations or AI ingest into ECS; fourth SIEM box is transparent agentic SOC with adjustable autonomy; timeline adds AlertZero and ECS and is cleaned up.

Revision 4 comments (summary): nov12 slide 3 becomes the new slide 2; public scrutiny slide leans less on open source (16 year old enterprise system); rethink tiers (grey out Warm, Cold HA in Enterprise, Frozen cache tier at near-hot speed); add OpenAI formats and Eland; timeline moves after the public scrutiny slide and is rethought; new Workflows slide (deterministic, token-efficient, used with agents).

Revision 5 comments (summary): who is Elastic loses the left panel and gets a new title; timeline organized but nothing removed, up to current, showing that security is 16 years old and that ECS (v7) enabled out-of-the-box content; speed and scale redrawn from the Optimize Resources screenshot (data moves per ILM, regional deployments with cross-cluster search); swap slides 7 and 8; consolidate the agentic and Workflows slides.

Revision 6 comments (summary): drop the engine slide; timeline adds Jina AI, ELSER, ESRE, vector search and DiskBBQ and loses the 16 years wording (security is not new here, it just does more out of the box); data slide to position 2 and speed slide to 3; agentic slide back to native workflows orchestrating deterministic and agentic operations with agents acting continuously on hunts and gap remediation, less clutter.

Revision 7 comments (summary): engine tiles animation should light each tile in turn; add APM and make the middle taller; drop HA wording on Cold; highlight Elastic Defend, Attack Discovery, Agent Builder, AlertZero on the timeline and remove the technical preview wording; agentic slide takes inspiration from the AlertZero pitch key takeaways slide, combining workflows and agents.

Revision 8 comments (summary): engine tiles should reflect chronology (ingest, process, store) versus a continuous loop (search, AI and ML, automate) in a different color; remove BBQ, keep DiskBBQ; highlight AI Assistant and Automatic Migration; agentic slide should go back to the inspirational slide.

Revision 9 comments (summary): the agentic slide must be the AlertZero pitch slide 7 (What is a Watch?); only the heading and subheading change, to say deterministic workflows call agentic agents for an efficient always-on SOC with configurable autonomy and orchestration.

Revision 10 comments (summary): loop tiles (search, AI and ML, automate) should be red-pink all the time and pulse together; timeline message is that solving security use cases with Elastic is not new but now there is a purpose-built experience for human and silicon analysts; agentic headline "workflows orchestrate and agents never fatigue".

## Sources used (public, checked 2026-12-16)
- Elastic docs: third-party response actions, Agent Builder with Workflows, AI-assisted operations, Automatic Migration.
- Elastic customer stories verified on elastic.co/customers: Smart DCC, Siemens, Chainguard, Texas A&M University System, US city government, SNC. Results are customer-reported. Air Force and Lawrence Livermore appear on Joe's customer logo slide. The ESG total cost of ownership study could not be verified and is not used.
- Workflows: Elastic Security Labs (Feb 3, 2026), Elastic blog (Mar 23, 2026), Elastic docs (AI-augmented workflows, workflow tools). No published token figure, so none is claimed.
- ECS: announced February 2019, 1.0 GA April 2019 (Elastic blog and press). Elastic Cloud on Kubernetes 1.0 GA January 2020. Other 2019 to 2023 placements follow Elastic's own track record slide.
- ELSER and ESRE: Elastic blog, May 2023. DiskBBQ: Elasticsearch 9.2, Elastic press release October 30, 2025. Jina AI acquisition completed October 9, 2025.
- Data tiers and Eland and OpenAI-compatible models: Elastic docs.
- AlertZero (Elastic documents it as technical preview as of December 2026; that wording is removed from the slides at Joe's request): Elastic press release (October 8, 2026) and Security Labs posts; technical preview, available with Elastic Security 9.6 from December 7, 2026.
- Elastic blog and press: FedRAMP High for Elastic Cloud Hosted, Gartner SIEM 2025, IDC MarketScape SIEM 2026, Forrester Wave Q2 2025, ECS and OpenTelemetry convergence, Keep and other acquisitions.

## Assumptions
- Timeline items for 2024 to 2025 (Attack Discovery, Search AI Lake and Serverless, Keep becoming Workflows, Automatic Migration) are year-level and drawn from public announcements and docs.
- The statement that CrowdStrike and SentinelOne full telemetry typically needs FDR or Cloud Funnel is as given in the original brief.

## Status
Published, public (as of v0.3.1; later commits are local until a push is requested). Repo: https://github.com/cojoe01/elastic-security-cso-overview. Live: https://cojoe01.fslides.dev/elastic-security-cso-overview/ (topic `fslides`). Later commits stay local until a push is requested.
