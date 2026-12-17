# Changelog

Elastic Security CSO Overview deck. Newest version first.

## How to keep this current

Every batch of changes that touches `slides/`, `notes.json`, or `fslides.config.js` gets a version bump. In the same commit:

1. Add a new entry at the top of this file, under a heading `## X.Y.Z (YYYY-MM-DD)`, grouped as Added, Changed, or Removed. Do not edit older entries.
2. Set the same version in `package.json` (`"version"`) and in the hidden slide `slides/version.html` (headline and a new top row; mark it `cur` and remove `cur` from the previous row).
3. After committing, tag it: `git tag vX.Y.Z`.

Versioning: while iterating, bump the minor for a batch of slide changes (0.1.0 to 0.2.0) and the patch for wording or typo fixes. Call it 1.0.0 when the deck is final and delivered.

`version.html` is listed in `disabled` in `fslides.config.js`, so it never shows in the player or the PDF.

## 0.8.3 (2026-12-16)

Changed
- Thank you slide: the proof of value line is replaced with a short invitation to come back for a deep dive, with demos for the wider team.

## 0.8.2 (2026-12-16)

Changed
- Platform slide: search, AI and ML, and automate are always pink and pulse together continuously, instead of lighting one at a time. Ingest, process, and store still light in order, once.
- Timeline headline: "Security is not new here. The experience is." Subheading: teams have solved security use cases on Elastic for years; now it is a purpose-built experience for human and silicon analysts.
- Agentic slide headline: "Workflows orchestrate. Agents never fatigue." (slide body unchanged).

## 0.8.1 (2026-12-16)

Changed
- Agentic slide replaced with slide 7 of alert-zero-pitch-template (What is a Watch?), content unchanged. Heading: "Workflows orchestrate. Agents keep hunting." Subheading: deterministic workflows call agentic agents to run an efficient, always-on SOC with configurable autonomy and orchestration.

## 0.8.0 (2026-12-16)

Changed
- Platform slide: ingest, process, and store light once in order (blue, "Lands once"). Search, AI and ML, and automate loop continuously in a different color (pink, "Loops: new and existing data").
- Timeline: BBQ removed, DiskBBQ kept. AI Assistant and Automatic Migration highlighted.
- Agentic slide: rebuilt from alert-zero-pitch-template slide 11 (key takeaways) with its exact layout, animation, and callout, using the Workflows and agents title and new words. The chip version is gone.

## 0.7.0 (2026-12-16)

Changed
- Platform slide: the six engine tiles now light in sequence (ingest through automate), none permanently lit. APM added as a data source. The middle architecture is taller. The bottom statements are single line.
- Speed and scale: "HA options with Enterprise" removed from Cold.
- Timeline: Elastic Defend, Attack Discovery, Agent Builder, and AlertZero are highlighted. "Technical preview" removed from the AlertZero wording on slides and notes.
- Agentic slide restyled after alert-zero-pitch-template slide 11 (key takeaways): three numbered rows with workflow, agent, and analyst chips, and a closing callout. Title and headline kept.

## 0.6.0 (2026-12-16)

Added
- Timeline: Jina AI acquisition (2025), ELSER and ESRE (2023), BBQ and DiskBBQ vector search (2025). Now five era columns.

Changed
- Timeline headline: "Security is not new here. It does more now." The "16 years" wording is gone.
- Slide order: security is a data problem is slide 2, land it, age it, keep it in region is slide 3, then customers, timeline, XDR, AI, agentic.
- Agentic slide returns to two rows (one flow with deterministic and agentic steps, then three cards). It keeps agents acting continuously on hunts and coverage gap remediation.

Removed
- one-engine.html (the security-quick-nov12 slide).

## 0.5.0 (2026-12-16)

Changed
- Who is Elastic: new title and subtitle ("High stakes. Real results."), left panel removed, six customer cards kept and enlarged.
- Timeline: rebuilt as four era columns (2010 to 2018 Build it yourself, 2019 to 2020 A known schema, 2021 to 2023 One agent, XDR, 2024 to 2026 AI and agents). Every item from the track record screenshots is kept, plus ECS 1.0 as the pivot, Elastic Security unified, and the 2024 to 2026 releases. Headline: security is not new here, 16 years of it.
- Speed and scale redrawn: data lands hot, ILM moves it on its own schedule through optional warm, cold, and a cache-backed frozen tier until retention is met, and individual regional deployments keep their own data, reached through cross-cluster search. Inspired by the Optimize Resources screenshot.
- XDR is now slide 7 and Your AI, your ingest is slide 8.
- Agentic slide and Workflows slide consolidated into one: AlertZero Watches, the deterministic plus agentic example run, and the hands, brain, together cards.

