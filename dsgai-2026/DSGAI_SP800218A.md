<!--
  OWASP GenAI Crosswalk
  Source list : OWASP GenAI Data Security Risks 2026 (DSGAI01–DSGAI21)
  Framework   : NIST SP 800-218A Secure Software Development Practices for Generative AI and Dual-Use Foundation Models
  Version     : 2026-Q4
  Maintained by: OWASP GenAI Data Security Initiative – https://genai.owasp.org
  License     : CC BY-SA 4.0
-->

# DSGAI 2026 × NIST SP 800-218A

Mapping the [OWASP GenAI Data Security Risks 2026](https://genai.owasp.org/resource/owasp-genai-data-security-risks-mitigations-2026/)
to
[NIST SP 800-218A: Secure Software Development Practices for Generative AI and Dual-Use Foundation Models](https://doi.org/10.6028/NIST.SP.800-218A)
(Initial Public Draft, March 2024).

NIST SP 800-218A extends the Secure Software Development Framework (SSDF)
with AI-specific practices covering the full lifecycle of generative AI and
foundation model development. The DSGAI 2026 mapping focuses on the data
security dimensions of GenAI systems — training data protection, data
governance, privacy preservation, and regulatory compliance. It addresses
how organisations can leverage SP 800-218A to secure the data that flows
into, through, and out of AI pipelines: from provenance and lineage of
training corpora, through access control and integrity of model artefacts,
to data retention, consent management, and cross-jurisdictional compliance.
Organisations following SSDF for their conventional software estate can
extend that programme to their AI data security posture using this mapping.
US federal agencies are directed to align with SP 800-218A under OMB
memoranda referencing the SSDF.

---

## Why NIST SP 800-218A for GenAI data security

SP 800-218A extends the Secure Software Development Framework to generative
AI, and its **PS** practice group — protect the software — is where GenAI
data security gets an owner and a place in the pipeline rather than a policy
document.

**PS.1** requires protecting all forms of code and data from unauthorised
access and tampering. Read against this list, that covers training corpora,
fine-tuning datasets, embeddings, retrieval indexes, and prompt templates as
protected artifacts subject to access control and logging — a framing that
puts them under the same regime as source code, which is roughly the right
level of care and considerably more than they usually get. **PS.2** and
**PS.3** cover integrity verification and provenance for data and model
artifacts, which is the supply-chain half of poisoning defence.

The **PW** practices cover the build side: **PW.5** secure coding, which
here means keeping credentials and regulated data out of prompts, prompt
templates, and log statements; **PW.7** review, which means checking model
behaviour for memorisation and over-broad retrieval before release; and
**PW.8** testing, which means probing for reconstruction and cross-tenant
bleed. **RV.1** covers production disclosure incidents.

Use this file to place data protection activities in an existing SDLC, and
to extend an SSDF attestation to cover AI data pipelines.

---

## SP 800-218A practice groups

| Group | ID | Purpose |
|---|---|---|
| Produce Well-Secured Software | PW | Security requirements, design, reuse, secure coding, review, and testing across the AI development lifecycle |
| Protect the Software | PS | Protecting model weights, training data, pipeline code, and build artefacts from unauthorised access and tampering |
| Respond to Vulnerabilities | RV | Identifying, assessing, remediating, and analysing AI-specific vulnerabilities including emergent behaviours |

---

## Quick-reference summary

| ID | Name | Severity | SP 800-218A Practices | Scope |
|---|---|---|---|---|
| DSGAI01 | Sensitive Data Leakage | Critical | PS.1.1-PS, PW.5.1-PS, PW.7.2-PS, RV.1.1-PS | Both |
| DSGAI02 | Agent Identity & Credential Exposure | — | — | — |
| DSGAI03 | Shadow AI & Unsanctioned Data Flows | High | PW.4.1-PS, PS.1.1-PS, RV.1.1-PS | Both |
| DSGAI04 | Data, Model & Artifact Poisoning | Critical | PS.1.1-PS, PS.3.1-PS, PW.4.1-PS, RV.3.1-PS, PS.2.1-PS, RV.1.1-PS | Both |
| DSGAI05 | Data Integrity & Validation Failures | High | PS.2.1-PS, PS.3.1-PS, PW.4.1-PS | Both |
| DSGAI06 | Tool, Plugin & Agent Data Exchange Risks | — | — | — |
| DSGAI07 | Data Governance, Lifecycle & Classification for AI Systems | High | PW.1.1-PS, PW.2.1-PS, PS.3.1-PS, RV.2.1-PS, RV.3.1-PS | Both |
| DSGAI08 | Non-Compliance & Regulatory Violations | Critical | PW.1.1-PS, PW.2.1-PS, RV.3.1-PS, PS.1.1-PS, PW.7.2-PS, RV.1.1-PS, PS.3.1-PS | Both |
| DSGAI09 | Multimodal Capture & Cross-Channel Data Leakage | — | — | — |
| DSGAI10 | Synthetic Data, Anonymization & Transformation Pitfalls | Medium | PW.7.2-PS, PW.8.2-PS, RV.3.1-PS | Build |
| DSGAI11 | Cross-Context & Multi-User Conversation Bleed | — | — | — |
| DSGAI12 | Unsafe Natural-Language Data Gateways (LLM-to-SQL/Graph) | — | — | — |
| DSGAI13 | Vector Store Platform Data Security | — | — | — |
| DSGAI14 | Excessive Telemetry & Monitoring Leakage | — | — | — |
| DSGAI15 | Over-Broad Context Windows & Prompt Over-Sharing | Medium | PW.1.1-PS, PW.2.1-PS | Build |
| DSGAI16 | Endpoint & Browser Assistant Overreach | — | — | — |
| DSGAI17 | Data Availability & Resilience Failures in AI Pipelines | — | — | — |
| DSGAI18 | Inference & Data Reconstruction | High | PW.1.1-PS, PW.2.1-PS, PS.1.1-PS | Both |
| DSGAI19 | Human-in-the-Loop & Labeler Overexposure | — | — | — |
| DSGAI20 | Model Exfiltration & IP Replication | High | PS.1.1-PS, PS.3.1-PS | Both |
| DSGAI21 | Disinformation & Integrity Attacks via Data Poisoning | — | — | — |

---

## Audience tags

`data-engineer` `privacy-officer` `security-engineer` `ml-engineer` `compliance-officer` `ciso` `dpo`

- **Data engineer / ML engineer** – PW and PS practices per entry; data pipeline security and governance
- **Privacy officer / DPO** – PW.1 and PW.2 entries; data minimisation, consent, and retention requirements
- **Security engineer** – PS and RV practices; access logging, integrity verification, and incident response
- **Compliance officer** – full file; SSDF alignment, regulatory traceability, and data law compliance
- **CISO** – PW.1 and PW.2 entries; data governance strategy and risk prioritisation

---

## Detailed mappings

---

### DSGAI01 — Sensitive Data Leakage

**Severity:** Critical

Sensitive data such as personal data, credentials, regulated records and
confidential business data leaks through GenAI outputs, through models
that memorised it during training, or through retrieval that returns it
to users without entitlement. Missing data access logs mean the leak is
not detected.

**Real-world references:**

- Samsung source code leak (2023) — proprietary code exposed through
  employee prompts to ChatGPT
- Training data extraction attacks (Carlini et al., 2023) — verbatim
  training data extracted from production LLMs

#### SP 800-218A mapping

| Practice | ID | Group | Description |
|---|---|---|---|
| Protect all code from unauthorised access — data exfiltration prevention | PS.1.1-PS | PS | Implement controls preventing sensitive data exfiltration through model interfaces, API endpoints, and pipeline outputs; enforce data classification boundaries Implement comprehensive audit logging for all access to training data, model weights, embedding stores, and pipeline configuration; enforce tamper-evident log storage |
| Secure coding — data handling in AI pipelines | PW.5.1-PS | PW | Enforce secure coding practices for all data handling in AI pipelines; implement output filtering, PII detection, and data masking before model responses reach consumers |
| Review for security vulnerabilities — data leakage review | PW.7.2-PS | PW | Include data leakage and memorisation scenarios in pre-release security reviews; verify that outputs cannot reveal training data or sensitive context |
| Identify and confirm vulnerabilities — audit-driven detection | RV.1.1-PS | RV | Establish procedures to detect data access anomalies using audit logs; define triage workflows for suspicious access patterns across AI data stores |

#### Mitigations

**Foundational**

- PS.1.1-PS: Classify all data entering AI pipelines by sensitivity;
  implement DLP controls on model output channels that detect and block
  responses containing PII, credentials, or data above the authorised
  classification level
- PW.5.1-PS: Enforce secure data handling standards across all AI
  pipeline code — no plaintext storage of sensitive training data, no
  logging of PII in inference traces, encryption at rest and in transit
- PW.7.2-PS: Include training data memorisation and extraction scenarios
  in pre-release security reviews; test whether models can reproduce
  sensitive training content
- PS.1.1-PS: Enable audit logging on all training data repositories, model
  registries, and embedding stores — log identity, timestamp, data object,
  and operation type for every access event
- Define a data access logging policy that covers all AI pipeline stages
  from data ingestion through inference; enforce at architecture review
- RV.1.1-PS: Establish baseline access patterns for AI data stores;
  configure alerts for deviations including bulk downloads, out-of-hours
  access, and access from unexpected identities

**Hardening**

- PS.1.1-PS: Deploy output-side DLP that scans model responses in
  real-time for PII, credentials, and sensitive patterns; block or
  redact before delivery to the consumer
- PW.7.2-PS: Conduct memorisation audits — use extraction attacks
  against your own models to quantify memorisation risk before
  production deployment
- PW.5.1-PS: Implement data masking in training data preprocessing —
  replace or tokenise PII before data enters training pipelines
- PS.1.1-PS: Implement tamper-evident log storage — write-once storage or
  cryptographic chaining to prevent log deletion or modification by
  compromised accounts
- RV.1.1-PS: Integrate AI data access logs into your SIEM; create
  correlation rules for multi-stage exfiltration patterns across training
  data, embeddings, and model query interfaces
- Implement per-dataset and per-model access quotas; alert on consumption
  anomalies that may indicate exfiltration attempts

**Advanced**

- Apply differential privacy during training to bound memorisation risk;
  measure and report the privacy guarantee (epsilon) for each model
- PS.1.1-PS: Deploy canary data detection — embed known canary records
  in training data and monitor model outputs for canary reproduction
  as an ongoing memorisation indicator
- PW.7.2-PS: Implement automated data leakage testing in CI/CD — gate
  model promotion on passing extraction resistance benchmarks
- PS.1.1-PS: Deploy data-level access logging that captures field-level
  access within structured training datasets — not just file-level access
- RV.1.1-PS: Build automated anomaly detection models over access logs
  to identify subtle exfiltration patterns invisible to rule-based alerts
- Conduct quarterly access log reviews with data stewards to verify
  access patterns align with authorised use cases

#### Tools

| Tool | Type | Link |
|---|---|---|
| Presidio | Open-source | <https://github.com/microsoft/presidio> |
| LLM Guard | Open-source | <https://github.com/protectai/llm-guard> |
| Nightfall | Commercial | <https://www.nightfall.ai> |
| OpenDP | Open-source | <https://opendp.org> |
| OpenTelemetry | Open-source | <https://opentelemetry.io> |
| Elastic SIEM | Open-source | <https://www.elastic.co/security> |
| AWS CloudTrail | Commercial | <https://aws.amazon.com/cloudtrail/> |
| Azure Monitor | Commercial | <https://azure.microsoft.com/en-us/products/monitor> |

#### Cross-references

- LLM Top 10: LLM08 Hidden Context Exposure, LLM01 Prompt Injection,
  LLM05 Data and Model Poisoning
- Agentic Top 10: ASI01 Agent Goal Hijack, ASI02 Tool Misuse, ASI06
  Memory & Context Poisoning
- Other frameworks: MITRE ATLAS AML.T0024 – GDPR Art. 32 – NIST CSF 2.0
  PR.DS-5 – NIST CSF 2.0 DE.CM – ISO 42001 6.1.2 – SSDF PS.1

---

### DSGAI02 — Agent Identity & Credential Exposure

GenAI agents and pipelines use identities, API keys and tokens that are
over-scoped, long-lived or exposed in prompts, code and logs, so an
attacker who obtains them reaches data stores and model artifacts.

No SP 800-218A mapping yet. Practices for this entry will be added with the practice-ID fix.

---

### DSGAI03 — Shadow AI & Unsanctioned Data Flows

**Severity:** High

Staff and teams send data to GenAI tools, plugins and services that no
one approved or monitors, creating data flows outside governance,
logging and contractual controls.

#### SP 800-218A mapping

| Practice | ID | Group | Description |
|---|---|---|---|
| Reuse existing well-secured software — AI tool vetting | PW.4.1-PS | PW | Vet all AI tools, services, and plugins before organisational adoption; verify data handling, security posture, and compliance capabilities |
| Protect all code from unauthorised access — shadow AI detection | PS.1.1-PS | PS | Implement controls to detect and prevent unauthorised AI tool usage that processes organisational data outside governed pipelines |
| Identify and confirm vulnerabilities — shadow AI exposure monitoring | RV.1.1-PS | RV | Establish procedures to identify data exposure from shadow AI tool usage; define triage and remediation workflows for unsanctioned data processing |

#### Mitigations

**Foundational**

- PW.4.1-PS: Establish an approved AI tools registry — all AI tools and
  services must pass security and data handling review before organisational
  use; publish the approved list and enforce through policy
- PS.1.1-PS: Implement network-level controls to detect data flows to
  known AI service endpoints from corporate networks — DLP policies that
  flag uploads to unsanctioned AI services
- Define an acceptable AI use policy that specifies data classification
  restrictions for AI tool usage; enforce through training and monitoring

**Hardening**

- RV.1.1-PS: Deploy CASB or equivalent controls to monitor and alert on
  organisational data sent to unsanctioned AI services; establish triage
  procedures for detected shadow AI usage
- PW.4.1-PS: Require AI tool vendors to provide data processing agreements,
  security certifications, and data residency commitments before approval
- PS.1.1-PS: Implement endpoint DLP controls that detect copy-paste of
  sensitive data into browser-based AI tools

**Advanced**

- PW.4.1-PS: Conduct periodic shadow AI audits — scan network logs, SaaS
  usage data, and expense reports for evidence of unsanctioned AI tool
  procurement or usage
- RV.1.1-PS: Build automated shadow AI detection pipelines that
  continuously monitor for new AI service endpoints and alert on first use
- PS.1.1-PS: Integrate shadow AI controls into ZTNA policies; block
  data transfer to unapproved AI services at the identity layer

#### Tools

| Tool | Type | Link |
|---|---|---|
| Netskope | Commercial | <https://www.netskope.com> |
| Microsoft Defender for Cloud Apps | Commercial | <https://www.microsoft.com/en-us/security/business/siem-and-xdr/microsoft-defender-cloud-apps> |
| Zscaler | Commercial | <https://www.zscaler.com> |
| OpenDLP | Open-source | <https://github.com/ezarko/opendlp> |

#### Cross-references

- LLM Top 10: LLM04 Supply Chain, LLM03 Excessive Agency
- Agentic Top 10: ASI04 Agentic Supply Chain Vulnerabilities, ASI10 AI
  Agent Dependency Failures
- Other frameworks: NIST CSF 2.0 ID.AM – ISO 27001 A.8.1 – CIS Control 2

---

### DSGAI04 — Data, Model & Artifact Poisoning

**Severity:** Critical

Training data, fine-tuning sets, RAG corpora, third-party datasets and
pre-trained models or adapters are poisoned or tampered with, so GenAI
systems learn or retrieve wrong or malicious content.

**Real-world references:**

- Nightshade (2023) – poison pixels corrupted image generation model
  behaviour at scale through training data manipulation
- Hugging Face model repository incidents (2024) – malicious model
  artefacts uploaded to public repositories with embedded payloads

#### SP 800-218A mapping

| Practice | ID | Group | Description |
|---|---|---|---|
| Protect all code from unauthorised access — data and artefact integrity | PS.1.1-PS | PS | Protect training data, model weights, adapters, and pipeline artefacts from unauthorised modification; enforce write access controls and integrity monitoring |
| Archive and protect software releases — versioned artefact management | PS.3.1-PS | PS | Maintain versioned, integrity-verified snapshots of all training data, model checkpoints, and pipeline artefacts; enable rollback to known-good state |
| Reuse existing well-secured software — dataset and artefact vetting | PW.4.1-PS | PW | Vet all third-party datasets, pre-trained models, and pipeline components for provenance, integrity, and potential poisoning before use Vet all third-party data sources, APIs, and pre-trained components for security, quality, compliance, and provenance before use in AI pipelines |
| Analyse root causes — poisoning forensics | RV.3.1-PS | RV | When poisoning is detected, conduct forensic analysis to identify corrupted records, trace to source, and determine blast radius across dependent models |
| Verify software integrity — third-party data integrity | PS.2.1-PS | PS | Verify integrity of all third-party data deliveries using checksums, signatures, or schema validation; detect tampering or corruption before pipeline ingestion |
| Identify and confirm vulnerabilities — third-party monitoring | RV.1.1-PS | RV | Monitor for security advisories and quality issues from third-party data providers; establish triage procedures for third-party data incidents |

#### Mitigations

**Foundational**

- PS.1.1-PS: Implement strict write access controls on all training data
  repositories, model registries, and pipeline artefact stores — enforce
  least privilege with MFA for write operations; log all modifications
- PW.4.1-PS: Establish a data and artefact approval process — all new
  datasets and pre-trained models must pass provenance, integrity, and
  statistical quality review before entering any pipeline
- PS.3.1-PS: Implement immutable versioning for all training data snapshots
  and model checkpoints — every training run must reference a specific,
  integrity-verified version
- PW.4.1-PS: Establish a third-party data approval process — all external
  data sources must pass security review, quality assessment, compliance
  verification, and provenance documentation before entering any pipeline
- PS.2.1-PS: Verify integrity of every third-party data delivery —
  validate checksums, schemas, and statistical profiles against expected
  baselines; reject deliveries that fail validation
- Maintain a third-party data inventory documenting all external data
  dependencies, their providers, and the AI systems that consume them

**Hardening**

- PW.4.1-PS: Apply anomaly detection to training data before each run —
  flag statistical outliers, unexpected distributions, and content
  inconsistent with the declared source domain
- PS.3.1-PS: Maintain a secure artefact registry with signed checksums;
  implement automated integrity verification on every pipeline stage
  transition
- RV.3.1-PS: Establish a poisoning forensics playbook — procedures for
  isolating corrupted data, tracing to origin, and determining influence
  on model weights and downstream consumers
- RV.1.1-PS: Subscribe to third-party provider security advisories
  and data quality notifications; define triage SLAs for third-party
  data incidents
- PW.4.1-PS: Conduct periodic re-assessment of third-party data
  providers — verify that security, quality, and compliance posture
  remains acceptable; include in vendor risk management programme
- PS.2.1-PS: Implement automated third-party data quality monitoring
  — continuous profiling of incoming data feeds with alerting on
  quality degradation or unexpected changes

**Advanced**

- PW.4.1-PS: Conduct backdoor detection (neural cleanse or equivalent)
  on all new model versions trained on external data before production
  promotion
- Apply differential privacy during training to bound the influence of
  any single training example — measure and track privacy budget
- RV.3.1-PS: Implement continuous data integrity monitoring — alert on
  distribution drift in training data that may indicate ongoing poisoning
- PW.4.1-PS: Implement data sandboxing for new third-party data sources
  — isolate and evaluate in a non-production environment before
  integration into production pipelines
- RV.1.1-PS: Build automated third-party risk scoring that continuously
  evaluates provider risk based on incident history, compliance status,
  and data quality trends
- PS.2.1-PS: Deploy supply chain integrity verification (SLSA or
  equivalent) for critical third-party data dependencies

#### Tools

| Tool | Type | Link |
|---|---|---|
| IBM Adversarial Robustness Toolbox | Open-source | <https://github.com/Trusted-AI/adversarial-robustness-toolbox> |
| CleanLab | Open-source | <https://github.com/cleanlab/cleanlab> |
| ModelScan | Open-source | <https://github.com/protectai/modelscan> |
| Great Expectations | Open-source | <https://greatexpectations.io> |
| CycloneDX | Open-source | <https://cyclonedx.org> |
| Sigstore | Open-source | <https://www.sigstore.dev> |
| OWASP Dependency-Check | Open-source | <https://owasp.org/www-project-dependency-check/> |

#### Cross-references

- LLM Top 10: LLM05 Data and Model Poisoning, LLM04 Supply Chain
- Agentic Top 10: ASI04 Agentic Supply Chain Vulnerabilities, ASI06
  Memory & Context Poisoning, ASI10 AI Agent Dependency Failures
- Other frameworks: MITRE ATLAS AML.T0032 – NIST CSF 2.0 PR.DS-8 – ISO
  42001 6.1.2 – SSDF PW.4 – NIST CSF 2.0 ID.SC – ISO 27036 – MITRE ATLAS
  AML.T0056

---

### DSGAI05 — Data Integrity & Validation Failures

**Severity:** High

Data entering GenAI pipelines is not validated for integrity, provenance
or quality, so malformed, stale or tampered data silently corrupts
training, retrieval and outputs.

#### SP 800-218A mapping

| Practice | ID | Group | Description |
|---|---|---|---|
| Verify software integrity — data provenance verification | PS.2.1-PS | PS | Verify provenance and integrity of all datasets used in training, fine-tuning, and evaluation; maintain cryptographic attestation of data origin and chain of custody |
| Archive and protect software releases — data versioning with provenance | PS.3.1-PS | PS | Maintain versioned dataset snapshots with provenance metadata recording origin, collection method, processing steps, and quality metrics |
| Reuse existing well-secured software — dataset quality vetting | PW.4.1-PS | PW | Vet all datasets for quality, completeness, representativeness, and fitness for purpose before use in any training or evaluation pipeline |

#### Mitigations

**Foundational**

- PS.2.1-PS: Establish provenance requirements for all training data —
  every dataset must have documented origin, collection methodology,
  licensing terms, and chain of custody before entering any pipeline
- PW.4.1-PS: Define data quality gates for AI pipelines — completeness,
  consistency, accuracy, and representativeness thresholds that datasets
  must meet before use
- PS.3.1-PS: Implement dataset versioning with provenance metadata;
  every training run must reference a specific dataset version with
  complete provenance record

**Hardening**

- PS.2.1-PS: Implement cryptographic data provenance — hash chains or
  digital signatures on dataset snapshots that provide tamper-evident
  chain of custody from source to training pipeline
- PW.4.1-PS: Deploy automated data quality monitoring — statistical
  profiling, schema validation, and distribution analysis on every
  dataset version before pipeline ingestion
- PS.3.1-PS: Maintain a data catalogue with searchable provenance
  records enabling traceability from any model output to its training
  data lineage

**Advanced**

- PS.2.1-PS: Implement W3C PROV or equivalent provenance standard for
  all AI data assets — enable machine-readable provenance queries across
  the full data supply chain
- PW.4.1-PS: Build automated data quality scoring that continuously
  monitors dataset health metrics and alerts on degradation trends
- Extend provenance tracking to cover synthetic data generation —
  record the source model, parameters, and seed data for all generated
  training content

#### Tools

| Tool | Type | Link |
|---|---|---|
| Great Expectations | Open-source | <https://greatexpectations.io> |
| DVC (Data Version Control) | Open-source | <https://dvc.org> |
| Apache Atlas | Open-source | <https://atlas.apache.org> |
| Pachyderm | Open-source | <https://github.com/pachyderm/pachyderm> |

#### Cross-references

- LLM Top 10: LLM05 Data and Model Poisoning, LLM04 Supply Chain
- Agentic Top 10: ASI04 Agentic Supply Chain Vulnerabilities
- Other frameworks: NIST AI RMF Map 2.3 – ISO 42001 A.7.3 – EU AI Act
  Art. 10

---

### DSGAI06 — Tool, Plugin & Agent Data Exchange Risks

Tools, plugins and other agents exchange data with GenAI systems through
over-broad permissions and unfiltered responses, leaking data or
importing untrusted content.

No SP 800-218A mapping yet. Practices for this entry will be added with the practice-ID fix.

---

### DSGAI07 — Data Governance, Lifecycle & Classification for AI Systems

**Severity:** High

Data in GenAI systems lacks inventory, classification, lineage,
retention rules and clear ownership, so organisations cannot see what
data each system uses, trace where it came from, or delete it on time.

#### SP 800-218A mapping

| Practice | ID | Group | Description |
|---|---|---|---|
| Define security requirements — data inventory and classification | PW.1.1-PS | PW | Define security requirements mandating a complete data inventory covering all datasets used in training, fine-tuning, RAG, and evaluation; classify by sensitivity Define security requirements governing data retention periods, deletion procedures, and right-to-erasure compliance for all data in AI pipelines Define security requirements governing how datasets may be combined for AI training and inference; require aggregation impact assessments before merging datasets Define security requirements mandating AI-specific data governance including data stewardship, accountability structures, and policy enforcement mechanisms |
| Design software — data flow transparency | PW.2.1-PS | PW | Design AI pipelines with documented data flow diagrams showing data origins, transformations, storage locations, and access points; maintain as living artefacts Design AI data pipelines with built-in lineage tracking; require lineage metadata capture at every transformation step as an explicit design requirement Design AI data pipelines with aggregation controls that prevent combination of datasets whose joint sensitivity exceeds authorised classification levels Design AI systems with governance controls integrated into pipeline architecture; embed policy enforcement, approval workflows, and audit capabilities |
| Archive and protect software releases — lineage-aware artefact management | PS.3.1-PS | PS | Maintain end-to-end data lineage records linking every model version to its training data, transformations, and intermediate artefacts Maintain versioned data and model artefacts with retention metadata; enable selective data removal and model retraining on deletion requests |
| Assess, prioritise, and remediate — deletion request remediation | RV.2.1-PS | RV | Define procedures to assess and remediate data deletion requests including impact analysis on trained models and retraining requirements |
| Analyse root causes — governance failure analysis | RV.3.1-PS | RV | When data governance failures contribute to AI incidents, conduct root cause analysis to identify governance gaps and strengthen frameworks |

#### Mitigations

**Foundational**

- PW.1.1-PS: Establish a comprehensive data inventory for all AI systems
  covering training datasets, fine-tuning corpora, RAG sources, evaluation
  benchmarks, and prompt templates — classify each by sensitivity level
- PW.2.1-PS: Create and maintain data flow diagrams for every AI pipeline;
  document data origins, transformations, intermediate storage, and all
  consumers of each dataset
- Define data visibility requirements as mandatory security design
  requirements reviewed at architecture gates
- PS.3.1-PS: Implement data lineage tracking that records the full
  transformation chain from raw data sources through preprocessing,
  augmentation, and training to model artefact — link every model
  version to its complete data ancestry
- PW.2.1-PS: Include end-to-end data lineage as an explicit design
  requirement for all AI pipelines; review at architecture gates
- Define lineage metadata standards specifying what must be captured at
  each pipeline stage — source, transformation, timestamp, operator, and
  output hash
- PW.1.1-PS: Define data retention policies for every AI data asset class
  — training data, fine-tuning data, inference logs, embeddings, and model
  checkpoints; align with regulatory requirements (GDPR Art. 17, CCPA)
- PS.3.1-PS: Implement retention metadata on all data and model artefacts;
  enable automated identification of artefacts containing data subject to
  deletion requests
- Document which models were trained on which data versions — enable
  impact analysis when deletion requests are received
- PW.1.1-PS: Establish a data aggregation policy for AI systems — require
  a privacy and sensitivity impact assessment before any dataset merge
  operation that combines data from different sources or classifications
- PW.2.1-PS: Design data pipelines with explicit aggregation boundaries;
  document which dataset combinations are authorised and which are
  prohibited
- Classify combined datasets at the highest sensitivity of any
  contributing source plus aggregation uplift where re-identification
  risk increases
- PW.1.1-PS: Establish an AI data governance framework defining roles
  (data stewards, data owners, AI system owners), responsibilities,
  and accountability for all data in AI pipelines
- PW.2.1-PS: Integrate governance controls into AI pipeline design —
  approval workflows for data ingestion, model training, and deployment;
  policy-as-code enforcement at pipeline gates
- Define data governance policies covering classification, access,
  retention, quality, and compliance for all AI data assets

**Hardening**

- PW.1.1-PS: Implement automated data discovery and classification tools
  to detect undocumented datasets entering AI pipelines; alert on
  unclassified data usage
- PW.2.1-PS: Integrate data lineage tracking into ML pipeline orchestration
  tools; automatically capture data transformations and dependencies
- Publish data transparency reports for internal stakeholders documenting
  what data each AI system consumes and how it is processed
- PS.3.1-PS: Deploy automated lineage capture integrated with ML pipeline
  orchestration tools (MLflow, Kubeflow, etc.) — eliminate manual lineage
  documentation that becomes stale
- PW.2.1-PS: Design data pipelines as directed acyclic graphs with
  immutable intermediate artefacts; lineage is inherent in the pipeline
  structure
- Implement lineage validation gates — block model promotion if lineage
  records are incomplete or inconsistent
- RV.2.1-PS: Establish a deletion request processing workflow that
  includes: data identification, model impact assessment, data removal
  from all pipeline stages, and model retraining scheduling
- PS.3.1-PS: Implement automated retention enforcement — artefacts
  exceeding retention periods are flagged for review and deletion;
  dependent models are identified for retraining
- Deploy machine unlearning techniques where full retraining is
  infeasible — validate that unlearning effectively removes the
  influence of deleted data
- PW.1.1-PS: Implement technical controls that enforce aggregation
  policies — automated checks that verify dataset combination compliance
  before pipeline execution
- PW.2.1-PS: Conduct re-identification risk assessments on aggregated
  datasets before use in training; apply k-anonymity, l-diversity, or
  differential privacy as appropriate
- Deploy data masking or tokenisation on identifying fields before
  aggregation into training datasets
- PW.1.1-PS: Implement policy-as-code governance — encode data governance
  policies in machine-executable form; enforce automatically at pipeline
  execution time
- PW.2.1-PS: Deploy governance dashboards providing real-time visibility
  into policy compliance across all AI systems — track violations,
  exceptions, and remediation status
- RV.3.1-PS: Include governance gap analysis in all AI incident post-mortems
  — identify whether governance failures contributed to the incident and
  strengthen accordingly

**Advanced**

- PW.1.1-PS: Implement continuous data inventory reconciliation — compare
  declared data usage against actual pipeline execution logs to detect
  undeclared data sources
- PW.2.1-PS: Deploy runtime data flow monitoring that validates actual
  data movement matches documented architecture; alert on deviations
- Extend transparency to external stakeholders where required by
  regulation — publish model cards documenting data usage
- PS.3.1-PS: Build queryable lineage graphs that enable forward and
  backward tracing — from any data source to all affected models and
  from any model to all contributing data sources
- PW.2.1-PS: Integrate lineage with incident response — enable rapid
  identification of all models affected when a data source is found to
  be compromised or biased
- Implement lineage-based impact analysis for data retention and deletion
  requests — trace which models must be retrained when data is removed
- PW.1.1-PS: Implement data lifecycle management that tracks every
  data record from ingestion through model training to model retirement;
  enable complete audit trail for regulatory response
- RV.2.1-PS: Build automated deletion impact analysis — on receiving
  a deletion request, automatically identify all affected datasets,
  embeddings, models, and downstream consumers
- Research and deploy certified machine unlearning with verifiable
  guarantees that deleted data cannot be extracted from retrained models
- PW.1.1-PS: Build automated aggregation risk scoring that evaluates
  re-identification probability as datasets are combined; block
  high-risk aggregations without explicit approval
- PW.2.1-PS: Implement privacy-preserving data aggregation techniques
  — federated learning, secure multi-party computation, or
  differential privacy mechanisms for cross-source training
- Conduct periodic re-identification audits on production training
  datasets to verify aggregation controls remain effective
- PW.1.1-PS: Implement continuous governance compliance monitoring —
  automated assessment of all AI pipelines against governance policies
  with alerting on non-compliance
- PW.2.1-PS: Build governance maturity scoring for AI systems — assess
  each system against governance maturity criteria and prioritise
  improvement based on risk
- RV.3.1-PS: Conduct periodic governance effectiveness reviews — assess
  whether governance frameworks are achieving their objectives and
  adapt based on incident trends

#### Tools

| Tool | Type | Link |
|---|---|---|
| Apache Atlas | Open-source | <https://atlas.apache.org> |
| Amundsen | Open-source | <https://www.amundsen.io> |
| Google Data Catalog | Commercial | <https://cloud.google.com/data-catalog> |
| Collibra | Commercial | <https://www.collibra.com> |
| OpenLineage | Open-source | <https://openlineage.io> |
| Marquez | Open-source | <https://marquezproject.ai> |
| MLflow | Open-source | <https://mlflow.org> |
| DataHub | Open-source | <https://datahubproject.io> |
| Immuta | Commercial | <https://www.immuta.com> |
| OneTrust | Commercial | <https://www.onetrust.com> |
| DVC (Data Version Control) | Open-source | <https://dvc.org> |
| ARX Data Anonymization | Open-source | <https://arx.deidentifier.org> |
| OpenDP | Open-source | <https://opendp.org> |
| Google Differential Privacy | Open-source | <https://github.com/google/differential-privacy> |
| Presidio | Open-source | <https://github.com/microsoft/presidio> |
| Atlan | Commercial | <https://atlan.com> |
| Open Policy Agent | Open-source | <https://www.openpolicyagent.org> |

#### Cross-references

- LLM Top 10: LLM05 Data and Model Poisoning, LLM04 Supply Chain, LLM09
  Vector and Embedding Weaknesses, LLM03 Excessive Agency
- Agentic Top 10: ASI04 Agentic Supply Chain Vulnerabilities, ASI06
  Memory & Context Poisoning, ASI09 Human-Agent Trust Exploitation
- Other frameworks: EU AI Act Art. 13 – ISO 42001 A.7 – NIST AI RMF Map
  1.1 – NIST AI RMF Measure 2.6 – ISO 42001 A.7.3 – EU AI Act Art. 12 –
  GDPR Art. 17 – CCPA Sec. 1798.105 – NIST Privacy Framework CT.DP-P –
  GDPR Art. 5(1)(c) – NIST Privacy Framework CT.DM-P – ISO 27701 A.7.4 –
  NIST AI RMF Govern – ISO 42001 5.1 – EU AI Act Art. 9 – OECD AI
  Principles

---

### DSGAI08 — Non-Compliance & Regulatory Violations

**Severity:** Critical

GenAI data processing breaks legal and contractual obligations: missing
consent or lawful basis, use beyond the stated purpose, data rights and
licensing, cross-border transfer and data localisation rules, or missing
evidence of compliance.

**Real-world references:**

- Italian Garante ChatGPT ban (2023) — temporary ban for GDPR
  non-compliance regarding training data processing
- EU AI Act (2024) — comprehensive AI regulation with obligations for
  training data governance, transparency, and human oversight

#### SP 800-218A mapping

| Practice | ID | Group | Description |
|---|---|---|---|
| Define security requirements — regulatory compliance requirements | PW.1.1-PS | PW | Define security requirements that mandate compliance with all applicable data protection, privacy, and AI-specific regulations for each AI system deployment Define security requirements mandating consent verification before personal data enters AI training, fine-tuning, or inference pipelines Define security requirements that establish clear data ownership, licensing terms, and permitted use for all datasets in AI pipelines Define security requirements enforcing data purpose limitation — each dataset must have documented permitted uses and technical controls preventing unauthorised repurposing Define security requirements mandating compliance with data localization laws for all AI pipeline data; document jurisdictional restrictions for each dataset |
| Design software — compliance-by-design | PW.2.1-PS | PW | Design AI systems with regulatory compliance built into architecture; embed compliance controls, audit capabilities, and regulatory reporting into pipeline design Design AI systems with consent enforcement mechanisms that validate consent status before data processing and honour consent withdrawal across all pipeline stages |
| Analyse root causes — compliance failure analysis | RV.3.1-PS | RV | When regulatory non-compliance is identified, conduct root cause analysis to determine the gap, affected data subjects, and required remediation |
| Protect all code from unauthorised access — ownership-based access controls | PS.1.1-PS | PS | Implement access controls that enforce data ownership boundaries; prevent use of datasets outside their licensed scope or ownership agreement Implement access controls that enforce data localization boundaries; prevent data transfer or processing outside authorised jurisdictions |
| Review for security vulnerabilities — misuse and manipulation detection | PW.7.2-PS | PW | Include data misuse and manipulation scenarios in pre-release reviews; verify that purpose limitation controls are enforced and cannot be bypassed |
| Identify and confirm vulnerabilities — production misuse monitoring | RV.1.1-PS | RV | Establish procedures to detect data misuse and manipulation in production including monitoring for purpose-scope violations and data manipulation patterns |
| Archive and protect software releases — jurisdiction-aware artefact management | PS.3.1-PS | PS | Maintain jurisdiction metadata on all data and model artefacts; enable verification that training and serving comply with localization requirements |

#### Mitigations

**Foundational**

- PW.1.1-PS: Establish a regulatory compliance registry for all AI systems
  — document applicable regulations (GDPR, CCPA, EU AI Act, sector
  rules), compliance obligations, and responsible officers for each
  system
- PW.2.1-PS: Design compliance controls into AI pipeline architecture —
  consent verification, purpose limitation, data minimisation, and
  transparency mechanisms built in from the start, not bolted on
- Conduct regulatory compliance assessments before deploying any AI
  system that processes personal data or falls under AI-specific
  regulation
- PW.1.1-PS: Establish consent management requirements for all AI
  systems that process personal data — document the legal basis for
  processing, consent scope, and withdrawal procedures for each data
  subject category
- PW.2.1-PS: Design consent enforcement into AI pipeline architecture
  — consent status must be checked before data enters training,
  fine-tuning, or inference; withdrawal must propagate to all pipeline
  stages
- Maintain a consent registry that maps data subjects to their consent
  status and scope across all AI systems
- PW.1.1-PS: Establish a data ownership registry for all AI datasets —
  document the owner, licensing terms, permitted use cases, and
  restrictions for every dataset entering an AI pipeline
- PS.1.1-PS: Implement access controls that enforce ownership-based
  restrictions — prevent teams from using datasets outside their
  licensed scope; log all access for audit
- Include data ownership and licensing review as a mandatory step in
  the data ingestion approval process
- PW.1.1-PS: Document permitted use cases for every dataset in AI
  pipelines; implement technical controls that enforce purpose limitation
  — prevent datasets from being used in pipelines they were not
  approved for
- PW.7.2-PS: Include data misuse scenarios in pre-release security
  reviews — verify that purpose limitation controls are in place and
  effective for every data source
- Define a data misuse policy that specifies consequences for
  unauthorised data repurposing; enforce through access controls and
  monitoring
- PW.1.1-PS: Establish data localization requirements for every AI dataset
  — document the jurisdictional restrictions, applicable regulations
  (GDPR, China PIPL, India DPDP, etc.), and compliant processing locations
  for each data category
- PS.1.1-PS: Implement technical controls preventing cross-border data
  transfer outside authorised jurisdictions — geofencing, region-locked
  storage, and transfer controls on AI pipeline data
- Map all AI data flows against localization requirements — identify
  where data is stored, processed, and transferred for every pipeline

**Hardening**

- PW.1.1-PS: Implement automated regulatory compliance monitoring —
  continuous assessment of AI systems against applicable regulations
  with alerting on compliance gaps
- PW.2.1-PS: Deploy compliance-as-code — encode regulatory requirements
  in machine-executable policies enforced at pipeline execution time;
  block non-compliant data processing automatically
- RV.3.1-PS: Include compliance gap analysis in all AI incident
  post-mortems — determine whether regulatory violations occurred and
  initiate mandatory notification procedures
- PW.1.1-PS: Implement automated consent verification at pipeline
  ingestion points — reject data from subjects who have not consented
  or have withdrawn consent
- PW.2.1-PS: Design consent withdrawal propagation — when consent is
  withdrawn, automatically identify and flag all affected datasets,
  embeddings, and models for remediation
- Conduct periodic consent compliance audits — verify that all
  personal data in AI pipelines has valid, current consent
- PW.1.1-PS: Implement automated licence compliance checking — validate
  that dataset usage in training, fine-tuning, and evaluation complies
  with licence terms before pipeline execution
- PS.1.1-PS: Deploy technical controls that prevent unauthorised
  redistribution or monetisation of datasets — DRM, access expiry,
  and usage metering for licensed content
- Maintain records of all datasets used to train each model version
  to enable licence compliance auditing
- RV.1.1-PS: Deploy monitoring for data purpose-scope violations —
  detect when datasets are accessed by pipelines or users outside their
  approved scope; alert and escalate
- PW.1.1-PS: Implement technical purpose binding on datasets — metadata
  tags that are validated by pipeline orchestration tools before data
  access is permitted
- PW.7.2-PS: Conduct periodic reviews of actual data usage against
  approved purpose — identify and remediate scope creep
- PS.3.1-PS: Maintain jurisdiction metadata on all data and model
  artefacts; verify localization compliance at every pipeline stage
  transition before execution
- PS.1.1-PS: Deploy network-level controls preventing data egress to
  non-compliant regions — enforce at infrastructure layer, not relying
  solely on application controls
- PW.1.1-PS: Implement automated localization compliance checking —
  validate that pipeline configurations route data to compliant
  processing locations before execution

**Advanced**

- PW.2.1-PS: Build regulatory change monitoring — track evolving
  regulations across all relevant jurisdictions; automatically assess
  impact on existing AI systems and flag required updates
- PW.1.1-PS: Implement comprehensive compliance documentation
  generation — automated production of Data Protection Impact
  Assessments, model cards, and regulatory filings from pipeline
  metadata
- RV.3.1-PS: Establish a regulatory response team with defined
  procedures for managing regulatory inquiries, enforcement actions,
  and mandatory breach notifications related to AI systems
- PW.2.1-PS: Implement granular consent management supporting
  per-purpose consent — data subjects can consent to inference but
  not training, or to specific model types
- PW.1.1-PS: Deploy consent-aware machine unlearning — when consent
  is withdrawn, automatically initiate data removal and model
  retraining workflows
- Build real-time consent dashboards enabling data subjects to view
  and manage their consent across all AI systems
- PW.1.1-PS: Implement data contribution tracking for AI outputs —
  attribute model capabilities to contributing datasets to support
  fair revenue sharing and licence compliance
- PS.1.1-PS: Deploy blockchain or cryptographic audit trails for
  high-value data licensing transactions — tamper-evident records of
  data usage and monetisation
- Conduct periodic data rights audits — verify all datasets in
  production pipelines have current, valid licensing and ownership
  documentation
- RV.1.1-PS: Build automated purpose compliance monitoring that
  continuously validates data usage against declared purposes across
  all AI pipelines
- PW.1.1-PS: Implement cryptographic purpose binding — data can only
  be decrypted by authorised pipelines using purpose-specific keys
- Conduct adversarial data manipulation testing — verify that input
  data manipulation cannot skew model outputs in ways that benefit
  the manipulator
- PW.1.1-PS: Build localization-aware AI pipeline orchestration —
  automatically route data processing to compliant regions based on
  jurisdiction metadata attached to each dataset
- PS.1.1-PS: Deploy confidential computing for scenarios where data
  must be processed in non-ideal jurisdictions — provide technical
  guarantees that host infrastructure cannot access data in use
- Implement data residency dashboards with real-time visibility into
  where all AI data is stored, processed, and transferred — enable
  continuous localization compliance monitoring

#### Tools

| Tool | Type | Link |
|---|---|---|
| OneTrust | Commercial | <https://www.onetrust.com> |
| TrustArc | Commercial | <https://trustarc.com> |
| Open Policy Agent | Open-source | <https://www.openpolicyagent.org> |
| Transcend | Commercial | <https://transcend.io> |
| CookieYes | Open-source | <https://www.cookieyes.com> |
| Osano | Commercial | <https://www.osano.com> |
| Collibra | Commercial | <https://www.collibra.com> |
| Alation | Commercial | <https://www.alation.com> |
| Apache Atlas | Open-source | <https://atlas.apache.org> |
| CycloneDX | Open-source | <https://cyclonedx.org> |
| Immuta | Commercial | <https://www.immuta.com> |
| Privacera | Commercial | <https://privacera.com> |
| Apache Ranger | Open-source | <https://ranger.apache.org> |
| Azure Policy | Commercial | <https://azure.microsoft.com/en-us/products/azure-policy> |
| AWS Config | Commercial | <https://aws.amazon.com/config/> |

#### Cross-references

- LLM Top 10: LLM03 Excessive Agency, LLM08 Hidden Context Exposure,
  LLM05 Data and Model Poisoning, LLM04 Supply Chain
- Agentic Top 10: ASI09 Human-Agent Trust Exploitation, ASI04 Agentic
  Supply Chain Vulnerabilities, ASI01 Agent Goal Hijack, ASI02 Tool
  Misuse
- Other frameworks: GDPR – CCPA – EU AI Act – NIST AI RMF Govern 1.1 –
  ISO 42001 4.1 – GDPR Art. 6–7 – CCPA Sec. 1798.120 – NIST Privacy
  Framework CT.PO-P – EU AI Act Art. 10 – Copyright Directive Art. 4 –
  WIPO AI & IP Policy – GDPR Art. 5(1)(b) – ISO 27701 A.7.2.2 – GDPR Ch.
  V – China PIPL Art. 38 – India DPDP Sec. 16 – NIST Privacy Framework

---

### DSGAI09 — Multimodal Capture & Cross-Channel Data Leakage

Sensitive data leaks through images, audio, video, screenshots and
document metadata, channels that text-only filtering does not inspect.

No SP 800-218A mapping yet. Practices for this entry will be added with the practice-ID fix.

---

### DSGAI10 — Synthetic Data, Anonymization & Transformation Pitfalls

**Severity:** Medium

Synthetic, anonymised or transformed datasets carry false privacy
guarantees: individuals or confidential records can still be re-
identified, and generated data can carry over errors from the source.

#### SP 800-218A mapping

| Practice | ID | Group | Description |
|---|---|---|---|
| Review for security vulnerabilities — synthetic data quality review | PW.7.2-PS | PW | Review synthetic data for bias inheritance, privacy leakage, and statistical fidelity before use in training pipelines; verify privacy guarantees are meaningful |
| Test for security vulnerabilities — synthetic data adversarial testing | PW.8.2-PS | PW | Conduct adversarial testing of synthetic data for membership inference, attribute inference, and reconstruction attacks to validate privacy claims |
| Analyse root causes — synthetic data failure analysis | RV.3.1-PS | RV | When model failures trace to synthetic training data, conduct root cause analysis of the generation process, source data, and privacy mechanism |

#### Mitigations

**Foundational**

- PW.7.2-PS: Establish quality gates for synthetic data — statistical
  fidelity metrics, bias assessments, and privacy guarantee validation
  must pass before synthetic data enters any training pipeline
- Define a synthetic data governance policy specifying acceptable
  generation methods, required privacy guarantees (e.g. differential
  privacy epsilon thresholds), and mandatory quality assessments
- PW.8.2-PS: Conduct membership inference testing on synthetic datasets
  to validate that individual source records cannot be identified

**Hardening**

- PW.8.2-PS: Test synthetic data for attribute inference and
  reconstruction attacks — verify that sensitive attributes of source
  individuals cannot be inferred from the synthetic output
- PW.7.2-PS: Compare statistical distributions of synthetic data against
  source data to detect bias amplification — reject synthetic datasets
  that amplify protected attribute correlations
- Maintain provenance records linking synthetic datasets to their source
  data, generation model, and privacy parameters

**Advanced**

- RV.3.1-PS: Build automated quality monitoring for synthetic data
  pipelines — continuous assessment of fidelity, utility, and privacy
  metrics with alerting on degradation
- Apply formal privacy guarantees (differential privacy with published
  epsilon) to synthetic data generation; audit that generation
  processes maintain stated guarantees
- PW.8.2-PS: Conduct periodic red team exercises targeting synthetic
  data privacy claims — attempt to reconstruct source data from
  synthetic outputs

#### Tools

| Tool | Type | Link |
|---|---|---|
| SDV (Synthetic Data Vault) | Open-source | <https://sdv.dev> |
| Gretel.ai | Commercial | <https://gretel.ai> |
| OpenDP | Open-source | <https://opendp.org> |
| Anonymeter | Open-source | <https://github.com/statice/anonymeter> |

#### Cross-references

- LLM Top 10: LLM07 Misinformation, LLM05 Data and Model Poisoning
- Agentic Top 10: ASI06 Memory & Context Poisoning
- Other frameworks: NIST AI RMF Measure 2.11 – Article 29 WP Opinion on
  Anonymisation – ISO 27559

---

### DSGAI11 — Cross-Context & Multi-User Conversation Bleed

Conversation or session data bleeds across users, tenants or contexts
through shared memory, caches or broken isolation.

No SP 800-218A mapping yet. Practices for this entry will be added with the practice-ID fix.

---

### DSGAI12 — Unsafe Natural-Language Data Gateways (LLM-to-SQL/Graph)

Natural-language interfaces that turn questions into SQL or graph
queries run them with the gateway's privileges rather than the user's,
so a question can reach data the user is not entitled to.

No SP 800-218A mapping yet. Practices for this entry will be added with the practice-ID fix.

---

### DSGAI13 — Vector Store Platform Data Security

Vector stores and RAG indexes return documents beyond a user's
entitlement, lack tenant isolation, or expose embeddings that can be
inverted back to source text.

No SP 800-218A mapping yet. Practices for this entry will be added with the practice-ID fix.

---

### DSGAI14 — Excessive Telemetry & Monitoring Leakage

Prompts, outputs and retrieved data are captured in logs, telemetry and
provider-side retention, exposing sensitive data to people and systems
outside its intended scope.

No SP 800-218A mapping yet. Practices for this entry will be added with the practice-ID fix.

---

### DSGAI15 — Over-Broad Context Windows & Prompt Over-Sharing

**Severity:** Medium

System prompts, retrieved documents and tool outputs place more data in
the model's context than the task needs, and that context is sent to
model providers and logging stacks.

#### SP 800-218A mapping

| Practice | ID | Group | Description |
|---|---|---|---|
| Define security requirements — data minimisation requirements | PW.1.1-PS | PW | Define security requirements enforcing data minimisation — AI systems must collect and process only the data necessary for their documented purpose |
| Design software — minimisation-by-design | PW.2.1-PS | PW | Design AI data pipelines with data minimisation controls built in; implement field-level filtering, aggregation, and anonymisation at ingestion |

#### Mitigations

**Foundational**

- PW.1.1-PS: Establish data minimisation requirements for all AI systems
  — document the minimum data needed for each pipeline stage; prohibit
  collection or retention of data not justified by a documented purpose
- PW.2.1-PS: Design data ingestion pipelines to collect only required
  fields — implement field-level filtering at ingestion; strip
  unnecessary attributes before data enters training or inference
  pipelines
- Conduct data necessity reviews as part of the AI system design
  process — challenge every data field for necessity

**Hardening**

- PW.1.1-PS: Implement automated data minimisation enforcement —
  pipeline validation that rejects datasets containing fields not
  listed in the approved data schema for that pipeline
- PW.2.1-PS: Apply privacy-enhancing technologies at ingestion —
  anonymisation, pseudonymisation, or aggregation of personal data
  before it enters training pipelines
- Conduct periodic data minimisation audits — verify that production
  AI pipelines are not processing data beyond their documented scope

**Advanced**

- PW.2.1-PS: Implement dynamic data minimisation — adapt the data
  collected based on the specific task, providing only the minimum
  context needed for each inference request
- PW.1.1-PS: Build data necessity scoring that quantifies the
  contribution of each data field to model performance — remove
  low-contribution fields that add privacy risk without meaningful
  utility
- Deploy feature importance analysis to guide minimisation decisions;
  remove features that contribute negligible predictive value

#### Tools

| Tool | Type | Link |
|---|---|---|
| Presidio | Open-source | <https://github.com/microsoft/presidio> |
| ARX Data Anonymization | Open-source | <https://arx.deidentifier.org> |
| Amnesia | Open-source | <https://amnesia.openaire.eu> |
| Google Differential Privacy | Open-source | <https://github.com/google/differential-privacy> |

#### Cross-references

- LLM Top 10: LLM09 Vector and Embedding Weaknesses, LLM03 Excessive
  Agency
- Agentic Top 10: ASI06 Memory & Context Poisoning
- Other frameworks: GDPR Art. 5(1)(c) – NIST Privacy Framework CT.DM-P –
  ISO 27701 A.7.4.1

---

### DSGAI16 — Endpoint & Browser Assistant Overreach

Assistants in browsers, desktops and endpoints read screens, files and
accounts far beyond the current task, often outside enterprise
monitoring.

No SP 800-218A mapping yet. Practices for this entry will be added with the practice-ID fix.

---

### DSGAI17 — Data Availability & Resilience Failures in AI Pipelines

Failures in GenAI data pipelines cascade: corrupted or missing data
produces wrong outputs, failed retrieval misleads users, and outages
remove services that depend on them.

No SP 800-218A mapping yet. Practices for this entry will be added with the practice-ID fix.

---

### DSGAI18 — Inference & Data Reconstruction

**Severity:** High

Attackers infer sensitive attributes or reconstruct training data and
embedded text from model outputs or stored vectors through membership
inference, attribute inference, model inversion or embedding inversion.

#### SP 800-218A mapping

| Practice | ID | Group | Description |
|---|---|---|---|
| Define security requirements — privacy preservation requirements | PW.1.1-PS | PW | Define security requirements that mandate privacy impact assessments, privacy-preserving techniques, and limits on inference of sensitive attributes for all AI systems |
| Design software — privacy-preserving AI architecture | PW.2.1-PS | PW | Design AI systems with privacy preservation as a core architectural principle; embed differential privacy, federated learning, or secure computation where appropriate |
| Protect all code from unauthorised access — privacy boundary enforcement | PS.1.1-PS | PS | Implement access controls that prevent cross-context data combination enabling re-identification or sensitive attribute inference |

#### Mitigations

**Foundational**

- PW.1.1-PS: Require privacy impact assessments (PIAs) for all AI systems
  before deployment — assess risks of attribute inference, profiling, and
  memorisation; document mitigations
- PW.2.1-PS: Design AI systems to limit inference of sensitive attributes
  — apply output filtering, response rounding, and attribute suppression
  to prevent privacy-eroding inferences
- PS.1.1-PS: Implement data compartmentalisation — prevent combination
  of data from different contexts that could enable re-identification
  or profiling

**Hardening**

- PW.1.1-PS: Implement ongoing privacy risk monitoring — measure and
  track privacy degradation metrics across model versions and deployment
  contexts
- PW.2.1-PS: Deploy differential privacy in training and inference where
  personal data is processed; publish and track privacy budgets (epsilon)
  per data subject population
- PS.1.1-PS: Apply technical controls preventing cross-context data
  linkage — separate storage, separate access credentials, and
  purpose-bound encryption keys

**Advanced**

- PW.2.1-PS: Implement federated learning or secure multi-party
  computation for scenarios where centralised data processing poses
  unacceptable privacy risk
- PW.1.1-PS: Conduct privacy red team exercises — test whether AI
  systems can be used to infer protected attributes, reconstruct
  individual records, or build behavioural profiles
- Deploy formal privacy guarantees with published, auditable privacy
  parameters for all AI systems processing personal data

#### Tools

| Tool | Type | Link |
|---|---|---|
| OpenDP | Open-source | <https://opendp.org> |
| PySyft | Open-source | <https://github.com/OpenMined/PySyft> |
| TensorFlow Privacy | Open-source | <https://github.com/tensorflow/privacy> |
| Flower (Federated Learning) | Open-source | <https://flower.ai> |

#### Cross-references

- LLM Top 10: LLM09 Vector and Embedding Weaknesses, LLM01 Prompt
  Injection
- Agentic Top 10: ASI09 Human-Agent Trust Exploitation
- Other frameworks: GDPR Art. 25 – NIST Privacy Framework – EU AI Act
  Art. 10 – ISO 27701

---

### DSGAI19 — Human-in-the-Loop & Labeler Overexposure

Annotators and reviewers who label data or review outputs see raw
sensitive data beyond their task, and the data persists in labelling
platforms.

No SP 800-218A mapping yet. Practices for this entry will be added with the practice-ID fix.

---

### DSGAI20 — Model Exfiltration & IP Replication

**Severity:** High

Adversaries steal model weights or use legitimate API access to
replicate a model, together with the proprietary data and intellectual
property it encodes.

#### SP 800-218A mapping

| Practice | ID | Group | Description |
|---|---|---|---|
| Protect all code from unauthorised access — IP protection | PS.1.1-PS | PS | Protect model weights, architecture specifications, training data, and proprietary algorithms from unauthorised access; implement defence against model extraction attacks |
| Archive and protect software releases — IP asset management | PS.3.1-PS | PS | Maintain access-controlled, versioned registries for all IP-sensitive AI artefacts; enforce need-to-know access and log all access events |

#### Mitigations

**Foundational**

- PS.1.1-PS: Classify model weights, architecture specifications, and
  proprietary training data as trade secrets or restricted IP; apply
  access controls commensurate with classification — need-to-know basis,
  MFA, and full audit logging
- PS.3.1-PS: Maintain all IP-sensitive AI artefacts in access-controlled
  registries with versioning and audit trails; restrict export and
  download capabilities
- Define an AI IP protection policy covering model weights, training
  data, and proprietary algorithms; include in employee and contractor
  agreements

**Hardening**

- PS.1.1-PS: Deploy rate limiting and query monitoring on model
  inference APIs to detect and throttle model extraction attacks —
  alert on query patterns consistent with model stealing
- PS.3.1-PS: Implement watermarking of model weights to enable
  detection of stolen models in third-party deployments
- Encrypt model weights at rest and in transit; implement secure
  enclaves for model serving where classification warrants it

**Advanced**

- PS.1.1-PS: Conduct model extraction red team exercises — test
  whether your deployed models can be functionally replicated through
  API access and quantify extraction resistance
- Deploy fingerprinting techniques that enable identification of
  model copies even after fine-tuning or distillation by adversaries
- PS.3.1-PS: Implement data room controls for highly sensitive model
  artefacts — time-limited, audited access sessions with no export
  capability

#### Tools

| Tool | Type | Link |
|---|---|---|
| ModelScan | Open-source | <https://github.com/protectai/modelscan> |
| Sigstore | Open-source | <https://www.sigstore.dev> |
| AWS Nitro Enclaves | Commercial | <https://aws.amazon.com/ec2/nitro/nitro-enclaves/> |
| Azure Confidential Computing | Commercial | <https://azure.microsoft.com/en-us/solutions/confidential-compute/> |

#### Cross-references

- LLM Top 10: LLM05 Data and Model Poisoning, LLM04 Supply Chain
- Agentic Top 10: ASI04 Agentic Supply Chain Vulnerabilities
- Other frameworks: MITRE ATLAS AML.T0024 – TRIPS Agreement Art. 39 – EU
  Trade Secrets Directive

---

### DSGAI21 — Disinformation & Integrity Attacks via Data Poisoning

Attackers plant false or manipulated content in data sources that GenAI
systems train on or retrieve from, so the system produces disinformation
or wrong answers at scale.

No SP 800-218A mapping yet. Practices for this entry will be added with the practice-ID fix.

---

## Implementation priority

| Phase | PW – Produce | PS – Protect | RV – Respond |
|---|---|---|---|
| 1 – Now | PW.1.1-PS governance and compliance requirements for DSGAI07/08; PW.2.1-PS data visibility for DSGAI07 | PS.1.1-PS access controls and logging for DSGAI01; data exfiltration prevention | RV.1.1-PS monitoring for DSGAI03 shadow AI and DSGAI08 data misuse |
| 2 – This sprint | PW.4.1-PS third-party data vetting for DSGAI04/05; PW.5.1-PS secure data handling for DSGAI01 | PS.2.1-PS integrity verification for DSGAI04/05; PS.3.1-PS versioned artefact management for DSGAI04/20 | RV.2.1-PS deletion request procedures for DSGAI07; triage SLAs for third-party incidents |
| 3 – This quarter | PW.2.1-PS consent and minimisation design for DSGAI08/15 | PS.1.1-PS localization controls for DSGAI08; PS.3.1-PS lineage tracking for DSGAI07 | RV.3.1-PS root cause playbooks for DSGAI04/08; compliance failure analysis |
| 4 – Ongoing | PW.8.2-PS adversarial testing for DSGAI10; privacy red team programme; regulatory change monitoring | Supply chain integrity monitoring; data provenance verification; cross-border compliance monitoring | Production compliance monitoring; governance effectiveness reviews; incident response exercises |

---

## References

- [NIST SP 800-218A (Initial Public Draft, March 2024)](https://doi.org/10.6028/NIST.SP.800-218A)
- [NIST SSDF (SP 800-218)](https://csrc.nist.gov/publications/detail/sp/800-218/final)
- [OWASP GenAI Data Security Risks 2026](https://genai.owasp.org/resource/owasp-genai-data-security-risks-mitigations-2026/)
- [NIST AI RMF 1.0](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf)
- [MITRE ATLAS](https://atlas.mitre.org)
- [EU AI Act](https://eur-lex.europa.eu/eli/reg/2024/1689)
- [NIST Privacy Framework](https://www.nist.gov/privacy-framework)

---

## Changelog

| Date | Version | Change | Author |
|---|---|---|---|
| 2026-03-28 | 2026-Q1 | Initial mapping – DSGAI01–DSGAI21 full entries | OWASP GenAI Data Security Initiative |
| 2026-12-21 | 2026-Q4 | Aligned headings with the DSGAI 2026 v1.0 taxonomy ([#444](https://github.com/GenAI-Security-Project/crosswalk/issues/444)): moved existing sections to the entries they address, rewrote each entry's introduction to the 2026 definition, merged repeated practices, mitigations, tools and cross-references within an entry, and removed the section with no 2026 counterpart (Bias in Data). Entries with no existing content (DSGAI02, DSGAI06, DSGAI09, DSGAI11, DSGAI12, DSGAI13, DSGAI14, DSGAI16, DSGAI17, DSGAI19, DSGAI21) have no mapping yet. Practice IDs are unchanged and are not yet aligned with SP 800-218A. | OWASP GenAI Data Security Initiative |

---

*Part of the
[OWASP GenAI Crosswalk](https://github.com/GenAI-Security-Project/crosswalk)
–
maintained by the [OWASP GenAI Data Security Initiative](https://genai.owasp.org)*
