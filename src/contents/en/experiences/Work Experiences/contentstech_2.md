---
title:
  - Software Engineer @ Contents Technologies
order: 1
when: 2026.04 ~
stack:
  - TypeScript
  - Solid
  - Rust
  - Temporal
  - Kubernetes
  - Terraform
  - OpenTelemetry
fixedPart:
  - Rejoined Contents Technologies, a company operating various businesses based on music IP, as a full-stack engineer.
---
Building on the Solid frontend and Rust backend foundation I established during my previous tenure,
I contribute across frontend, backend, infrastructure, and data pipelines,
and lead problem definition and architecture design across the inherited music distribution
platform—from discovery and codebase unification to observability and gradual next-gen migration.

- **Led DSP delivery system rewrite and zero-downtime gradual cutover**
  The existing PHP-based global music delivery system suffered from frequent failures,
  untraceable root causes, fragmented code, low throughput, and fragile error handling.
  To address these structural issues, I independently proposed and designed a rewrite,
  unifying XML package generation and delivery pipelines for 30+ DSPs on Rust and Temporal.
  I improved both throughput and reliability through robust error handling and priority
  semaphore-based concurrency control, and built a shadow validation system that automatically
  diffs legacy outputs against the new generator at the XML tree level alongside a gradual
  migration system inside the PHP admin—verifying 99%+ parity across 34,000+ deliveries
  spanning 35 DSPs before rolling out per-DSP zero-downtime cutovers.
- **Built EKS GitOps infrastructure and unified OpenTelemetry observability**
  To track failures and quantitatively measure improvements before and after migration,
  I independently planned and built the AWS cloud infrastructure and unified observability stack.
  I codified GitOps infrastructure with Terraform, AWS EKS, Karpenter, KEDA, Argo CD, and
  Sealed Secrets, and migrated operations to self-hosted Temporal on EKS and RDS PostgreSQL.
  I also deployed an OpenTelemetry, ClickHouse, and Grafana stack unifying traces, metrics,
  logs, and alerts across new workloads and legacy EC2/RDS, PHP, and Java services.
  With it, I tracked incidents and shadow validation status in real time during the cutover
  and tuned concurrency from aggregate per-DSP throughput (bytes, tracks, releases),
  improving throughput by 8x+ on a migrated DSP with no per-job upload speed degradation.
- **Led inherited legacy discovery and delivery server codebase unification**
  The externally inherited AWS infrastructure and PHP delivery servers lacked documentation
  and had resources and code fragmented across servers, making safe operations and migration
  planning difficult. Raising the issue directly, I built a read-only AWS infrastructure
  visualization tool to map multi-account resources, and wrote dead-code analysis and code
  unification tools to consolidate the scattered PHP delivery servers into a single codebase.
  I also introduced Composer dependency management, separated in-repo secrets with age
  encryption, and built interactive deployment and DB migration tooling so the team could
  safely continue stabilizing the legacy stack together.
- **Led internal Temporal adoption and built DSP analytics data pipeline**
  To process large volumes of analytics data delivered by each DSP for the music distribution
  business, I built a streaming-oriented processing and loading pipeline with Arrow, Parquet,
  and DataFusion, minimizing memory usage and maximizing throughput, and structured a layered
  data modeling architecture in StarRocks using Async Materialized Views.
  While reviewing internal code managing complex state machines in PostgreSQL, I first
  proposed adopting Temporal and drove team-wide adoption—then established shared Rust
  usage patterns and expanded Temporal across per-vendor analytics collection and loading
  orchestration and the next-generation DSP delivery system.
- **Agent Skill-based AI prototype refactoring workflow**
  Prototypes built by product managers with AI had to be manually refactored by developers
  to match codebase conventions every time they were merged into the product codebase.
  To solve this, I documented best practices such as state management and code structuring conventions
  using Solid and Bunja, along with shared component design conventions, as Agent Skills,
  establishing a workflow where prototypes can be refactored by actively leveraging AI.
