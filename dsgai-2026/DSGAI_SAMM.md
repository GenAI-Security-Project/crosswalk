<!--
  OWASP GenAI Crosswalk
  Source list : OWASP GenAI Data Security Risks 2026 (DSGAI01-DSGAI21)
  Framework   : OWASP SAMM v2.0 — Software Assurance Maturity Model
  Version     : 2026-Q4
  Maintained by: OWASP GenAI Data Security Initiative — https://genai.owasp.org
  License     : CC BY-SA 4.0
-->

# DSGAI 2026 × OWASP SAMM v2.0

Mapping the
[OWASP GenAI Data Security Risks 2026](https://genai.owasp.org/resource/owasp-genai-data-security-risks-mitigations-2026/)
(DSGAI01–DSGAI21) to the [OWASP Software Assurance Maturity Model (SAMM) v2.0](https://owaspsamm.org/) —
the framework for measuring and improving software security programme
maturity across the software development lifecycle.

---

## Why SAMM for GenAI data security

The DSGAI taxonomy documents 21 data-oriented risks that emerge when
organisations build, deploy, and operate GenAI systems. SAMM is the
right lens for these risks because it answers a question that pure
control frameworks cannot: **how mature does our security programme
need to be before we can safely operate these data flows?**

Three SAMM properties are especially valuable for DSGAI:

**Data governance is a SAMM Design problem.** DSGAI's risks — from
poisoning of training data and RAG corpora (DSGAI04) to over-scoped
access to data and model weights (DSGAI02) — originate in design
decisions made before a single line of production code is written.
SAMM Design practices (D-TA, D-SR, D-SA) provide the structured
approach to catching these risks early.

**Implementation practices determine data pipeline security.** DSGAI
data risks live in pipelines: ingestion, preprocessing, embedding,
training, retrieval. SAMM's Implementation function (I-SB, I-SD)
provides the maturity model for securing these pipelines.

**Operations maturity determines detection and response.** DSGAI
risks often manifest as subtle degradation — poisoned embeddings,
drifting model behaviour — rather than hard failures. SAMM Operations
practices (O-IM, O-OM, O-EM) provide the monitoring and incident
response maturity to detect and respond.

---

## SAMM v2.0 structure

| Business Function | Security Practices |
|---|---|
| Governance (G) | Strategy & Metrics (G-SM) · Policy & Compliance (G-PC) · Education & Guidance (G-EG) |
| Design (D) | Threat Assessment (D-TA) · Security Requirements (D-SR) · Security Architecture (D-SA) |
| Implementation (I) | Secure Build (I-SB) · Secure Deployment (I-SD) · Defect Management (I-DM) |
| Verification (V) | Architecture Assessment (V-AA) · Requirements-Driven Testing (V-RT) · Security Testing (V-ST) |
| Operations (O) | Incident Management (O-IM) · Environment Management (O-EM) · Operational Management (O-OM) |

**Maturity levels:**

- Level 1 — Initial/Ad-hoc: Basic security practices, reactive
- Level 2 — Managed: Defined processes, consistent execution
- Level 3 — Optimised: Proactive, metrics-driven, continuously improving

---

## Quick-reference summary

| ID | Name | Severity | Primary SAMM Practices | Maturity Target | Tier |
|---|---|---|---|---|---|
| DSGAI01 | Sensitive Data Leakage | Critical | D-SR, I-SB, V-ST, O-OM | L2 min / L3 high-risk | Foundational–Hardening |
| DSGAI02 | Agent Identity & Credential Exposure | Critical | D-SA, G-SM, V-AA, O-OM | L2 min | Foundational–Hardening |
| DSGAI03 | Shadow AI & Unsanctioned Data Flows | High | G-PC, G-EG, D-SA, O-OM | L2 min | Foundational–Hardening |
| DSGAI04 | Data, Model & Artifact Poisoning | Critical | D-TA, I-SB, V-ST, O-IM | L2 min / L3 high-risk | Hardening–Advanced |
| DSGAI05 | Data Integrity & Validation Failures | High | D-SA, I-SB, I-SD, V-AA | L2 min | Foundational–Hardening |
| DSGAI06 | Tool, Plugin & Agent Data Exchange Risks | High | D-SR, I-SB, V-ST, G-PC | L2 min | Foundational–Hardening |
| DSGAI07 | Data Governance, Lifecycle & Classification for AI Systems | High | G-PC, D-SR, O-OM, V-RT | L2 min | Foundational–Hardening |
| DSGAI08 | Non-Compliance & Regulatory Violations | High | G-PC, G-SM, D-SR, O-OM | L2 min | Foundational–Hardening |
| DSGAI09 | Multimodal Capture & Cross-Channel Data Leakage | High | D-SR, I-SB, V-ST | L2 min | Foundational–Hardening |
| DSGAI10 | Synthetic Data, Anonymization & Transformation Pitfalls | Medium | D-SR, V-RT, G-PC | L2 min | Hardening–Advanced |
| DSGAI11 | Cross-Context & Multi-User Conversation Bleed | High | D-SA, I-SB, O-EM, V-ST | L2 min | Hardening–Advanced |
| DSGAI12 | Unsafe Natural-Language Data Gateways (LLM-to-SQL/Graph) | Critical | D-TA, D-SA, V-ST | L2 min / L3 high-risk | Hardening–Advanced |
| DSGAI13 | Vector Store Platform Data Security | High | D-TA, I-SB, V-ST, O-OM | L2 min | Hardening–Advanced |
| DSGAI14 | Excessive Telemetry & Monitoring Leakage | High | D-SR, I-SB, O-EM, G-PC | L2 min | Foundational–Hardening |
| DSGAI15 | Over-Broad Context Windows & Prompt Over-Sharing | High | D-SR, D-SA, V-RT | L2 min | Foundational–Hardening |
| DSGAI16 | Endpoint & Browser Assistant Overreach | High | G-PC, D-SA, I-SD | L2 min | Foundational–Hardening |
| DSGAI17 | Data Availability & Resilience Failures in AI Pipelines | High | D-SA, O-IM, O-EM, V-AA | L2 min | Hardening–Advanced |
| DSGAI18 | Inference & Data Reconstruction | High | D-TA, D-SR, V-ST | L2 min | Hardening–Advanced |
| DSGAI19 | Human-in-the-Loop & Labeler Overexposure | Medium | D-SR, G-PC, O-OM | L2 min | Foundational–Hardening |
| DSGAI20 | Model Exfiltration & IP Replication | High | D-TA, V-ST, O-OM, D-SR | L2 min | Hardening–Advanced |
| DSGAI21 | Disinformation & Integrity Attacks via Data Poisoning | High | D-TA, I-SB, V-ST, O-IM | L2 min | Hardening–Advanced |

---

## Target audience

| Role | Files to prioritise |
|---|---|
| Security programme lead | Full file — maturity scorecard for DSGAI programme roadmap |
| Data engineer / ML engineer | Design and Implementation sections per relevant entry |
| AppSec / security engineer | Verification sections; V-ST test cases for data pipelines |
| Compliance / GRC | Governance columns, regulatory alignment notes |
| AI red team | V-ST columns — adversarial data pipeline testing |

---

## Detailed mappings

---

### DSGAI01 — Sensitive Data Leakage

Sensitive data (PII, PHI, credentials, intellectual property) leaks from
model weights, fine-tuned adapters or retrieval, including through error
messages, telemetry and indirect prompt-injection exfiltration paths. In
SAMM terms this spans training-set hygiene, output inspection and the
design of every channel through which untrusted content reaches the
model.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Design / Security Requirements (D-SR) | A — Software Requirements | Output data classification requirements; Training data classification requirements | L2 required | Define what categories of data may appear in model outputs; Require data classification check before any dataset enters training pipeline |
| Implementation / Secure Build (I-SB) | A — Build Process | Output content inspection; PII detection in data pipeline; Input sanitisation in data pipelines | L2 required | Apply DLP scanning to all model outputs before delivery; Automated PII scanning of all training datasets before use; Enforce sanitisation at every point where external data enters inference pipeline |
| Verification / Security Testing (V-ST) | A — Scalable Baseline; B — Deep Understanding | Disclosure test cases; Data injection test suite | L2 required | Automated testing for memorisation and over-retrieval of sensitive content; Adversarial injection tests across all data input channels |
| Operations / Operational Management (O-OM) | A — Data Protection | Output monitoring; Memorisation probing | L2 required | Continuous monitoring of production outputs for sensitive content patterns; Periodic probing of deployed models for sensitive data memorisation |
| Governance / Policy & Compliance (G-PC) | A — Policy and Standards | Data disclosure policy; Data minimisation policy | L2 required | Documented policy on what data may be surfaced in model responses; Policy mandating PII/sensitive data removal before training |
| Verification / Requirements-Driven Testing (V-RT) | A — Control Verification | Training data PII scanning tests | L2 required | Automated tests verifying PII detection coverage |
| Design / Threat Assessment (D-TA) | B — Threat Modeling | Data injection surface model | L2 required | Model all channels where untrusted content reaches the model |
| Operations / Incident Management (O-IM) | A — Incident Detection | Injection anomaly alerting | L2 required | Alert on unexpected model behaviour correlated with external data retrieval |
| Governance / Education & Guidance (G-EG) | A — Training and Awareness | Developer training on data injection | L1 minimum | Data engineers understand injection risk surface |

**Maturity target:** L2 minimum; output DLP is a pre-production gate;
GDPR and CCPA create legal obligations that make G-PC L2 non-negotiable;
L3 for systems where injection could cause physical harm or regulatory
breach.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Add DLP scanning to output pipeline
- Define blocklist of sensitive content patterns (PII formats, internal identifiers)
- Audit existing outputs for historical disclosure incidents
- Run PII detection scan on all existing training datasets
- Remove or anonymise detected sensitive records
- Establish training data ingestion gate: datasets must pass PII scan before use
- Audit all external data ingestion points
- Apply content filtering before any external data enters context window
- Log all retrieved content for forensic review

**Tier 2 — Short-term:**

- Implement per-user output filtering based on entitlement
- V-ST: test suite probing for memorised sensitive content
- Add output redaction for any PII detected at runtime
- Integrate automated PII scanning into ML CI/CD pipeline
- Implement differential privacy for high-sensitivity training scenarios
- Add memorisation evaluation to model testing suite
- Build injection test cases into CI/CD pipeline
- Implement trust-level tagging: user input, retrieved content, system prompt — never elevate
- Red team exercise: attempt injection via each data channel

**Tier 3 — Strategic:**

- O-OM L3: real-time output anomaly detection with automated redaction
- G-PC L3: formal data disclosure impact assessment for all new data sources
- Annual model audit for sensitive content memorisation and data exposure
- G-PC L3: data governance committee reviews training dataset composition
- Privacy-preserving training techniques (federated learning, synthetic data) for regulated data
- D-TA L3: threat model updated after every new data source integration
- Continuous monitoring for injection-correlated anomalies in production

#### Cross-references

- LLM Top 10: LLM02 (Sensitive Information Disclosure), LLM01 (Prompt Injection)
- See also: [DSGAI_SOC2.md](DSGAI_SOC2.md),
  [DSGAI_PCIDSS.md](DSGAI_PCIDSS.md),
  [DSGAI_EUAIAct.md](DSGAI_EUAIAct.md),
  [DSGAI_AITG.md](../shared/TOOLS.md),
  [DSGAI_MITREATLAS.md](DSGAI_MITREATLAS.md)

---

### DSGAI02 — Agent Identity & Credential Exposure

Credential and identity failures expose the data plane: over-scoped
tokens, leaked keys, agents acting with their own identity instead of
the delegating user's, and access to high-value assets such as model
weights that exceeds what each component needs. SAMM addresses this
through least-privilege architecture, secret management and access
governance.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Design / Security Architecture (D-SA) | A — Architecture Design | Data least-privilege architecture; Model asset protection architecture | L2 required | Define minimum data scope for each system component; Treat model weights as crown-jewel assets with appropriate access controls |
| Governance / Strategy & Metrics (G-SM) | A — Create and Promote | Data access governance programme; IP protection programme | L2 required | Formalise data access review as part of security programme; Document model IP protection controls in security programme roadmap |
| Verification / Architecture Assessment (V-AA) | A — Architecture Validation | Data access audit; Model storage security review | L2 required | Periodic review of declared vs actual data access per component; Periodic review of model storage access controls |
| Operations / Operational Management (O-OM) | A — Data Protection | Access drift detection; Model asset access monitoring | L2 required | Alert when component requests data outside declared scope; Alert on unexpected access to model weight storage |
| Governance / Policy & Compliance (G-PC) | A — Policy and Standards | Data access policy; Model asset classification policy | L2 required | Documented policy requiring data access justification; Classify model weights; require formal access control and custodian assignment |
| Implementation / Secure Deployment (I-SD) | B — Secret Management | Agent and service credential management | L2 required | Short-lived, task-scoped credentials for agents and services; no secrets in prompts, tool payloads or config |

**Maturity target:** L2 minimum; L2 minimum for any organisation with proprietary fine-tuned models.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Enumerate all data sources accessible to each GenAI component
- Remove access to any data source not exercised in past 30 days
- Apply least-privilege to RAG retrieval: query-scoped access only
- Apply access controls and encryption to all model weight storage
- Audit who has current access to model weights; remove unnecessary access
- Enable access logging on all model storage systems

**Tier 2 — Short-term:**

- Implement data access declaration in deployment manifests
- V-AA: architecture review includes data access scope sign-off
- Automate drift detection: alert when runtime access exceeds manifest
- Classify model weights as high-sensitivity assets in asset inventory
- V-AA: architecture review of model storage access controls
- Red team exercise: attempt model weight exfiltration via infrastructure

**Tier 3 — Strategic:**

- G-SM L3: data access review board with quarterly reporting
- D-SA L3: zero-trust data access architecture for all GenAI components
- Annual penetration test targeting data access boundary violations
- Hardware security modules (HSM) for model weight protection in high-value deployments
- O-OM L3: automated anomaly detection on model weight access patterns
- Legal protections: trade secret designations and contractual controls with cloud providers

#### Cross-references

- LLM Top 10: LLM03 (Excessive Agency), LLM04 (Supply Chain)
- See also: [DSGAI_ISO27001.md](DSGAI_ISO27001.md), [DSGAI_CISControls.md](DSGAI_CISControls.md), [DSGAI_MITREATLAS.md](DSGAI_MITREATLAS.md)

---

### DSGAI03 — Shadow AI & Unsanctioned Data Flows

Unsanctioned AI adoption creates data flows outside enterprise
visibility: employees and business units send sensitive data to AI
services that no one approved or monitors. SAMM's governance practices
set the policy and awareness baseline; architecture and operations
practices make sanctioned paths easier than unsanctioned ones and detect
the rest.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Governance / Policy & Compliance (G-PC) | A — Policy and Standards | Approved AI services policy | L2 required | Define which AI services may receive which data classifications |
| Governance / Education & Guidance (G-EG) | A — Training and Awareness | AI data handling awareness | L1 required | Staff know which AI tools are approved and what data they may share |
| Design / Security Architecture (D-SA) | B — Technology Management | Sanctioned AI service catalogue | L2 required | Provide approved AI services so unsanctioned ones are not needed |
| Operations / Operational Management (O-OM) | A — Data Protection | Unsanctioned AI traffic detection | L2 required | Monitor egress for data sent to unapproved AI services |

**Maturity target:** L2 minimum; G-PC and G-EG at L2 before broad GenAI rollout.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Publish the list of approved AI services and permitted data classifications
- Block or alert on uploads to unapproved AI endpoints

**Tier 2 — Short-term:**

- Offer a sanctioned AI service for each common use case
- Add AI usage to security awareness training

**Tier 3 — Strategic:**

- G-SM L3: track shadow AI incidents as a programme metric

#### Cross-references

- LLM Top 10: LLM02 (Sensitive Information Disclosure)

---

### DSGAI04 — Data, Model & Artifact Poisoning

Training data, retrieval corpora, model and adapter artifacts, and
derived assets such as embeddings are poisoned or tampered with, through
supply-chain compromise, malicious writes or contaminated public
sources. SAMM's threat modeling, build integrity and supply-chain
verification practices apply directly.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Design / Threat Assessment (D-TA) | B — Threat Modeling | Training data supply chain threat model; Corpus integrity threat model; Model supply chain threat model | L2 required | Enumerate all sources, custodians, and transformation stages of training data; Enumerate all write paths to the corpus and attack scenarios for each; Model compromise scenarios for base models, adapters, and frameworks |
| Implementation / Secure Build (I-SB) | A — Build Process; B — Software Dependencies | Training data integrity pipeline; Corpus write integrity controls; Model SBOM; Data source SBOM | L2 required | Hash verification, provenance tracking, and anomaly detection in training data; Authenticate and verify all corpus writes; hash embeddings at ingest; SBOM covering base models, adapters, and ML framework dependencies; Inventory of all external data sources with security contact and last-verified date |
| Verification / Security Testing (V-ST) | B — Deep Understanding | Backdoor and poisoning detection; Corpus poisoning simulation | L2 required | Statistical analysis and adversarial probing for poisoned behaviours; Attempt to inject manipulated documents; verify detection |
| Operations / Incident Management (O-IM) | A — Incident Detection | Model behaviour drift alerting; Corpus integrity monitoring | L2 required | Alert on model output drift that may indicate active poisoning; Alert on unexpected corpus changes or embedding distribution shifts |
| Governance / Policy & Compliance (G-PC) | A — Policy and Standards | Training data governance policy; Corpus change management policy; Model provenance policy; Third-party data source policy | L2 required | Formal policy for data source approval, verification, and chain of custody; All corpus changes go through a review and approval process; Only approved model sources; provenance verification required; Approved vendor list for all external data sources |
| Verification / Architecture Assessment (V-AA) | A — Architecture Validation | Model supply chain architecture review; Data dependency architecture review | L2 required | Architecture review validates model sourcing against policy; Architecture review validates all external data dependencies against policy |
| Operations / Operational Management (O-OM) | B — Review | Model security advisory monitoring; Data source monitoring | L1 minimum | Track CVEs and security advisories for all model components; Track security advisories and availability for all integrated data sources |

**Maturity target:** L2 minimum; L3 for foundation models or systems
where poisoning has safety implications; L3 for corpora used in
safety-critical or regulated decision support; no production deployment
of unverified base models.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Inventory all training data sources; flag unverified or public sources
- Implement hash verification for all training datasets
- Restrict training data write access to authorised personnel only
- Apply write authentication to embedding store: only authorised pipeline may write
- Add document hash verification at corpus ingest
- Log all corpus write operations with submitter identity
- Verify provenance of all models currently in production
- Flag any models from unverified sources for review
- Pin all model versions; reject floating references in production
- Inventory all third-party data sources in use
- Flag sources without security contact or recent review
- Pin data source versions where possible; reject unversioned public data in production

**Tier 2 — Short-term:**

- Implement data provenance tracking from source to training job
- Add statistical anomaly detection on training data distributions
- V-ST: adversarial probing of fine-tuned models for backdoor triggers
- Implement corpus integrity checks: detect unexpected document changes
- V-ST: document injection test battery
- G-PC: corpus change approval process with security review for sensitive corpora
- Implement model hash verification at deployment
- G-PC: model review board for all new base model or adapter integrations
- Implement data source review process: all new sources require security assessment
- Add integrity verification for all third-party data at ingestion
- Monitor for security advisories on all data source providers

**Tier 3 — Strategic:**

- G-PC L3: formal training data supply chain audit programme
- I-SB L3: automated poisoning detection in ML CI/CD pipeline
- Periodic model re-evaluation against clean held-out dataset
- O-IM L3: automated detection of embedding distribution drift (possible poisoning signal)
- Periodic corpus audit: re-verify document authenticity against source
- D-TA L3: threat model updated after every new corpus data source
- I-SB L3: automated model supply chain scanning in CI/CD
- Periodic re-evaluation of production models against clean evaluation set
- Formal model provenance attestation for regulated deployments
- G-PC L3: formal vendor security assessment programme for data dependencies
- I-SB L3: automated data dependency scanning in CI/CD
- Periodic supply chain red team exercise targeting data source compromise

#### Cross-references

- LLM Top 10: LLM05 (Data and Model Poisoning), LLM09 (Vector and Embedding Weaknesses), LLM04 (Supply Chain Vulnerabilities)
- See also: [DSGAI_MITREATLAS.md](DSGAI_MITREATLAS.md),
  [DSGAI_ISO27001.md](DSGAI_ISO27001.md),
  [DSGAI_NISTCSF2.md](DSGAI_NISTCSF2.md),
  [DSGAI_CWE_CVE.md](DSGAI_CWE_CVE.md)

---

### DSGAI05 — Data Integrity & Validation Failures

Data passes through ingestion, transformation or retrieval without
integrity checks, so tampered or malformed inputs silently corrupt
downstream behaviour. SAMM covers this through pipeline security
architecture, hardened builds and deployment, and architecture review.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Design / Security Architecture (D-SA) | A — Architecture Design | Data pipeline security architecture | L2 required | Design authentication and integrity controls for every pipeline stage |
| Implementation / Secure Build (I-SB) | A — Build Process | Pipeline hardening | L2 required | mTLS, input validation, and access controls enforced across pipeline |
| Implementation / Secure Deployment (I-SD) | A — Deployment Process | Secure pipeline deployment | L2 required | Infrastructure-as-code with security controls applied at provisioning |
| Verification / Architecture Assessment (V-AA) | A — Architecture Validation | Pipeline architecture review | L2 required | Review every pipeline component for authentication and integrity gaps |
| Operations / Environment Management (O-EM) | B — Patching and Updating | Pipeline component patching | L1 minimum | Regular security updates for all pipeline components |

**Maturity target:** L2 minimum; pipeline security architecture review is a pre-production gate.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Audit authentication on all pipeline stage-to-stage connections
- Enable TLS for all pipeline communications
- Add integrity verification at pipeline output (hash of transformed data)

**Tier 2 — Short-term:**

- Implement per-stage audit logging: who accessed what data, when
- Add anomaly detection on data volumes and transformation outputs
- Architecture review: identify and eliminate unauthenticated pipeline endpoints

**Tier 3 — Strategic:**

- I-SB L3: automated security scanning of infrastructure-as-code templates
- O-EM L3: continuous pipeline health monitoring with automated remediation
- Chaos engineering: simulate pipeline component failure and verify containment

#### Cross-references

- LLM Top 10: LLM04 (Supply Chain), LLM09 (Vector and Embedding Weaknesses)
- See also: [DSGAI_ISO27001.md](DSGAI_ISO27001.md), [DSGAI_NISTCSF2.md](DSGAI_NISTCSF2.md)

---

### DSGAI06 — Tool, Plugin & Agent Data Exchange Risks

Tools, plugins and agents exchange context through over-broad
permissions and unfiltered inputs and outputs, leaking data to parties
that should not receive it. SAMM requirements, build-time filtering and
testing practices scope each integration to the data it needs.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Design / Security Requirements (D-SR) | A — Software Requirements | Tool integration data security requirements | L2 required | Minimum data returned per tool; response scope limitations |
| Implementation / Secure Build (I-SB) | A — Build Process | Tool response filtering | L2 required | Filter tool responses to minimum data required before passing to model |
| Verification / Security Testing (V-ST) | A — Scalable Baseline | Tool data leakage tests | L2 required | Automated tests verifying tool responses are scoped to minimum |
| Governance / Policy & Compliance (G-PC) | A — Policy and Standards | Tool approval policy | L2 required | All tools reviewed for data scope before integration |
| Operations / Operational Management (O-OM) | A — Data Protection | Tool response monitoring | L1 minimum | Log all tool responses; alert on anomalous data volumes |

**Maturity target:** L2 minimum.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Audit all tool integrations for data scope
- Remove any tools returning data beyond declared function
- Add logging to all tool response streams

**Tier 2 — Short-term:**

- Implement minimum data principle in tool wrappers: filter before passing to model
- V-ST: automated test suite for data leakage per tool
- G-PC: tool review board with security sign-off

**Tier 3 — Strategic:**

- I-SB L3: automated data leakage scanning in tool integration CI/CD
- O-OM L3: real-time tool response anomaly detection
- Tool governance programme with periodic re-review of approved tools

#### Cross-references

- LLM Top 10: LLM08 (Hidden Context Exposure via Tools)
- See also: [DSGAI_ASVS.md](DSGAI_ASVS.md), [DSGAI_CWE_CVE.md](DSGAI_CWE_CVE.md)

---

### DSGAI07 — Data Governance, Lifecycle & Classification for AI Systems

Gaps in classification, lifecycle management, provenance and
traceability of AI data are the enabling conditions for every other
DSGAI risk: data that cannot be traced cannot be retained, deleted or
audited correctly. SAMM's policy, requirements and operational
management practices make provenance and retention enforceable.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Governance / Policy & Compliance (G-PC) | A — Policy and Standards | Data provenance policy; Data retention and deletion policy | L2 required | Policy requiring provenance metadata for all GenAI data; Documented retention periods and deletion procedures for all GenAI data |
| Design / Security Requirements (D-SR) | A — Software Requirements | Provenance tracking requirements; Deletion requirements | L1 minimum | Provenance metadata built into data pipeline requirements; Right-to-erasure and retention limits built into system requirements |
| Operations / Operational Management (O-OM) | A — Data Protection | Lineage monitoring; Retention compliance monitoring | L1 minimum | Alert on loss of provenance metadata in data flows; Automated verification that data is deleted per retention schedule |
| Verification / Requirements-Driven Testing (V-RT) | A — Control Verification | Provenance coverage tests | L1 minimum | Tests verifying provenance metadata is preserved through pipeline |
| Governance / Strategy & Metrics (G-SM) | A — Create and Promote | Data governance roadmap; Privacy programme integration | L1 minimum | Provenance programme included in data governance roadmap; GenAI data lifecycle integrated into existing privacy programme |

**Maturity target:** L1 minimum for all deployments; L2 for regulated
sectors (financial services, healthcare); L1 minimum before production;
GDPR Art. 17 creates right to erasure obligations.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Attach source metadata to all ingested data
- Log origin, timestamp, and version for all training datasets
- Add provenance fields to corpus document schema
- Document all data stores containing GenAI system data
- Define retention periods for each data store; implement deletion schedule
- Verify deletion capability: confirm data can actually be deleted from each store

**Tier 2 — Short-term:**

- Implement end-to-end lineage tracking in data pipelines
- V-RT: automated provenance coverage test suite
- G-PC: provenance requirements documented and signed off
- Implement automated retention policy enforcement
- Test deletion procedures: verify data is unrecoverable after deletion
- Add right-to-erasure workflow for user data in inference logs

**Tier 3 — Strategic:**

- Immutable lineage ledger for regulatory traceability
- G-PC L3: formal data governance programme with lineage as a core requirement
- Integration with CROSSREF.md for cross-source-list risk traceability
- G-PC L3: formal data lifecycle governance for all GenAI data
- Privacy-by-design: new features require retention review before deployment
- Annual audit of retention compliance across all GenAI data stores

#### Cross-references

- LLM Top 10: LLM05 (Data and Model Poisoning), LLM02 (Sensitive Information Disclosure)
- See also: [DSGAI_ISO42001.md](DSGAI_ISO42001.md),
  [DSGAI_NISTAIRMF.md](DSGAI_NISTAIRMF.md),
  [DSGAI_EUAIAct.md](DSGAI_EUAIAct.md), [DSGAI_SOC2.md](DSGAI_SOC2.md)

---

### DSGAI08 — Non-Compliance & Regulatory Violations

AI data handling fails statutory or contractual obligations under GDPR,
HIPAA, CCPA, the EU AI Act or sector-specific regimes. SAMM's governance
function turns those obligations into policy, design requirements and
monitored controls.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Governance / Policy & Compliance (G-PC) | A — Policy and Standards | Regulatory compliance programme | L2 required | Mapped regulatory obligations for all applicable jurisdictions |
| Governance / Strategy & Metrics (G-SM) | B — Measure and Improve | Compliance metrics and reporting | L2 required | Compliance KPIs tracked and reported to leadership |
| Design / Security Requirements (D-SR) | A — Software Requirements | Regulatory requirements in design | L2 required | Regulatory obligations surfaced as design requirements for all data flows |
| Operations / Operational Management (O-OM) | A — Data Protection | Compliance monitoring | L2 required | Continuous monitoring for regulatory control effectiveness |
| Governance / Education & Guidance (G-EG) | A — Training and Awareness | Compliance training | L1 minimum | All staff handling regulated data understand applicable obligations |

**Maturity target:** L2 minimum; G-PC at L2 is non-negotiable for any organisation processing personal data.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Map all applicable regulations for each GenAI data flow
- Identify any processing without legal basis
- Document data processing activities (GDPR Art. 30 records of processing)

**Tier 2 — Short-term:**

- Implement consent management for any user-facing data collection
- Complete DPIA for high-risk processing activities (EU AI Act + GDPR)
- G-PC: legal review of cross-border data transfer mechanisms

**Tier 3 — Strategic:**

- G-PC L3: formal compliance monitoring programme with external audit
- G-SM L3: compliance dashboard with real-time regulatory status
- Annual regulatory impact assessment for all new GenAI features

#### Cross-references

- LLM Top 10: LLM02 (Sensitive Information Disclosure)
- See also: [DSGAI_EUAIAct.md](DSGAI_EUAIAct.md), [DSGAI_SOC2.md](DSGAI_SOC2.md), [DSGAI_PCIDSS.md](DSGAI_PCIDSS.md)

---

### DSGAI09 — Multimodal Capture & Cross-Channel Data Leakage

Sensitive data leaks through images, audio, video, OCR-rendered content
and embedded metadata, channels that text-only filtering does not
inspect. SAMM requirements and testing practices extend data handling
controls to every modality the system accepts.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Design / Security Requirements (D-SR) | A — Software Requirements | Multimodal data handling requirements | L2 required | Apply data classification and redaction requirements to every input and output modality |
| Implementation / Secure Build (I-SB) | A — Build Process | Multimodal content inspection | L2 required | OCR, transcription and metadata stripping before content enters the pipeline |
| Verification / Security Testing (V-ST) | B — Deep Understanding | Cross-modal leakage tests | L2 required | Test whether sensitive data passes through images, audio or metadata undetected |

**Maturity target:** L2 minimum for systems that accept images, audio or video.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Inventory every modality the system accepts and produces
- Strip EXIF and document metadata at ingestion

**Tier 2 — Short-term:**

- Run DLP on OCR and transcription output, not only on text inputs

**Tier 3 — Strategic:**

- V-ST L3: adversarial tests that hide sensitive data in non-text channels

#### Cross-references

- LLM Top 10: LLM02 (Sensitive Information Disclosure)

---

### DSGAI10 — Synthetic Data, Anonymization & Transformation Pitfalls

Synthetic or de-identified data carries false privacy guarantees: re-
identification, attribute disclosure or membership inference remains
feasible. SAMM requirements and verification practices make privacy
claims about derived datasets testable rather than assumed.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Design / Security Requirements (D-SR) | A — Software Requirements | Privacy requirements for derived datasets | L2 required | State the re-identification and membership-inference thresholds a derived dataset must meet |
| Verification / Requirements-Driven Testing (V-RT) | A — Control Verification | Re-identification testing | L2 required | Test synthetic and de-identified data against the stated privacy thresholds before release |
| Governance / Policy & Compliance (G-PC) | A — Policy and Standards | De-identification policy | L2 required | Policy on approved techniques and who may approve release of derived data |

**Maturity target:** L2 minimum before releasing synthetic or de-identified datasets.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Do not treat synthetic or de-identified data as non-personal without testing

**Tier 2 — Short-term:**

- Add membership-inference and linkage tests to the release process

**Tier 3 — Strategic:**

- Formal privacy guarantees (e.g. differential privacy budgets) for high-risk datasets

#### Cross-references

- LLM Top 10: LLM02 (Sensitive Information Disclosure)

---

### DSGAI11 — Cross-Context & Multi-User Conversation Bleed

Conversation, session or tenant data bleeds across user contexts through
shared caches, mis-scoped memory stores or broken multi-tenant
isolation. SAMM's architecture, build and environment practices enforce
session and tenant boundaries.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Design / Security Architecture (D-SA) | A — Architecture Design | Session isolation architecture | L2 required | Design session boundary enforcement; no cross-session data leakage |
| Implementation / Secure Build (I-SB) | A — Build Process | Session data integrity | L2 required | Encrypt, sign, and access-control all persistent session data |
| Operations / Environment Management (O-EM) | B — Patching and Updating | Session store hardening | L2 required | Apply access controls and encryption to all session persistence stores |
| Verification / Security Testing (V-ST) | B — Deep Understanding | Cross-session leakage tests | L2 required | Test whether session data is accessible or injectable across user boundaries |

**Maturity target:** L2 minimum.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Enforce session isolation at storage layer: no cross-user session access
- Encrypt all persistent session data at rest
- Log all session read/write operations

**Tier 2 — Short-term:**

- V-ST: cross-session data access test battery
- Implement session TTL and automatic purge policy
- Add integrity signatures to session records

**Tier 3 — Strategic:**

- Formal session security architecture review for multi-tenant deployments
- O-EM L3: automated session integrity monitoring

#### Cross-references

- See also: [DSGAI_ASVS.md](DSGAI_ASVS.md), [DSGAI_SOC2.md](DSGAI_SOC2.md)

---

### DSGAI12 — Unsafe Natural-Language Data Gateways (LLM-to-SQL/Graph)

Natural-language interfaces that translate prompts into SQL, GraphQL,
NoSQL or vector queries generate unsafe or unscoped data access, because
the generated query runs with the gateway's privileges rather than the
user's. SAMM threat modeling, architecture and testing practices bound
what a generated query can reach.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Design / Threat Assessment (D-TA) | B — Threat Modeling | NL-to-query threat model | L2 required | Model what a generated query can reach, including injection through the prompt |
| Design / Security Architecture (D-SA) | A — Architecture Design | User-scoped query execution | L2 required | Run generated queries under the requesting user's permissions or a governed semantic layer, not a privileged gateway account |
| Verification / Security Testing (V-ST) | B — Deep Understanding | Generated query abuse tests | L2 required | Test whether prompts can produce queries outside the user's entitlement |

**Maturity target:** L2 minimum; L3 where the gateway reaches regulated data.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Execute generated queries with a read-only, user-scoped identity
- Block DDL and multi-statement queries from the gateway

**Tier 2 — Short-term:**

- Route generated queries through an allow-listed semantic layer
- Log each generated query with the requesting user

**Tier 3 — Strategic:**

- D-SA L3: per-user row- and column-level enforcement in the data source

#### Cross-references

- LLM Top 10: LLM03 (Excessive Agency), LLM10 (Improper Output Handling)

---

### DSGAI13 — Vector Store Platform Data Security

Vector stores and embedding platforms carry weak authentication, missing
per-tenant isolation and unaudited administrative paths, so retrieval
can return documents beyond a user's entitlement. SAMM practices enforce
entitlement filtering at retrieval time and test tenant isolation.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Design / Threat Assessment (D-TA) | B — Threat Modeling | Retrieval entitlement threat model | L2 required | Model all paths where over-retrieval can expose unauthorised content |
| Implementation / Secure Build (I-SB) | A — Build Process | Retrieval access control enforcement | L2 required | Enforce per-query entitlement filtering in retrieval pipeline |
| Verification / Security Testing (V-ST) | B — Deep Understanding | Cross-tenant retrieval leakage tests | L2 required | Test whether queries can retrieve documents from other tenants or restricted tiers |
| Operations / Operational Management (O-OM) | A — Data Protection | Retrieval audit logging | L1 minimum | Log all retrieved documents with user identity for forensic review |
| Governance / Policy & Compliance (G-PC) | A — Policy and Standards | RAG entitlement policy | L1 minimum | Policy mapping corpus access to user roles and data classification |

**Maturity target:** L2 minimum; retrieval entitlement check is a pre-production gate for multi-tenant RAG.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Implement per-query entitlement filter in retrieval pipeline
- Add metadata-based access control to all corpus documents
- Log all retrieval operations with user context

**Tier 2 — Short-term:**

- V-ST: automated cross-tenant leakage test battery in CI/CD
- Red team: attempt retrieval of documents outside declared entitlement
- Add retrieval anomaly detection: flag unusual document access patterns

**Tier 3 — Strategic:**

- I-SB L3: automated entitlement coverage analysis for all corpus changes
- D-TA L3: threat model updated for every new corpus or retrieval path
- See [shared/RECIPES.md](../shared/RECIPES.md) Pattern 1 — Access-Controlled RAG

#### Cross-references

- LLM Top 10: LLM09 (Vector and Embedding Weaknesses)
- See also: [DSGAI_ASVS.md](DSGAI_ASVS.md), [DSGAI_ISO27001.md](DSGAI_ISO27001.md)

---

### DSGAI14 — Excessive Telemetry & Monitoring Leakage

Telemetry, observability and debug pipelines capture prompt and response
content and forward it to logging stacks outside the AI security
boundary. SAMM requirements and environment practices define what may be
logged and how logs are protected and retained.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Design / Security Requirements (D-SR) | A — Software Requirements | Inference data handling requirements | L2 required | Define what inference data may be logged, retained, and shared |
| Implementation / Secure Build (I-SB) | A — Build Process | Inference data minimisation | L2 required | Log only what is operationally necessary; scrub sensitive data from logs |
| Operations / Environment Management (O-EM) | B — Patching and Updating | Inference data store hardening | L2 required | Access controls, encryption, and retention policies for all inference logs |
| Governance / Policy & Compliance (G-PC) | A — Policy and Standards | Inference data retention policy | L1 minimum | Documented policy on inference data retention periods and deletion |

**Maturity target:** L2 minimum; GDPR creates legal obligations for inference data handling.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Audit all inference logging configurations
- Remove any inference data logging not required for operations
- Apply encryption to all inference logs at rest

**Tier 2 — Short-term:**

- Implement inference data scrubbing: PII removed from logs before storage
- Review third-party model provider data retention terms
- Define and enforce inference log retention periods and deletion

**Tier 3 — Strategic:**

- G-PC L3: privacy impact assessment for all inference data flows
- O-EM L3: automated inference data lifecycle management
- Data residency controls for regulated sectors

#### Cross-references

- LLM Top 10: LLM02 (Sensitive Information Disclosure)
- See also: [DSGAI_EUAIAct.md](DSGAI_EUAIAct.md), [DSGAI_SOC2.md](DSGAI_SOC2.md)

---

### DSGAI15 — Over-Broad Context Windows & Prompt Over-Sharing

System prompts, retrieved chunks, tool outputs and accumulated agent
state expand the model's context with data the user is not authorized to
see or that the task does not need, and that context is sent to model
providers and observability stacks. SAMM requirements and architecture
practices set what may enter the context window.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Design / Security Requirements (D-SR) | A — Software Requirements | Context minimisation requirements | L2 required | Define which data may enter the context window and be sent to model providers |
| Design / Security Architecture (D-SA) | A — Architecture Design | Entitlement-aware context assembly | L2 required | Assemble context only from data the requesting user may see and the task needs |
| Verification / Requirements-Driven Testing (V-RT) | A — Control Verification | Context content verification | L2 required | Verify that system prompts, retrieved chunks and tool outputs stay within the defined scope |

**Maturity target:** L2 minimum.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Review system prompts and auto-appended context for sensitive data

**Tier 2 — Short-term:**

- Apply entitlement filtering before retrieved chunks and tool outputs enter context

**Tier 3 — Strategic:**

- Measure and cap context size per task

#### Cross-references

- LLM Top 10: LLM02 (Sensitive Information Disclosure), LLM08 (Hidden Context Exposure)

---

### DSGAI16 — Endpoint & Browser Assistant Overreach

Browser, IDE and OS-level assistants read screen content, files and page
data far beyond what the current task requires, often outside enterprise
DLP coverage. SAMM's policy, architecture and deployment practices scope
what assistants may read and where they may send it.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Governance / Policy & Compliance (G-PC) | A — Policy and Standards | Endpoint assistant policy | L2 required | Define which assistants may read screens, files and pages, and for which data classifications |
| Design / Security Architecture (D-SA) | B — Technology Management | Assistant permission scoping | L2 required | Limit assistant access to the current task's files and pages |
| Implementation / Secure Deployment (I-SD) | A — Deployment Process | Managed assistant deployment | L2 required | Deploy assistants through managed configuration with enterprise DLP in the path |

**Maturity target:** L2 minimum before enterprise-wide assistant rollout.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Inventory browser, IDE and OS assistants in use
- Disable assistant access to sensitive applications by default

**Tier 2 — Short-term:**

- Deploy assistants only through managed configuration

**Tier 3 — Strategic:**

- O-OM L3: monitor assistant data access against task scope

#### Cross-references

- LLM Top 10: LLM02 (Sensitive Information Disclosure), LLM03 (Excessive Agency)

---

### DSGAI17 — Data Availability & Resilience Failures in AI Pipelines

RAG and inference pipelines fail through index corruption, embedding-
store outages and cascading degradation across data-bearing components.
SAMM's architecture, incident and environment practices contain the
blast radius and detect cascades early.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Design / Security Architecture (D-SA) | A — Architecture Design | Pipeline fault isolation | L2 required | Design circuit breakers and isolation boundaries between data pipeline stages |
| Operations / Incident Management (O-IM) | A — Incident Detection; B — Incident Response | Cascade detection alerting; Pipeline incident playbook | L2 required | Detect correlated failures across pipeline stages; alert before full cascade; Documented runbook for data pipeline cascade scenarios |
| Operations / Environment Management (O-EM) | B — Patching and Updating | Pipeline health monitoring | L2 required | Continuous health checks across all pipeline components |
| Verification / Architecture Assessment (V-AA) | A — Architecture Validation | Cascade failure architecture review | L1 minimum | Verify blast radius containment design before deployment |

**Maturity target:** L2 minimum; O-IM playbook required before production for complex multi-stage pipelines.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Add health checks to all pipeline stages
- Implement circuit breaker pattern between pipeline stages
- Document blast radius: if stage X fails, which downstream components are affected?

**Tier 2 — Short-term:**

- Red team: simulate cascading failure from one corrupted pipeline stage
- Deploy O-IM playbook for data pipeline cascade incidents
- Add per-stage data validation checkpoints

**Tier 3 — Strategic:**

- D-SA L3: formal chaos engineering programme for data pipelines
- O-EM L3: automated cascade detection with predictive alerting
- Architecture pattern: idempotent pipeline stages with rollback capability

#### Cross-references

- See also: [DSGAI_NISTCSF2.md](DSGAI_NISTCSF2.md), [DSGAI_ISO27001.md](DSGAI_ISO27001.md)

---

### DSGAI18 — Inference & Data Reconstruction

Inference-time attacks reconstruct training data, embedded text or
attributes from model outputs or stored vectors, through membership
inference, attribute inference or embedding inversion. SAMM threat
modeling, requirements and testing practices limit what outputs and
stored vectors reveal.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Design / Threat Assessment (D-TA) | B — Threat Modeling | Reconstruction threat model | L2 required | Model membership inference, attribute inference and embedding inversion against outputs and stored vectors |
| Design / Security Requirements (D-SR) | A — Software Requirements | Output and vector exposure requirements | L2 required | Minimise confidence scores and raw vector access exposed to callers |
| Verification / Security Testing (V-ST) | B — Deep Understanding | Reconstruction attack simulation | L2 required | Run membership-inference and inversion tests before release |

**Maturity target:** L2 minimum for models trained on personal or confidential data.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Do not expose raw embeddings or logits through public APIs

**Tier 2 — Short-term:**

- Add membership-inference tests to model release criteria

**Tier 3 — Strategic:**

- Differentially private training for high-sensitivity datasets

#### Cross-references

- LLM Top 10: LLM02 (Sensitive Information Disclosure)

---

### DSGAI19 — Human-in-the-Loop & Labeler Overexposure

Annotators, reviewers and RLHF labelers are exposed to raw sensitive
data beyond what their task requires, and that data persists in labeling
platforms after use. SAMM's supplier requirements, policy and
operational practices scope and retire labeler access.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Design / Security Requirements (D-SR) | B — Supplier Security | Labeling vendor requirements | L2 required | Contractual limits on data exposure, retention and reuse for labeling vendors |
| Governance / Policy & Compliance (G-PC) | A — Policy and Standards | Labeling data minimisation policy | L2 required | Redact or pseudonymise data before it reaches annotators |
| Operations / Operational Management (O-OM) | B — System Decommissioning / Legacy Management | Labeling data retirement | L2 required | Remove labeling data and access when a project ends |

**Maturity target:** L2 minimum where labelers see personal or confidential data.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Redact direct identifiers before data reaches labeling platforms

**Tier 2 — Short-term:**

- Scope annotator access to assigned batches
- Revoke vendor access at project close

**Tier 3 — Strategic:**

- Audit labeling platforms for retained data

#### Cross-references

- LLM Top 10: LLM02 (Sensitive Information Disclosure)

---

### DSGAI20 — Model Exfiltration & IP Replication

Adversaries use legitimate API access to probe a proprietary model
systematically and train a replica from its outputs (model extraction or
distillation), replicating its behaviour and the intellectual property
it embodies. SAMM practices limit what the API exposes and detect
extraction-like query patterns.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Design / Threat Assessment (D-TA) | B — Threat Modeling | Model extraction threat model | L2 required | Model extraction attack surface: API rate limits, confidence scores, output verbosity |
| Verification / Security Testing (V-ST) | B — Deep Understanding | Extraction and inversion simulation | L2 required | Attempt model extraction via systematic querying; verify detection and rate limiting |
| Operations / Operational Management (O-OM) | A — Data Protection | Query pattern anomaly detection | L2 required | Alert on systematic query patterns consistent with extraction attempts |
| Design / Security Requirements (D-SR) | A — Software Requirements | API output restriction requirements | L1 minimum | Minimise logit exposure, confidence scores, and internal state leakage |

**Maturity target:** L2 minimum.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Implement API rate limiting per user/IP
- Remove or restrict confidence score and logit output from API responses
- Log all high-volume query sessions

**Tier 2 — Short-term:**

- Add query pattern detection: alert on systematic extraction-pattern queries
- Implement per-user query budget with soft/hard limits
- V-ST: model extraction simulation exercise

**Tier 3 — Strategic:**

- Differential privacy techniques for sensitive models
- O-OM L3: continuous extraction attempt detection using ML-based query analysis
- Legal and contractual protections: API terms of service with extraction prohibition

#### Cross-references

- LLM Top 10: LLM02 (Sensitive Information Disclosure)
- See also: [DSGAI_MITREATLAS.md](DSGAI_MITREATLAS.md)

---

### DSGAI21 — Disinformation & Integrity Attacks via Data Poisoning

Adversarial content is injected into sources the system trusts at
runtime (RAG corpora, web search results, tool outputs, third-party
feeds) to manipulate what the model treats as reliable. SAMM practices
map every source that contributes to context and validate content before
it is assembled.

#### SAMM mapping

| Practice | Stream | Activity | Maturity Level | How it applies |
|---|---|---|---|---|
| Design / Threat Assessment (D-TA) | B — Threat Modeling | Context window injection model | L2 required | Map all sources that contribute to context window; assess trust level per source |
| Implementation / Secure Build (I-SB) | A — Build Process | Context assembly validation | L2 required | Validate and sanitise all content before context window assembly |
| Verification / Security Testing (V-ST) | B — Deep Understanding | Context poisoning test suite | L2 required | Adversarial tests injecting malicious content via each context source |
| Operations / Incident Management (O-IM) | A — Incident Detection | In-context manipulation alerting | L1 minimum | Alert on reasoning deviations correlated with external content in context |

**Maturity target:** L2 minimum.

#### Three-tier mitigations

**Tier 1 — Immediate:**

- Apply trust-level tagging to all context window sources
- Sanitise all external content before context inclusion
- Log full context window for forensic review on anomalous outputs

**Tier 2 — Short-term:**

- V-ST: inject adversarial content via each context source; verify containment
- Implement context source prioritisation: system instructions cannot be overridden by retrieved content
- Add reasoning consistency check on final output

**Tier 3 — Strategic:**

- D-TA L3: threat model updated for every new context source integration
- Research and deploy formal context integrity verification techniques

#### Cross-references

- LLM Top 10: LLM01 (Prompt Injection), LLM09 (Vector and Embedding Weaknesses)
- See also: [DSGAI_ENISA.md](DSGAI_ENISA.md), [DSGAI_CWE_CVE.md](DSGAI_CWE_CVE.md)

---

## SAMM maturity scorecard — GenAI data security minimum viable levels

| Practice | Minimum Viable Level | Current Level | Gap | Priority |
|---|:---:|:---:|:---:|:---:|
| G-SM Strategy & Metrics | L2 | | | |
| G-PC Policy & Compliance | L2 | | | |
| G-EG Education & Guidance | L1 | | | |
| D-TA Threat Assessment | L2 | | | |
| D-SR Security Requirements | L2 | | | |
| D-SA Security Architecture | L2 | | | |
| I-SB Secure Build | L2 | | | |
| I-SD Secure Deployment | L1 | | | |
| I-DM Defect Management | L1 | | | |
| V-AA Architecture Assessment | L2 | | | |
| V-RT Requirements-Driven Testing | L1 | | | |
| V-ST Security Testing | L2 | | | |
| O-IM Incident Management | L2 | | | |
| O-EM Environment Management | L2 | | | |
| O-OM Operational Management | L2 | | | |

**Scoring:** Any practice below Minimum Viable Level with active DSGAI-listed
data flows in production is a compliance and security risk.

**GDPR note:** G-PC at L2 is a legal baseline for any organisation processing
personal data in GenAI systems operating in jurisdictions covered by GDPR or CCPA.

---

## Implementation priority table

| Priority | Practices | DSGAI entries addressed |
|---|---|---|
| P1 — Pre-production gate | D-TA L2, I-SB L2, G-PC L2 | DSGAI01, DSGAI04 |
| P2 — First 30 days | D-SA L2, V-ST L2, O-IM L2 | DSGAI01, DSGAI05, DSGAI13 |
| P3 — 60-day milestone | V-AA L2, O-OM L2, D-SR L2 | DSGAI02, DSGAI06, DSGAI08, DSGAI14 |
| P4 — Programme maturity | All practices L3, formal audits | DSGAI02, DSGAI17, DSGAI20 |

---

## References

- [OWASP SAMM v2.0](https://owaspsamm.org/)
- [OWASP GenAI Data Security Risks 2026](https://genai.owasp.org/resource/owasp-genai-data-security-risks-mitigations-2026/)
- [OWASP LLM Top 10 2026 × SAMM](../llm-top10/LLM_SAMM.md)
- [Agentic Top 10 2026 × SAMM](../agentic-top10/Agentic_SAMM.md)
- [shared/RECIPES.md](../shared/RECIPES.md) — Pattern 1: Access-Controlled RAG Retrieval
- [DSGAI_ISO42001.md](DSGAI_ISO42001.md) — AIMS controls complement SAMM data governance practices

---

## Changelog

| Version | Date | Change |
|---|---|---|
| 1.0.0 | 2026-03-27 | Initial release — full mapping DSGAI01–DSGAI21 to SAMM v2.0 |
| 1.1.0 | 2026-12-01 | Aligned headings with the DSGAI 2026 v1.0 taxonomy ([#444](https://github.com/GenAI-Security-Project/crosswalk/issues/444)): moved existing sections to the entries they address, rewrote each entry's introduction to the 2026 definition, merged repeated practices within an entry into one row, added sections for DSGAI03, DSGAI09, DSGAI10, DSGAI12, DSGAI15, DSGAI16, DSGAI18 and DSGAI19, and removed the section with no 2026 counterpart (Guardrail Circumvention) |
| 1.1.1 | 2026-12-15 | Stream column uses the SAMM v2 stream names and letters ([#444](https://github.com/GenAI-Security-Project/crosswalk/issues/444)) |

---

*Part of the
[OWASP GenAI Crosswalk](https://github.com/GenAI-Security-Project/crosswalk)
—
maintained by the [OWASP GenAI Data Security Initiative](https://genai.owasp.org)*
*License: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)*
