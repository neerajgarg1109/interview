export type TrackCategory = 'B.Tech & MCA Core' | 'Backend & Frameworks' | 'Languages';

export interface Track {
  id: string;
  name: string;
  shortName: string;
  category: TrackCategory;
  version: string;
  level: string;
  accentColor: string;
  summary: string;
  semesterHint?: string;
}

export const TRACKS: Track[] = [
  {
    id: 'dbms',
    name: 'DBMS',
    shortName: 'DBMS',
    category: 'B.Tech & MCA Core',
    version: 'PostgreSQL 17',
    level: 'Beginner → Mid',
    accentColor: 'var(--chart-2)',
    semesterHint: 'B.Tech Sem 4 / MCA',
    summary: 'ACID transactions, normalization up to BCNF, relational joins, B+Tree indexing, and concurrency control.'
  },
  {
    id: 'os',
    name: 'Operating Systems',
    shortName: 'OS',
    category: 'B.Tech & MCA Core',
    version: '2026 Ed.',
    level: 'Beginner → Mid',
    accentColor: 'var(--chart-1)',
    semesterHint: 'B.Tech Sem 4 / MCA',
    summary: 'Processes/threads/IPC, CPU scheduling Gantt traces, mutex/semaphores, deadlocks & Banker’s, paging/TLB/Belady’s, disk, inodes, and RAID.'
  },
  {
    id: 'cn',
    name: 'Computer Networks',
    shortName: 'CN',
    category: 'B.Tech & MCA Core',
    version: '2026 Ed.',
    level: 'Beginner → Mid',
    accentColor: 'var(--chart-3)',
    semesterHint: 'B.Tech Sem 5 / MCA',
    summary: 'OSI vs TCP/IP, ARP/switching/OSPF/BGP, CIDR subnetting, TCP 3-way handshake, DNS/HTTP/3 QUIC/TLS 1.3, congestion control, DHCP, NAT, and IPv6.'
  },
  {
    id: 'compiler-design',
    name: 'Compiler Design',
    shortName: 'Compilers',
    category: 'B.Tech & MCA Core',
    version: '2026 Ed.',
    level: 'Intermediate',
    accentColor: 'var(--chart-5)',
    semesterHint: 'B.Tech Sem 6 / MCA',
    summary: 'Compilation phases, Regex→NFA→DFA & symbol tables, FIRST/FOLLOW & LL(1), LR/SLR/LALR/CLR & SDT, TAC/SSA IR, optimizations, and graph-coloring regalloc.'
  },
  {
    id: 'coa-toc',
    name: 'COA & Theory of Computation',
    shortName: 'COA / TOC',
    category: 'B.Tech & MCA Core',
    version: 'GATE / 2026 Ed.',
    level: 'Fresher → Senior',
    accentColor: 'var(--chart-2)',
    semesterHint: 'B.Tech / GATE CS',
    summary: 'RISC vs CISC, addressing modes & IEEE 754, 5-stage pipelining/hazards/Amdahl, cache mapping & AMAT, DMA, Chomsky hierarchy, DFA/NFA/Pumping Lemma, CFG/PDA, Turing Machines, Rice’s Theorem & P vs NP.'
  },
  {
    id: 'daa',
    name: 'DSA & Algorithms (DAA)',
    shortName: 'DSA / DAA',
    category: 'B.Tech & MCA Core',
    version: '2026 Ed.',
    level: 'Fresher → Senior',
    accentColor: 'var(--chart-4)',
    semesterHint: 'B.Tech Sem 4 / Placements',
    summary: 'Big-O & Master Theorem, arrays/sliding window, linked lists/LRU, sorting/backtracking, trees/heaps/tries, graphs/DSU, Dijkstra, and DP.'
  },
  {
    id: 'aptitude-reasoning',
    name: 'Aptitude & Logical Reasoning',
    shortName: 'Aptitude',
    category: 'B.Tech & MCA Core',
    version: 'NQT / 2026 Ed.',
    level: 'Fresher → Senior',
    accentColor: 'var(--chart-6)',
    semesterHint: 'Campus Placements / OA',
    summary: 'Numbers/cyclicity, %/profit-loss, Time & Work LCM, pipes/trains/boats, ratios/alligation, SI/CI, P&C/probability/Bayes, top puzzles, syllogisms, clocks, calendars & DI.'
  },
  {
    id: 'discrete-math-verbal',
    name: 'Discrete Mathematics & Verbal Ability',
    shortName: 'Discrete Math & Verbal',
    category: 'B.Tech & MCA Core',
    version: 'GATE / NQT 2026',
    level: 'Fresher → Senior',
    accentColor: 'var(--chart-5)',
    semesterHint: 'B.Tech / GATE CS / Campus OA',
    summary: 'Sets/Inclusion-Exclusion, relations & Bell numbers, bijections/PHP, Hasse/Lattices, propositional & predicate logic, induction, graph theory (Euler/Hamilton/planar/coloring), Stars & Bars, Catalan/derangements, recurrences, plus placement grammar, tenses, error spotting, RC, para-jumbles & vocab.'
  },
  {
    id: 'service-placements',
    name: 'TCS NQT, Infosys & Accenture Prep',
    shortName: 'Placements Pack',
    category: 'B.Tech & MCA Core',
    version: '2026 Hiring Ed.',
    level: 'Fresher → Placement',
    accentColor: 'var(--chart-1)',
    semesterHint: 'TCS / Infy / Accenture / Wipro',
    summary: 'TCS NQT (Ninja/Digital/Prime), Infosys SE/DSE/SP & Accenture ASE/AASE pseudocode, Wipro essay, Cognizant GenC SQL clusters, Capgemini games, top 15 OA coding patterns & TR/MR/HR scripts.'
  },
  {
    id: 'software-engineering',
    name: 'Software Engineering & SDLC',
    shortName: 'Software Eng',
    category: 'B.Tech & MCA Core',
    version: '2026 Ed.',
    level: 'Fresher → Senior',
    accentColor: 'var(--chart-3)',
    semesterHint: 'B.Tech Sem 5/6 / MCA',
    summary: 'Waterfall/V-Model/Spiral/Scrum/Kanban, IEEE SRS & UML arrows, Cohesion & Coupling hierarchies, Hexagonal arch, COCOMO, Cyclomatic Complexity, RMMM, DORA, SCM, CMMI & ISO 25010.'
  },
  {
    id: 'spring-boot',
    name: 'Spring Boot',
    shortName: 'Spring Boot',
    category: 'Backend & Frameworks',
    version: 'Boot 3.4 / Java 21',
    level: 'Mid → Senior',
    accentColor: 'var(--chart-6)',
    summary: 'IoC & DI lifecycle, layered REST APIs with Spring Data JPA, validation, problem details, and stateless JWT security.'
  },
  {
    id: 'php-laravel',
    name: 'PHP 8.4 & Laravel 12',
    shortName: 'PHP / Laravel',
    category: 'Backend & Frameworks',
    version: 'PHP 8.4 / Laravel 12',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-4)',
    summary: 'PHP-FPM vs Octane, OPcache/JIT, Property Hooks/Enums/Traits, Service Container/Providers/Facades, Eloquent N+1/locks/chunkById, Sanctum/Policies, Redis Queues/Horizon, afterCommit & Pest.'
  },
  {
    id: 'fastapi-django',
    name: 'FastAPI & Django (Python Web)',
    shortName: 'FastAPI / Django',
    category: 'Backend & Frameworks',
    version: 'FastAPI 0.115 / Django 5.1',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-3)',
    summary: 'ASGI vs WSGI, async def vs def event-loop trap, Pydantic v2, Depends()/lifespan, Django MTV/middleware/signals, ORM N+1 (select_related/selectinload), DRF auth/cursor pagination, Celery & pytest.'
  },
  {
    id: 'react-nextjs',
    name: 'React 19 & Next.js 16',
    shortName: 'React / Next',
    category: 'Backend & Frameworks',
    version: 'React 19 / Next 16',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-1)',
    summary: 'Fiber reconciliation, hooks & race conditions, React 19 Actions & RSC, Next.js 16 caching & Server Action security, and Core Web Vitals.'
  },
  {
    id: 'angular-vue',
    name: 'Angular 19 & Vue 3.5',
    shortName: 'Angular / Vue',
    category: 'Backend & Frameworks',
    version: 'Angular 19 / Vue 3.5',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-2)',
    summary: 'Angular standalone/@if/@for/@defer, Signals & Zoneless CD, RxJS (switchMap/mergeMap/concatMap/exhaustMap), Hierarchical DI, Vue 3 Proxy reactivity, ref vs reactive, Pinia/NgRx & SSR hydration.'
  },
  {
    id: 'kotlin-flutter',
    name: 'Kotlin, Compose & Flutter (Mobile)',
    shortName: 'Kotlin / Flutter',
    category: 'Backend & Frameworks',
    version: 'Kotlin 2.1 / Flutter 3',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-1)',
    summary: 'Kotlin null safety/sealed/inline/reified, Coroutines/SupervisorJob/StateFlow, Jetpack Compose recomposition & UDF, Dart 3 & Flutter 3 Trees/Keys/Isolates/Impeller, Riverpod vs BLoC & mobile security.'
  },
  {
    id: 'react-native',
    name: 'React Native & Expo (Mobile)',
    shortName: 'React Native',
    category: 'Backend & Frameworks',
    version: 'RN 0.77+ / Expo 52+',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-2)',
    summary: 'New Architecture (JSI, Fabric, TurboModules, Codegen), Hermes AOT, FlatList vs FlashList recycling, Reanimated Worklets 120fps, Native Stack/Universal Links, MMKV vs Keychain vs SQLite, Expo CNG/EAS/OTA runtimeVersion, SSL pinning, R8 & Maestro/Detox.'
  },
  {
    id: 'html-css',
    name: 'HTML5 & CSS3 Deep-Dive',
    shortName: 'HTML5 / CSS3',
    category: 'Backend & Frameworks',
    version: 'Living Std / 2026',
    level: 'Fresher → Senior',
    accentColor: 'var(--chart-6)',
    summary: 'Semantic landmarks, defer/async, srcset/<picture>, WCAG 2.2 AA & ARIA, Cascade/@layer/:where(), Box Model & Stacking Context, Flexbox/Grid/Subgrid, @container, GPU animations & CWV.'
  },
  {
    id: 'system-design',
    name: 'System Design (HLD & LLD)',
    shortName: 'System Design',
    category: 'Backend & Frameworks',
    version: '2026 Ed.',
    level: 'Mid → Senior',
    accentColor: 'var(--chart-5)',
    summary: 'Capacity estimation, sharding & consistent hashing, CAP/PACELC, caching/Kafka/rate limits, top 5 HLD case studies, SOLID & Design Patterns.'
  },
  {
    id: 'faang-hld-cases',
    name: 'FAANG System Design Case Studies',
    shortName: 'HLD Case Studies',
    category: 'Backend & Frameworks',
    version: '2026 Deep-Dive',
    level: 'Mid → Staff',
    accentColor: 'var(--chart-1)',
    summary: 'WhatsApp/Discord chat & fan-out, Uber/Swiggy H3 geo dispatch, YouTube/Netflix ABR video & CDN, UPI/Stripe double-entry ledger & reconciliation, Ticketmaster virtual queue & zero-oversell holds.'
  },
  {
    id: 'microservices-kafka',
    name: 'Microservices & Apache Kafka',
    shortName: 'Kafka / Microsvc',
    category: 'Backend & Frameworks',
    version: 'Kafka 4.0 / 2026',
    level: 'Mid → Senior',
    accentColor: 'var(--chart-1)',
    summary: 'DDD bounded contexts & Strangler Fig, Kafka partitions/KRaft/ISR/acks=all, Consumer Groups/CooperativeSticky/DLQ, Saga/Outbox/CDC/CQRS, Circuit Breaker, Schema Registry & OTel.'
  },
  {
    id: 'devops',
    name: 'Docker, Kubernetes & DevOps',
    shortName: 'DevOps / K8s',
    category: 'Backend & Frameworks',
    version: 'K8s 1.31 / 2026',
    level: 'Mid → Senior',
    accentColor: 'var(--chart-2)',
    summary: 'Docker multi-stage builds & networking, K8s workloads/probes/debugging, CI/CD & GitOps, zero-downtime migrations, Terraform, Linux & SRE SLOs.'
  },
  {
    id: 'ai-llm',
    name: 'AI / LLM Engineering & RAG',
    shortName: 'AI / LLM / RAG',
    category: 'Backend & Frameworks',
    version: '2026 Ed.',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-3)',
    summary: 'BPE tokens & attention, KV cache, structured outputs, production RAG (HNSW/BM25/RRF/reranking), agents & MCP, evals, LoRA, security & cost tuning.'
  },
  {
    id: 'prompt-eval-labs',
    name: 'Prompt Engineering, Agents & Eval Labs',
    shortName: 'LLM Evals / Agents',
    category: 'Backend & Frameworks',
    version: '2026 AI Ops Ed.',
    level: 'Mid → Senior',
    accentColor: 'var(--chart-6)',
    summary: '5-part prompt contracts & caching, strict JSON Schema decoding, golden eval sets, LLM-as-a-Judge biases & kappa, pass@k vs pass^k, RAG Triad, citations/NLI, tool-calling HITL/sandboxing, indirect injection & TTFT/TPOT FinOps.'
  },
  {
    id: 'aws',
    name: 'AWS Cloud Fundamentals',
    shortName: 'AWS Cloud',
    category: 'Backend & Frameworks',
    version: '2026 Ed.',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-4)',
    summary: 'Shared Responsibility, IAM/STS & VPC networking, EC2/Lambda/ECS/ALB, S3/EBS/EFS/RDS/DynamoDB, SQS/SNS/EventBridge/Step Functions, KMS, Route 53 & DR.'
  },
  {
    id: 'azure-gcp',
    name: 'Azure & GCP Cloud Architecture',
    shortName: 'Azure / GCP',
    category: 'Backend & Frameworks',
    version: 'Azure / GCP 2026',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-2)',
    summary: 'AWS↔Azure↔GCP mapping, Workload Identity/Managed Identity, Azure VNet vs GCP Global VPC, Private Link/PSC, AKS vs GKE Autopilot, Cloud Run, Cosmos DB, Spanner TrueTime, BigQuery, Pub/Sub & FinOps.'
  },
  {
    id: 'salesforce',
    name: 'Salesforce (Admin, Apex & LWC)',
    shortName: 'Salesforce',
    category: 'Backend & Frameworks',
    version: 'Salesforce 2026',
    level: 'Fresher → Senior',
    accentColor: 'var(--chart-1)',
    summary: 'Lookup vs Master-Detail, 4-layer Security (Permission Sets, OWD, Role Hierarchy, Sharing Rules, with/inherited sharing), Before/After Flows & Save Order of Execution, Governor Limits, bulkified Triggers, Async Apex (Queueable/Finalizer/Batch/Schedulable), Platform Events, WITH USER_MODE & LWC (@api/@track/@wire/LMS/SFDX).'
  },
  {
    id: 'git-linux',
    name: 'Git & Linux Mastery',
    shortName: 'Git & Linux',
    category: 'Backend & Frameworks',
    version: 'Git 2.48 / Linux 6',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-5)',
    summary: 'Git object DAG, merge vs rebase vs squash, reflog & bisect, inodes & hard/soft links, chmod/signals/zombies, grep/awk/sed, ss/dig/curl & bash SRE playbooks.'
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL Internals & Tuning',
    shortName: 'PostgreSQL 17',
    category: 'Backend & Frameworks',
    version: 'PostgreSQL 17',
    level: 'Mid → Senior',
    accentColor: 'var(--chart-2)',
    summary: 'MVCC (xmin/xmax), autovacuum & wraparound, WAL, B-Tree/GIN/GiST/BRIN & HOT updates, EXPLAIN (ANALYZE, BUFFERS), zero-downtime DDL, PgBouncer & pgvector.'
  },
  {
    id: 'plsql-mysql-enterprise',
    name: 'Oracle PL/SQL, MySQL & Enterprise SQL',
    shortName: 'PL/SQL & MySQL',
    category: 'Backend & Frameworks',
    version: 'Oracle 23ai / MySQL 8.4',
    level: 'Fresher → Senior',
    accentColor: 'var(--chart-4)',
    summary: 'PL/SQL blocks, %TYPE/%ROWTYPE, cursors, packages, triggers & ORA-04091 Compound Triggers, BULK COLLECT/FORALL/SAVE EXCEPTIONS, InnoDB Clustered/Secondary indexes, Redo/Undo/Binlog, Gap/Next-Key locks, EXPLAIN, Window frames & Recursive CTEs.'
  },
  {
    id: 'data-science-ml',
    name: 'Data Science & ML Foundations',
    shortName: 'DS & ML',
    category: 'Backend & Frameworks',
    version: '2026 Ed.',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-4)',
    summary: 'Bayes & A/B testing (SRM/peeking), data leakage & CV splits, Lasso/Ridge & bias-variance, Random Forest vs XGBoost, clustering/PCA, PR-AUC, LayerNorm & MLOps drift.'
  },
  {
    id: 'spark-airflow',
    name: 'Apache Spark & Airflow (Data Eng)',
    shortName: 'Spark / Airflow',
    category: 'Backend & Frameworks',
    version: 'Spark 3.5 / Airflow 3',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-5)',
    summary: 'Driver/Executor/Stages, Catalyst & Tungsten, Pandas UDF vs @udf, repartition vs coalesce, BHJ/SMJ joins, data skew/salting/AQE, Structured Streaming watermarks, Airflow DAGs/Triggerer, Parquet, Delta/Iceberg & SCD Type 2.'
  },
  {
    id: 'bi-excel-analytics',
    name: 'Power BI, Tableau & Advanced Excel',
    shortName: 'Power BI / Excel',
    category: 'Backend & Frameworks',
    version: 'Power BI / Excel 365',
    level: 'Fresher → Senior',
    accentColor: 'var(--chart-4)',
    summary: 'VertiPaq Import vs DirectQuery, Power Query Folding, Star Schema & dynamic RLS, DAX Row/Filter Context & CALCULATE, Time Intelligence, Tableau Order of Operations & FIXED/INCLUDE/EXCLUDE LODs, XLOOKUP, Dynamic Arrays & Pivot Tables.'
  },
  {
    id: 'deeplearning-pytorch',
    name: 'Deep Learning, PyTorch, NumPy & Pandas',
    shortName: 'PyTorch / DL',
    category: 'Backend & Frameworks',
    version: 'PyTorch 2.6 / NumPy 2',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-3)',
    summary: 'NumPy broadcasting/strides/views, Pandas CoW/transform/Polars, backprop & vanishing gradients, AdamW & RMSNorm, PyTorch Autograd/AMP bf16/DataLoader/torch.compile, CNN/ResNet, Attention/FlashAttention & DDP/FSDP.'
  },
  {
    id: 'nodejs-apis',
    name: 'Node.js, Express & APIs',
    shortName: 'Node.js / APIs',
    category: 'Backend & Frameworks',
    version: 'Node 22 / Express 5',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-1)',
    summary: 'libuv Event Loop & Streams/backpressure, Express 5 middleware & Zod validation, REST idempotency/ETags, GraphQL N+1 & DataLoader, worker_threads, Pino & webhooks.'
  },
  {
    id: 'mongodb-redis-nosql',
    name: 'MongoDB, Redis & NoSQL',
    shortName: 'Mongo / Redis',
    category: 'Backend & Frameworks',
    version: 'Mongo 8 / Redis 7.4',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-3)',
    summary: 'CAP/PACELC & NoSQL families, MongoDB embed vs ref, ESR indexing & aggregations, WiredTiger, Redis types/RDB/AOF/eviction, Lua locks, Streams & 16,384 cluster slots.'
  },
  {
    id: 'elasticsearch',
    name: 'Elasticsearch & OpenSearch',
    shortName: 'Elasticsearch',
    category: 'Backend & Frameworks',
    version: 'ES 8.17+ / OpenSearch',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-5)',
    summary: 'Inverted Index/FST/Doc Values, immutable Lucene segments (Refresh/Flush/Translog), shards/replicas/quorum, Analyzers/Edge N-gram, text vs keyword, nested arrays, Alias reindex, BM25/Filter caching, PIT + search_after, HNSW/BBQ Hybrid RRF & JVM ~31 GB Heap/ILM.'
  },
  {
    id: 'behavioral-hr',
    name: 'Behavioral, HR & Managerial',
    shortName: 'Behavioral / HR',
    category: 'Backend & Frameworks',
    version: '2026 Ed.',
    level: 'Fresher → Senior',
    accentColor: 'var(--chart-5)',
    summary: 'STAR+L story bank, classic HR openers, Leadership Principles & Bar Raisers, conflict/outage/deadline scenarios, CTC vs in-hand breakdown, negotiation & smart questions.'
  },
  {
    id: 'amazon-lp',
    name: 'Amazon Leadership Principles (FAANG)',
    shortName: 'Amazon LPs',
    category: 'Backend & Frameworks',
    version: 'All 16 LPs / 2026',
    level: 'SDE-1 → Staff',
    accentColor: 'var(--chart-4)',
    summary: 'All 16 LPs & Bar Raiser rubric, SDE-1/SDE-2/L6 scope calibration, 8-story matrix, STAR+L metrics & I-vs-We audit, One-Way/Two-Way Doors, Disagree & Commit, Dive Deep & FAANG mapping.'
  },
  {
    id: 'testing-qa',
    name: 'Software Testing, QA & SDET',
    shortName: 'Testing / QA',
    category: 'Backend & Frameworks',
    version: '2026 Ed.',
    level: 'Fresher → Senior',
    accentColor: 'var(--chart-6)',
    summary: 'Testing Pyramid vs Trophy, EP/BVA, Mocks/Stubs/Fakes & Testcontainers, Playwright vs Cypress vs Selenium 4, Pact contracts, k6 load/soak tests, Bug Lifecycle & CI gates.'
  },
  {
    id: 'cybersecurity-appsec',
    name: 'Cybersecurity, AppSec & Auth',
    shortName: 'AppSec / Auth',
    category: 'Backend & Frameworks',
    version: 'OWASP / OAuth 2.1',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-5)',
    summary: 'OWASP Top 10 (SQLi/XSS/SSRF/IDOR), OAuth 2.1 PKCE/OIDC/JWT vs Sessions, CSRF/CORS/CSP/HSTS, Argon2id/AES-GCM/TLS 1.3, RBAC/ABAC/ReBAC, Passkeys & Zero Trust.'
  },
  {
    id: 'java',
    name: 'Java 21 LTS',
    shortName: 'Java 21',
    category: 'Languages',
    version: 'Java 21 LTS',
    level: 'Beginner → Mid',
    accentColor: 'var(--chart-1)',
    summary: 'JVM/JIT execution, HashMap internals & treeification, Records, Sealed Classes, and Virtual Threads.'
  },
  {
    id: 'javascript',
    name: 'JavaScript ES2025 & TypeScript',
    shortName: 'JS / TS',
    category: 'Languages',
    version: 'ES2025 / TS 5.8',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-3)',
    summary: 'Scope/TDZ, this & prototypes, Event Loop, async/await & ES2025, TypeScript 5.8 type system, polyfills, DOM, and browser security.'
  },
  {
    id: 'python',
    name: 'Python 3.13',
    shortName: 'Python 3.13',
    category: 'Languages',
    version: 'Python 3.13',
    level: 'Beginner → Mid',
    accentColor: 'var(--chart-4)',
    summary: 'Modern union type hints, structural pattern matching, lazy generators, and clean data pipelines.'
  },
  {
    id: 'cpp',
    name: 'C & C++23',
    shortName: 'C / C++23',
    category: 'Languages',
    version: 'C17 / C++23',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-6)',
    summary: 'Memory layout & pointers, struct padding & macros, vtable/vptr, RAII & Rule of Five, smart pointers, STL internals, move semantics, and concurrency.'
  },
  {
    id: 'go',
    name: 'Go 1.24 Concurrency & Backend',
    shortName: 'Go 1.24',
    category: 'Languages',
    version: 'Go 1.24',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-2)',
    summary: 'Slice headers & nil-interface trap, GMP scheduler, channels/select/worker pools, context/sync/race detector, escape analysis & GC, errors/testing, and net/http shutdown.'
  },
  {
    id: 'rust',
    name: 'Rust 2024 Systems & Concurrency',
    shortName: 'Rust',
    category: 'Languages',
    version: 'Rust 2024 Ed.',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-5)',
    summary: 'Ownership/Borrowing/Lifetimes, &str vs String, Option/Result & thiserror/anyhow, Traits/Orphan Rule/Monomorphization vs dyn Trait, Rc/Arc/Weak/RefCell/Mutex, Send/Sync, Async/Tokio, Pin & unsafe.'
  },
  {
    id: 'csharp-dotnet',
    name: 'C# 13 & .NET 9 Platform',
    shortName: 'C# / .NET 9',
    category: 'Languages',
    version: 'C# 13 / .NET 9',
    level: 'Beginner → Senior',
    accentColor: 'var(--chart-3)',
    summary: 'CLR/NativeAOT, struct vs class vs record, Span<T> & Generational GC (LOH), LINQ IEnumerable vs IQueryable, reified generics, Task vs ValueTask, ASP.NET Core DI/middleware/HttpClientFactory & EF Core 9.'
  }
];

export const TRACK_CATEGORIES: TrackCategory[] = [
  'B.Tech & MCA Core',
  'Backend & Frameworks',
  'Languages'
];

export function getTrack(id: string): Track | undefined {
  return TRACKS.find((t) => t.id === id);
}
