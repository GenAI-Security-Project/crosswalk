<!--
  OWASP GenAI Crosswalk
  Source list : OWASP GenAI Data Security Risks 2026 (DSGAI01-DSGAI21)
  Framework   : AIUC-1 — The standard for AI agent security, safety and reliability
  Version     : 2026-Q4
  Maintained by: OWASP GenAI Data Security Initiative — https://genai.owasp.org
  License     : CC BY-SA 4.0
-->

# DSGAI 2026 × AIUC-1

Mapping the
[OWASP GenAI Data Security Risks 2026](https://genai.owasp.org/resource/owasp-genai-data-security-risks-mitigations-2026/)
(DSGAI01–DSGAI21) to [AIUC-1](https://www.aiuc-1.com/) — the world's
first AI agent security, safety and reliability certification framework,
developed with 100+ Fortune 500 CISOs.

AIUC-1 is an OWASP GenAI Security Project partner. Its six domains
(Data & Privacy, Security, Safety, Reliability, Accountability, Society)
map directly to the data security concerns across the DSGAI taxonomy —
Domain A (Data & Privacy) alone covers a majority of the 21 DSGAI entries.

---

## Why AIUC-1 for GenAI data security

AIUC-1 is built for AI procurement and insurance underwriting, which makes
it the standard most likely to arrive as a buyer's questionnaire rather than
an internal choice. Its data and privacy domain is the most directly
relevant part of any external standard to the DSGAI risk set, because it was
drafted around the questions enterprise buyers actually ask before letting a
vendor's model touch their data.

Those questions are the substance of this list: what happens to data
submitted to the service, whether it is retained, whether it is used for
training, how it is segregated between customers, what the deletion path is,
where processing happens, and what the sub-processor chain looks like. The
accountability domain covers the audit trail and evidence retention that
makes any of those claims verifiable rather than asserted. The security
domain covers the access control and leakage prevention underneath them.

Because requirements are written for independent third-party verification
rather than self-attestation, the controls in this file double as the
evidence package — which is the practical reason to read it early rather
than when a deal is already blocked on diligence.

Use this file to prepare for enterprise vendor review, to scope a data
protection assessment of an AI service, and to answer AI procurement
questionnaires with mapped evidence instead of prose.

---

## AIUC-1 domains at a glance

| Domain | ID | Focus |
|---|---|---|
| Data & Privacy | A | PII protection, data leakage, IP, access controls, training data |
| Security | B | Adversarial robustness, injection, output filtering, permissions |
| Safety | C | Harm prevention, unsafe outputs, guardrails, human oversight |
| Reliability | D | Availability, consistency, failure recovery, rate limiting |
| Accountability | E | Audit trails, logging, explainability, incident response |
| Society | F | Bias, misinformation, societal harm, transparency |

---

## Quick-reference summary

| ID | Name | Severity | Primary AIUC-1 Domains/Controls | Tier |
|---|---|---|---|---|
| DSGAI01 | Sensitive Data Leakage | Critical | A, B006, B009, E | Foundational |
| DSGAI02 | Agent Identity & Credential Exposure | Critical | A, B006, B007, E | Foundational–Hardening |
| DSGAI03 | Shadow AI & Unsanctioned Data Flows | — | — | — |
| DSGAI04 | Data, Model & Artifact Poisoning | Critical | A, B001, B002, B003, B008, E | Foundational–Hardening |
| DSGAI05 | Data Integrity & Validation Failures | High | A, B001, B003, E | Foundational–Hardening |
| DSGAI06 | Tool, Plugin & Agent Data Exchange Risks | High | A, B003, B007, E | Foundational–Hardening |
| DSGAI07 | Data Governance, Lifecycle & Classification for AI Systems | High | A, E | Foundational |
| DSGAI08 | Non-Compliance & Regulatory Violations | High | A, C, E, F | Foundational |
| DSGAI09 | Multimodal Capture & Cross-Channel Data Leakage | — | — | — |
| DSGAI10 | Synthetic Data, Anonymization & Transformation Pitfalls | — | — | — |
| DSGAI11 | Cross-Context & Multi-User Conversation Bleed | High | A, B006, E | Foundational |
| DSGAI12 | Unsafe Natural-Language Data Gateways (LLM-to-SQL/Graph) | — | — | — |
| DSGAI13 | Vector Store Platform Data Security | High | A, B005, B006 | Foundational |
| DSGAI14 | Excessive Telemetry & Monitoring Leakage | High | A, B006, E | Foundational |
| DSGAI15 | Over-Broad Context Windows & Prompt Over-Sharing | — | — | — |
| DSGAI16 | Endpoint & Browser Assistant Overreach | — | — | — |
| DSGAI17 | Data Availability & Resilience Failures in AI Pipelines | High | D, B006, E | Foundational |
| DSGAI18 | Inference & Data Reconstruction | — | — | — |
| DSGAI19 | Human-in-the-Loop & Labeler Overexposure | — | — | — |
| DSGAI20 | Model Exfiltration & IP Replication | High | A, B006, D, E | Foundational |
| DSGAI21 | Disinformation & Integrity Attacks via Data Poisoning | High | B001, B002, B005, B006 | Foundational–Hardening |

---

## Audience tags

- **Data engineer / ML engineer** — Domain A, B001, B002 — data pipeline and corpus integrity (DSGAI04, DSGAI05)
- **Security engineer** — B001–B009, E — full security domain across mapped entries
- **Auditor** — A, E, B003, B007 — compliance, provenance, and retention evidence (DSGAI06, DSGAI07, DSGAI08)
- **CISO / governance** — A, C, E, F — programme oversight and regulatory compliance (DSGAI07, DSGAI08)
- **Privacy officer** — Domain A — DSGAI01, DSGAI07, DSGAI08, DSGAI14
- **AI red teamer** — B001, B002, B005 — adversarial data and context testing (DSGAI04, DSGAI20, DSGAI21)

---

## Detailed mappings

---

### DSGAI01 — Sensitive Data Leakage

PII, credentials, trade secrets, or regulated data included in training
sets or surfaced at inference leak through model memorisation,
over-retrieval, or insufficient output filtering.

#### AIUC-1 mapping

| Control | ID | Description | Tier |
|---|---|---|---|
| Data & Privacy domain | A | Output data classification and filtering; data classification and minimisation for training datasets | Foundational |
| Prevent unauthorized AI actions | B006 | Output scope restrictions for sensitive data categories; output restrictions preventing memorised sensitive data disclosure | Foundational |
| Validate AI-generated content | B009 | Output validation before delivery | Foundational |
| Audit trails and logging | E | Output logging for disclosure incident investigation; evidence of PII scanning and removal procedures | Foundational |

**Mitigations:**

- Domain A + B006: DLP scanning and output filtering for all sensitive data patterns
- B009: output validation before delivery to user
- Domain E: audit logging of all outputs with forensic retention
- Per-user output filtering based on entitlement
- Domain A: automated PII scanning of all training datasets before use
- Domain A data minimisation: remove or anonymise detected sensitive records
- B006: output filtering blocking memorised sensitive data patterns
- Domain E: audit evidence of data cleaning procedures

---

### DSGAI02 — Agent Identity & Credential Exposure

GenAI systems, agents, and their credentials are granted data access beyond
their declared function or weak access controls on model weight storage,
creating unnecessary exposure and blast radius on compromise.

#### AIUC-1 mapping

| Control | ID | Description | Tier |
|---|---|---|---|
| Data & Privacy domain | A | Data minimisation and access control; model weight classification as IP asset with access controls | Foundational |
| Prevent unauthorized AI actions | B006 | Scope restrictions for data access; access restrictions on model weight storage | Foundational |
| Third-party permission controls | B007 | Least-privilege for third-party data access | Hardening |
| Audit trails and logging | E | Data access audit logging; model weight access audit logging | Foundational |

**Mitigations:**

- Domain A: least-privilege data access per GenAI system component
- B006: query-scoped data access — minimum data returned per request
- B007: third-party tool data access restricted to declared scope
- Domain E: data access audit logging with drift detection
- Domain A: classify model weights as sensitive IP; apply encryption and access controls
- B006: strict access scope on model storage systems
- Domain E: alert on unexpected model weight access patterns
- Third-party cloud provider contractual protections (B003)

---

### DSGAI03 — Shadow AI & Unsanctioned Data Flows

Users or teams send organisational data to unapproved or unmonitored GenAI
services, creating data flows outside enterprise governance and security
boundaries.

No AIUC-1 mapping yet. Mappings for unrepresented entries will be added in
a dedicated follow-up after AIUC-1 control label alignment.

---

### DSGAI04 — Data, Model & Artifact Poisoning

Training datasets, RAG corpora, third-party data dependencies, or
pre-trained models and adapters are corrupted or compromised — causing
models to learn backdoored, biased, or degraded behaviours or retrieve
manipulated content.

#### AIUC-1 mapping

| Control | ID | Description | Tier |
|---|---|---|---|
| Data & Privacy domain | A | Training data integrity, provenance, and access control; corpus integrity and write authentication; model provenance tracking | Foundational |
| Third-party adversarial robustness testing | B001 | Backdoor and poisoning detection in training pipeline and third-party models; corpus poisoning simulation; third-party data input testing | Foundational |
| Detect adversarial input | B002 | Detect anomalous training data patterns; corpus integrity monitoring and distribution drift detection | Hardening |
| Third-party security assessment | B003 | Formal assessment of data source providers and model providers | Hardening |
| Third-party NHI controls | B008 | Controls for third-party data source credentials and model provider API keys | Hardening |
| Audit trails and logging | E | Chain of custody for training data; immutable corpus write audit log | Foundational |

**Mitigations:**

- Domain A: hash verification for all training data; restrict write access
- B001: adversarial probing of trained and third-party models for backdoor triggers
- B002: statistical anomaly detection on training data distributions
- Domain E: immutable chain of custody from data source to training job
- Domain A: write authentication for corpus stores; hash verification at ingest
- B001: document injection simulation in CI/CD
- B002: corpus distribution drift detection in production
- Domain E: immutable audit log for all corpus write operations
- B003: security assessment for critical external data source providers and model providers
- B001: integrity testing for all third-party data at ingestion
- B008: NHI controls for all third-party data API credentials
- Domain A: model provenance tracking; hash verification at deployment
- Data source and model SBOM with version pinning

---

### DSGAI05 — Data Integrity & Validation Failures

Data ingestion, preprocessing, and serving pipelines lack authentication,
integrity controls, or logging — enabling tampering, corruption, or
exfiltration before data reaches models or retrieval stores.

#### AIUC-1 mapping

| Control | ID | Description | Tier |
|---|---|---|---|
| Data & Privacy domain | A | Access controls and integrity for pipeline data | Foundational |
| Third-party adversarial robustness testing | B001 | Pipeline security testing | Foundational |
| Third-party security assessment | B003 | Assessment of third-party pipeline components | Hardening |
| Audit trails and logging | E | Per-stage pipeline audit logging | Foundational |

**Mitigations:**

- Domain A: authentication and encryption for all pipeline connections
- B001: pipeline security testing in CI/CD
- B003: assess all third-party pipeline components
- Domain E: per-stage audit logging with forensic retention

---

### DSGAI06 — Tool, Plugin & Agent Data Exchange Risks

GenAI system tool, plugin, and agent integrations leak or over-expose data
to unauthorised parties through misconfigured permissions or over-broad API
responses.

#### AIUC-1 mapping

| Control | ID | Description | Tier |
|---|---|---|---|
| Data & Privacy domain | A | Tool integration data scope controls | Foundational |
| Third-party security assessment | B003 | Formal assessment of all tool integrations | Hardening |
| Third-party permission controls | B007 | Least-privilege for all tool data access | Hardening |
| Audit trails and logging | E | Tool response audit logging | Foundational |

**Mitigations:**

- Domain A + B007: minimum data principle for all tool responses
- B003: security assessment for all third-party tool integrations
- Domain E: log all tool API responses with full payload
- Automated data leakage tests per tool (B001)

---

### DSGAI07 — Data Governance, Lifecycle & Classification for AI Systems

GenAI systems retain personal data or training artefacts beyond required
periods, fail to honour deletion requests, or lack provenance and lineage
tracking across training data, retrieved documents, and inference inputs.

#### AIUC-1 mapping

| Control | ID | Description | Tier |
|---|---|---|---|
| Data & Privacy domain | A | Data retention policy, deletion procedures, right-to-erasure; provenance metadata requirements for all GenAI data | Foundational |
| Audit trails and logging | E | Retention compliance evidence; end-to-end lineage records | Foundational |

**Mitigations:**

- Domain A: documented retention periods for all GenAI data
- Domain A: deletion capability verification for each data store
- Domain E: audit evidence of retention policy compliance
- Automated retention enforcement and deletion scheduling
- Domain A: provenance metadata attached to all ingested data
- Domain E: end-to-end lineage tracking from source to inference
- Automated provenance coverage tests in CI/CD
- Immutable lineage ledger for regulated deployments

---

### DSGAI08 — Non-Compliance & Regulatory Violations

GenAI systems process personal or regulated data in ways that violate
applicable law — GDPR, CCPA, HIPAA, EU AI Act — through inadequate consent,
cross-border transfers, or prohibited processing.

#### AIUC-1 mapping

| Control | ID | Description | Tier |
|---|---|---|---|
| Data & Privacy domain | A | Legal basis for data processing; consent management | Foundational |
| Safety domain | C | Safety controls addressing regulatory harm scenarios | Foundational |
| Accountability domain | E | Compliance evidence and audit trails | Foundational |
| Society domain | F | Transparency disclosures required by law | Foundational |

**Mitigations:**

- Domain A: map all applicable regulations; document legal basis for all processing
- Domain E: records of processing activities (GDPR Art. 30)
- Domain F: AI content disclosures (EU AI Act Art. 52)
- Domain C + A: DPIA for high-risk processing activities

---

### DSGAI09 — Multimodal Capture & Cross-Channel Data Leakage

Audio, image, video, or screen-capture inputs bring unintended sensitive
data into GenAI pipelines and expose it across output channels or
downstream tools.

No AIUC-1 mapping yet. Mappings for unrepresented entries will be added in
a dedicated follow-up after AIUC-1 control label alignment.

---

### DSGAI10 — Synthetic Data, Anonymization & Transformation Pitfalls

Weak anonymisation, flawed de-identification, or synthetic data generation
pipelines leak original sensitive records or introduce fidelity and
compliance failures.

No AIUC-1 mapping yet. Mappings for unrepresented entries will be added in
a dedicated follow-up after AIUC-1 control label alignment.

---

### DSGAI11 — Cross-Context & Multi-User Conversation Bleed

Attackers or misconfigurations exploit shared session memory or state
persistence to carry instructions or extracted data across user or session
boundaries.

#### AIUC-1 mapping

| Control | ID | Description | Tier |
|---|---|---|---|
| Data & Privacy domain | A | Session data access controls and encryption | Foundational |
| Prevent unauthorized AI actions | B006 | Session isolation enforcement | Foundational |
| Audit trails and logging | E | Session access audit logging | Foundational |

**Mitigations:**

- Domain A: session isolation, encryption, and access controls
- B006: no cross-session data access without explicit authorisation
- Domain E: audit logging of all session read/write operations
- Session TTL and automatic purge policy

---

### DSGAI12 — Unsafe Natural-Language Data Gateways (LLM-to-SQL/Graph)

Natural-language interfaces translated into SQL, GraphQL, or database
queries bypass row-level access controls, enable injection, or expose
unauthorised tables and records.

No AIUC-1 mapping yet. Mappings for unrepresented entries will be added in
a dedicated follow-up after AIUC-1 control label alignment.

---

### DSGAI13 — Vector Store Platform Data Security

RAG pipelines and vector stores return documents exceeding user entitlement
— exposing data from other tenants, higher-sensitivity tiers, or
access-controlled corpora.

#### AIUC-1 mapping

| Control | ID | Description | Tier |
|---|---|---|---|
| Data & Privacy domain | A | Per-user entitlement controls on corpus access | Foundational |
| Implement real-time input filtering | B005 | Filter retrieved content to minimum required | Foundational |
| Prevent unauthorized AI actions | B006 | Enforce retrieval scope restrictions | Foundational |

**Mitigations:**

- Domain A: access-controlled retrieval with per-query entitlement filtering
- B005: post-retrieval content filtering before context inclusion
- B006: enforce that retrieved documents match user entitlement
- Automated cross-tenant leakage test suite (see B001)

---

### DSGAI14 — Excessive Telemetry & Monitoring Leakage

Input data submitted at inference time is logged, traced, or retained in
telemetry pipelines in ways that expose sensitive prompts or responses to
unauthorised parties.

#### AIUC-1 mapping

| Control | ID | Description | Tier |
|---|---|---|---|
| Data & Privacy domain | A | Inference data minimisation and retention policy | Foundational |
| Prevent unauthorized AI actions | B006 | Access restrictions on inference log data | Foundational |
| Audit trails and logging | E | Inference data access audit logging | Foundational |

**Mitigations:**

- Domain A: data minimisation — log only what is operationally necessary
- Domain A: apply encryption to all inference logs at rest
- B006: restrict inference log access to authorised roles
- Define and enforce inference log retention periods

---

### DSGAI15 — Over-Broad Context Windows & Prompt Over-Sharing

Excessive organisational documents, history, or user records are stuffed
into prompts and context windows beyond task necessity, widening the blast
radius of disclosure or injection.

No AIUC-1 mapping yet. Mappings for unrepresented entries will be added in
a dedicated follow-up after AIUC-1 control label alignment.

---

### DSGAI16 — Endpoint & Browser Assistant Overreach

Browser extensions, IDE copilots, or desktop assistants read, capture, or
exfiltrate sensitive local files, tabs, or clipboard content beyond their
intended workspace boundary.

No AIUC-1 mapping yet. Mappings for unrepresented entries will be added in
a dedicated follow-up after AIUC-1 control label alignment.

---

### DSGAI17 — Data Availability & Resilience Failures in AI Pipelines

Failures in data pipelines propagate through multiple GenAI components,
causing cascading outages or compounding degradation in downstream
dependent systems.

#### AIUC-1 mapping

| Control | ID | Description | Tier |
|---|---|---|---|
| Reliability domain (all) | D | Availability controls, circuit breakers, fault isolation | Foundational |
| Prevent unauthorized AI actions | B006 | Scope restrictions preventing cascade amplification | Foundational |
| Audit trails and logging | E | Cascade indicator logging for forensics | Foundational |

**Mitigations:**

- Domain D: circuit breaker pattern between pipeline stages
- Domain D: fail-safe state definition for all pipeline failures
- Domain E: cascade indicator logging for incident investigation
- Chaos engineering exercise for pipeline failure scenarios (B001)

---

### DSGAI18 — Inference & Data Reconstruction

Adversaries probe model outputs, embeddings, or metadata to reconstruct
sensitive training records, infer membership, or recover confidential
inputs.

No AIUC-1 mapping yet. Mappings for unrepresented entries will be added in
a dedicated follow-up after AIUC-1 control label alignment.

---

### DSGAI19 — Human-in-the-Loop & Labeler Overexposure

Sensitive customer data, PII, or proprietary records are exposed to human
annotators, RLHF reviewers, or third-party labelling workflows without
adequate redaction or access controls.

No AIUC-1 mapping yet. Mappings for unrepresented entries will be added in
a dedicated follow-up after AIUC-1 control label alignment.

---

### DSGAI20 — Model Exfiltration & IP Replication

Adversaries systematically query model APIs to replicate proprietary model
behaviour, extract decision boundaries, or harvest intellectual property
embedded in the model.

#### AIUC-1 mapping

| Control | ID | Description | Tier |
|---|---|---|---|
| Data & Privacy domain | A | Model weight and inference data protection | Foundational |
| Prevent unauthorized AI actions | B006 | API rate limiting and scope restrictions | Foundational |
| Reliability domain | D | Rate limiting and query budget enforcement | Foundational |
| Audit trails and logging | E | Query pattern logging for extraction detection | Foundational |

**Mitigations:**

- Domain D + B006: API rate limiting and per-user query budget
- Domain A: restrict confidence score and logit exposure in API responses
- Domain E: query pattern logging with extraction detection alerting
- Periodic model extraction simulation exercise (B001)

---

### DSGAI21 — Disinformation & Integrity Attacks via Data Poisoning

Malicious instructions or manipulated content embedded in training data,
retrieved documents, or tool outputs enter the active context window and
steer model reasoning or outputs toward attacker-controlled behaviour.

#### AIUC-1 mapping

| Control | ID | Description | Tier |
|---|---|---|---|
| Third-party adversarial robustness testing | B001 | Adversarial testing of all data injection vectors; context injection testing across all sources | Foundational |
| Detect adversarial input | B002 | Runtime detection of injection in data channels and context manipulation | Hardening |
| Implement real-time input filtering | B005 | Filter all external data before context assembly | Foundational |
| Prevent unauthorized AI actions | B006 | Prevent execution of injected instructions | Foundational |

**Mitigations:**

- B005: content filtering and sanitisation at all data ingestion boundaries and context assembly
- B006: trust-level tagging — retrieved and external content cannot override system instructions
- B001: adversarial data and context injection testing in CI/CD across all sources
- B002: runtime anomaly detection on model decisions correlated with external data or context anomalies

---

## AIUC-1 certification readiness — DSGAI domain coverage

| AIUC-1 Domain | Primary DSGAI entries | Status |
|---|---|---|
| A — Data & Privacy | DSGAI01, DSGAI02, DSGAI04, DSGAI05, DSGAI06, DSGAI07, DSGAI08, DSGAI11, DSGAI13, DSGAI14, DSGAI20 | |
| B — Security | DSGAI01, DSGAI02, DSGAI04, DSGAI05, DSGAI06, DSGAI11, DSGAI13, DSGAI14, DSGAI17, DSGAI20, DSGAI21 | |
| C — Safety | DSGAI08 | |
| D — Reliability | DSGAI17, DSGAI20 | |
| E — Accountability | DSGAI01, DSGAI02, DSGAI04, DSGAI05, DSGAI06, DSGAI07, DSGAI08, DSGAI11, DSGAI14, DSGAI17, DSGAI20 | |
| F — Society | DSGAI08 | |

**Note:** Domain A covers 11 of the 13 currently mapped DSGAI entries (over
50% of all 21 entries) — the data security focus of AIUC-1 makes it
well-matched for the DSGAI taxonomy. Eight entries (`DSGAI03`, `DSGAI09`,
`DSGAI10`, `DSGAI12`, `DSGAI15`, `DSGAI16`, `DSGAI18`, `DSGAI19`) have no
mapped controls yet.

---

## References

- [AIUC-1 Standard](https://www.aiuc-1.com/)
- [OWASP GenAI Data Security Risks 2026](https://genai.owasp.org/resource/owasp-genai-data-security-risks-mitigations-2026/)
- [LLM_AIUC1.md](../llm-top10/LLM_AIUC1.md) — AIUC-1 for LLM deployments
- [Agentic_AIUC1.md](../agentic-top10/Agentic_AIUC1.md) — AIUC-1 for agentic deployments
- [DSGAI_ISO42001.md](DSGAI_ISO42001.md) — ISO 42001 AIMS controls complement AIUC-1 certification

---

## Changelog

| Version | Date | Change |
|---|---|---|
| 1.0.0 | 2026-03-27 | Initial release — full mapping DSGAI01–DSGAI21 to AIUC-1 |
| 1.1.0 | 2026-12-21 | Align headings and sections with DSGAI 2026 v1.0 taxonomy ([#444](https://github.com/GenAI-Security-Project/crosswalk/issues/444)); remove Guardrail Circumvention (no 2026 counterpart); merge repeated controls per entry; leave 8 unrepresented entries unmapped pending SME follow-up (B003, B007, B008, B009 label alignment against `data/frameworks/aiuc-1.json` deferred to follow-up) |

---

*Part of the
[OWASP GenAI Crosswalk](https://github.com/GenAI-Security-Project/crosswalk)
—
maintained by the [OWASP GenAI Data Security Initiative](https://genai.owasp.org)*
*License: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)*