Removed
- agents-and-analysts.html and workflows-deterministic.html (merged into agents-and-workflows.html).

## 0.4.0 (2026-12-16)

Added
- Slide 2: "From ingest to action. One engine." copied from security-quick-nov12 (slide 3). A one-line shim in the slide supplies `EW.gen`, which this deck's style pack predates.
- Workflows slide: deterministic steps plus agentic reasoning, with an example run (trigger, enrich, agent, approve, contain, record). Based on Elastic Security Labs (Feb 2026), the Elastic blog (Mar 2026), and the docs.

Changed
- Who is Elastic: "Proven under scrutiny. Trusted at scale." Leads with a 16 year old enterprise platform and security through public scrutiny; open source is no longer the headline.
- Timeline moved to slide 4 and redrawn: nine milestones, one colored axis by era, alternating labels.
- Speed and scale tiers: Warm greyed out, Cold lower-cost with HA options in Enterprise, Frozen as a cache tier over object storage serving related data at near-hot speed.
- AI slide: OpenAI-compatible endpoints added to AI agnostic; new Open models and ML panel (Eland, OpenAI format) beside the migration path.

## 0.3.1 (2026-12-16)

Changed
- Published to GitHub as a public repo (`cojoe01/elastic-security-cso-overview`) with the `fslides` topic. Config gained `repo` and `gateway`; package.json scripts and devDependency set for hosting.

## 0.3.0 (2026-12-16)

Changed
- Who is Elastic is now slide 2. Rebuilt around security through scrutiny (open source, public detection content) and high-stakes customers: Air Force, Lawrence Livermore, SNC, Smart DCC, Texas A&M System, a US city government, Siemens, Chainguard. Public and private mixed, weighted to nation-state and critical-infrastructure targets.
- Platform slide is now slide 3. New subhead (our cloud, your cloud, on-prem), Applications and Metrics added to sources, flowing-data animation restored. Center box is now "The data plane: Elasticsearch" with Search AI Lake as its decoupled storage layer.
- SIEM differentiators: "Keep your ingest" removed. Ingest card is now hundreds of integrations or AI ingest into the ECS schema. Fourth card is transparent agentic SOC with adjustable autonomy.
- Timeline cleaned up: era bands (Search, Security, AI and agents), at most two items per year, ECS donation and AlertZero added.
- Agentic slide aligned to AlertZero (four Watches, autonomy per Worker, technical preview).

Removed
- The unverified ESG total cost of ownership study claim was left out.

## 0.2.0 (2026-12-16)

Changed
- Now a draft: every "Need:" note and "Visual to build" box removed from slides and speaker notes.
- Context slide rebuilt from security-quick-nov12 slides 3 and 4 (sources, one platform, outcomes).
- Who is Elastic: company facts, FedRAMP High, analyst recognition, and six customer stories (four public sector, two private sector).
- Speed and scale: hot to frozen tier diagram with one query, cross-cluster search across regions, ECS and OpenTelemetry.
- SIEM differentiators: AI agnostic, Automatic Migration from Splunk, keep the ingest, transparent agentic SOC with humans in the loop.
- XDR: connect CrowdStrike, SentinelOne, or Defender, use Elastic Defend, or both.
- Timeline rebuilt from the track record screenshot, extended to 2026 with acquisitions (Keep became Workflows) and AI milestones.
- Agentic SOC and Workflows merged into one slide inspired by alert-zero-pitch-template slide 8.

Removed
- Platform, architecture, endpoint choice (merged into XDR), and government ready (merged into Who is Elastic) slides.

## 0.1.0 (2026-12-16)

Added
- First framework: cover, 12 content slides, closing, and a hidden version slide.
- Speaker notes with "Need:" items for every missing figure or proof point.
- `BRIEF.md` with the source brief verbatim, assumptions, and open questions.
