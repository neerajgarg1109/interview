export interface RoadmapTask {
  id: string;
  label: string;
  href: string;
  kind: 'Lesson' | 'Interview' | 'Quiz' | 'Playground';
}

export interface RoadmapWeek {
  week: string;
  focus: string;
  tasks: RoadmapTask[];
}

export interface Roadmap {
  id: string;
  title: string;
  subtitle: string;
  weeks: RoadmapWeek[];
}

export const ROADMAPS: Roadmap[] = [
  {
    id: 'btech-mca-core',
    title: 'B.Tech / MCA Core CS Sprint (4 Weeks)',
    subtitle: 'Covers DBMS, OS, Computer Networks, Compiler Design, and DAA with visualizers & exam MCQs.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'DBMS & SQL Foundations',
        tasks: [
          { id: 'bm-1', label: 'Transactions, ACID & Isolation Levels', href: '/tutorials/dbms/transactions-acid', kind: 'Lesson' },
          { id: 'bm-2', label: 'Normalization from 1NF to BCNF', href: '/tutorials/dbms/normalization-bcnf', kind: 'Lesson' },
          { id: 'bm-3', label: 'Run a LEFT JOIN anti-join in SQL Playground', href: '/playground?preset=sql-anti-join', kind: 'Playground' },
          { id: 'bm-4', label: 'Drill DBMS Interview Flashcards', href: '/interview?track=dbms', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Operating Systems Internals',
        tasks: [
          { id: 'bm-5', label: 'Compare FCFS, SJF & Round Robin in CPU Scheduler', href: '/tutorials/os/process-scheduling', kind: 'Lesson' },
          { id: 'bm-6', label: 'Deadlocks, Coffman Conditions & Banker’s Algorithm', href: '/tutorials/os/deadlocks-bankers', kind: 'Lesson' },
          { id: 'bm-7', label: 'Virtual Memory, Paging & Thrashing', href: '/tutorials/os/virtual-memory-paging', kind: 'Lesson' }
        ]
      },
      {
        week: 'Week 3',
        focus: 'Computer Networks & Compiler Design',
        tasks: [
          { id: 'bm-8', label: 'OSI vs TCP/IP & Packet Encapsulation', href: '/tutorials/cn/osi-vs-tcp-ip', kind: 'Lesson' },
          { id: 'bm-9', label: 'TCP 3-Way Handshake & Subnetting (CIDR)', href: '/tutorials/cn/subnetting-cidr', kind: 'Lesson' },
          { id: 'bm-10', label: 'Compilation Phases & LL(1) Parsing', href: '/tutorials/compiler-design/ll1-parsing-first-follow', kind: 'Lesson' }
        ]
      },
      {
        week: 'Week 4',
        focus: 'DAA & Timed Verification',
        tasks: [
          { id: 'bm-11', label: 'Master Theorem & Asymptotic Complexity', href: '/tutorials/daa/asymptotic-analysis', kind: 'Lesson' },
          { id: 'bm-12', label: 'Dynamic Programming vs Greedy Choices', href: '/tutorials/daa/dynamic-programming', kind: 'Lesson' },
          { id: 'bm-13', label: 'Run Dijkstra’s Algorithm in the JS Playground', href: '/playground?preset=js-dijkstra', kind: 'Playground' },
          { id: 'bm-14', label: 'Take a full mixed MCQ Quiz', href: '/quiz', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'spring-java-backend',
    title: 'Java 21 & Spring Boot 3.4 Mastery Path',
    subtitle: 'Complete Core Java 21 fresher-to-senior prep plus modern Spring Boot 3.4 production architecture.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Core Java Fundamentals, OOP & Strings',
        tasks: [
          { id: 'sj-1', label: 'JVM, JRE & JDK with Tiered JIT', href: '/tutorials/java/jvm-jre-jdk', kind: 'Lesson' },
          { id: 'sj-1b', label: 'OOP Pillars, Abstract vs Interface & SOLID', href: '/tutorials/java/oops-pillars-design', kind: 'Lesson' },
          { id: 'sj-1c', label: 'Strings, Immutability, Pool & Compact Strings', href: '/tutorials/java/strings-immutability-pool', kind: 'Lesson' },
          { id: 'sj-1d', label: 'Drill 28 Core Java Interview Flashcards', href: '/interview/java', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Collections, Streams, Concurrency & Java 21',
        tasks: [
          { id: 'sj-2a', label: 'Exceptions, Collections & ConcurrentHashMap', href: '/tutorials/java/exceptions-collections-guide', kind: 'Lesson' },
          { id: 'sj-2', label: 'Simulate Collisions in HashMap Internals', href: '/tutorials/java/hashmap-internals', kind: 'Lesson' },
          { id: 'sj-2b', label: 'Java 8–21 Streams, Multithreading & GC', href: '/tutorials/java/java-8-to-21-streams-concurrency', kind: 'Lesson' },
          { id: 'sj-3', label: 'Records, Sealed Types & Virtual Threads', href: '/tutorials/java/virtual-threads-records', kind: 'Lesson' },
          { id: 'sj-3b', label: 'Pass the 20-Question Java MCQ Sprint', href: '/quiz', kind: 'Quiz' }
        ]
      },
      {
        week: 'Week 3',
        focus: 'Spring Boot 3.4 Production & Microservices',
        tasks: [
          { id: 'sj-4', label: 'IoC Container, Bean Lifecycle & Constructor DI', href: '/tutorials/spring-boot/ioc-di-lifecycle', kind: 'Lesson' },
          { id: 'sj-4b', label: 'Auto-Configuration, Profiles, Actuator & Virtual Threads', href: '/tutorials/spring-boot/auto-config-profiles-actuator', kind: 'Lesson' },
          { id: 'sj-5', label: 'REST APIs, Spring Data JPA & N+1 Prevention', href: '/tutorials/spring-boot/rest-api-jpa', kind: 'Lesson' },
          { id: 'sj-5b', label: '@Transactional Proxy Traps, Caching & AOP', href: '/tutorials/spring-boot/transactions-caching-aop', kind: 'Lesson' },
          { id: 'sj-6', label: 'Stateless JWT Security & Slice Testing', href: '/tutorials/spring-boot/security-jwt-testing', kind: 'Lesson' },
          { id: 'sj-6b', label: 'Modern Microservices: Resilience4j, Gateway & Tracing', href: '/tutorials/spring-boot/microservices-resilience-observability', kind: 'Lesson' },
          { id: 'sj-7', label: 'Drill 26 Spring Boot Interview Flashcards', href: '/interview/spring-boot', kind: 'Interview' },
          { id: 'sj-8', label: 'Pass the 20-Question Spring Boot MCQ Sprint', href: '/quiz', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'python-313-mastery',
    title: 'Python 3.13 Mastery Plan (2 Weeks)',
    subtitle: 'Covers memory internals, dicts/collections, decorators, OOP/dataclasses, GIL/free-threading, asyncio, and coding traps.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Internals, Data Structures & Decorators',
        tasks: [
          { id: 'py-1', label: 'Python Fundamentals, Memory Model & Copy Semantics', href: '/tutorials/python/python-fundamentals-memory', kind: 'Lesson' },
          { id: 'py-2', label: 'Data Structures, Comprehensions & collections', href: '/tutorials/python/data-structures-comprehensions', kind: 'Lesson' },
          { id: 'py-3', label: 'Functions, Mutable Defaults, Closures & Decorators', href: '/tutorials/python/functions-decorators-closures', kind: 'Lesson' },
          { id: 'py-4', label: 'Practice Python Interview Flashcards (28 Qs)', href: '/interview/python', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'OOP, Modern 3.13, Concurrency & Coding',
        tasks: [
          { id: 'py-5', label: 'OOP, Dunder Methods, MRO & Dataclasses', href: '/tutorials/python/oops-dunder-dataclasses', kind: 'Lesson' },
          { id: 'py-6', label: 'Type Hints, Match-Case & Lazy Generators', href: '/tutorials/python/modern-python-313', kind: 'Lesson' },
          { id: 'py-7', label: 'GIL, Python 3.13 Free-Threading, asyncio & Coding', href: '/tutorials/python/concurrency-gil-asyncio-coding', kind: 'Lesson' },
          { id: 'py-8', label: 'Pass the 20-Question Python MCQ Sprint', href: '/quiz', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'sql-dbms-mastery',
    title: 'SQL & DBMS Mastery Plan (2 Weeks)',
    subtitle: 'Covers ER/keys, BCNF, joins, window functions, interview SQL queries, MVCC, 2PL, and EXPLAIN tuning.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'SQL Foundations, Schema & Joins',
        tasks: [
          { id: 'db-1', label: 'SQL Commands, Execution Order & NULL Traps', href: '/tutorials/dbms/sql-commands-query-order', kind: 'Lesson' },
          { id: 'db-2', label: 'ER Model, Keys & Referential Integrity', href: '/tutorials/dbms/er-model-keys-constraints', kind: 'Lesson' },
          { id: 'db-3', label: 'Normalization: 1NF to BCNF', href: '/tutorials/dbms/normalization-bcnf', kind: 'Lesson' },
          { id: 'db-4', label: 'SQL Joins Explorer & B+Tree Indexing', href: '/tutorials/dbms/sql-joins-indexing', kind: 'Lesson' },
          { id: 'db-5', label: 'Run GROUP BY & Anti-Join Queries Live', href: '/playground?preset=sql-group-by', kind: 'Playground' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Window Functions, ACID & Query Tuning',
        tasks: [
          { id: 'db-6', label: 'Window Functions, CTEs & Top 5 SQL Queries', href: '/tutorials/dbms/window-functions-ctes-queries', kind: 'Lesson' },
          { id: 'db-7', label: 'Transactions, ACID & Isolation Levels', href: '/tutorials/dbms/transactions-acid', kind: 'Lesson' },
          { id: 'db-8', label: 'MVCC, Strict 2PL & EXPLAIN ANALYZE Tuning', href: '/tutorials/dbms/concurrency-locking-query-tuning', kind: 'Lesson' },
          { id: 'db-9', label: 'Drill 28 SQL & DBMS Flashcards', href: '/interview/dbms', kind: 'Interview' },
          { id: 'db-10', label: 'Pass the 20-Question DBMS MCQ Sprint', href: '/quiz', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'js-ts-mastery',
    title: 'JavaScript ES2025 & TypeScript Mastery Plan (2 Weeks)',
    subtitle: 'Covers scope/TDZ, this/prototypes, Event Loop, async/ES2025, TypeScript 5.8 type system, polyfills, DOM, and browser security.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Core JS Internals, Closures & Event Loop',
        tasks: [
          { id: 'js-1', label: 'Types, Hoisting, Scope & Temporal Dead Zone', href: '/tutorials/javascript/types-hoisting-scope-tdz', kind: 'Lesson' },
          { id: 'js-2', label: 'Functions, this Binding Rules & Prototypes', href: '/tutorials/javascript/functions-this-prototypes', kind: 'Lesson' },
          { id: 'js-3', label: 'Event Loop & Closures Visualizer', href: '/tutorials/javascript/event-loop-closures', kind: 'Lesson' },
          { id: 'js-4', label: 'Run the Event Loop Preset in Playground', href: '/playground?preset=js-event-loop', kind: 'Playground' },
          { id: 'js-5', label: 'Experiment with Closures in Playground', href: '/playground?preset=js-closures', kind: 'Playground' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'ES2025 Async, TypeScript 5.8 & Coding',
        tasks: [
          { id: 'js-6', label: 'Promises, async/await & ES2025 Immutability', href: '/tutorials/javascript/promises-async-await-es2025', kind: 'Lesson' },
          { id: 'js-7', label: 'TypeScript 5.8 Type System & Patterns', href: '/tutorials/javascript/typescript-type-system', kind: 'Lesson' },
          { id: 'js-8', label: 'Polyfills, DOM Events, Security & Memory Leaks', href: '/tutorials/javascript/coding-polyfills-dom-memory', kind: 'Lesson' },
          { id: 'js-9', label: 'Drill 28 JS/TS Interview Flashcards', href: '/interview/javascript', kind: 'Interview' },
          { id: 'js-10', label: 'Pass the 20-Question JS/TS MCQ Sprint', href: '/quiz', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'dsa-mastery',
    title: 'DSA & Algorithms Mastery Plan (2 Weeks)',
    subtitle: 'Complete placement + B.Tech/MCA prep: complexity, sliding window, LRU cache, sorting/backtracking, trees/heaps/tries, graphs/DSU, shortest paths, and DP.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Complexity, Linear Patterns, Hashing & Backtracking',
        tasks: [
          { id: 'dsa-1', label: 'Asymptotic Analysis, Master Theorem & Binary Search', href: '/tutorials/daa/asymptotic-analysis', kind: 'Lesson' },
          { id: 'dsa-2', label: 'Arrays, Two Pointers, Sliding Window & Monotonic Stack', href: '/tutorials/daa/arrays-sliding-window-two-pointers', kind: 'Lesson' },
          { id: 'dsa-3', label: 'Linked Lists, Hashing & O(1) LRU Cache', href: '/tutorials/daa/linked-lists-stacks-queues-hashing', kind: 'Lesson' },
          { id: 'dsa-4', label: 'Sorting, TimSort, QuickSelect & Backtracking', href: '/tutorials/daa/sorting-recursion-backtracking', kind: 'Lesson' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Trees, Graphs, Shortest Paths & Dynamic Programming',
        tasks: [
          { id: 'dsa-5', label: 'Trees, BST Validation, LCA, Heaps & Tries', href: '/tutorials/daa/trees-bst-heaps-tries', kind: 'Lesson' },
          { id: 'dsa-6', label: 'Graphs: BFS/DFS, 3-Color Cycles, Topo Sort & DSU', href: '/tutorials/daa/graphs-bfs-dfs-union-find', kind: 'Lesson' },
          { id: 'dsa-7', label: 'Shortest Paths: Dijkstra vs Bellman-Ford', href: '/tutorials/daa/shortest-paths-dijkstra', kind: 'Lesson' },
          { id: 'dsa-8', label: 'Run Dijkstra’s Algorithm Live in Playground', href: '/playground?preset=js-dijkstra', kind: 'Playground' },
          { id: 'dsa-9', label: 'Dynamic Programming vs Greedy Algorithms', href: '/tutorials/daa/dynamic-programming', kind: 'Lesson' },
          { id: 'dsa-10', label: 'Drill 28 DSA/DAA Interview Flashcards', href: '/interview/daa', kind: 'Interview' },
          { id: 'dsa-11', label: 'Pass the 20-Question DSA/DAA MCQ Sprint', href: '/quiz', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'react-nextjs-mastery',
    title: 'React 19 & Next.js 16 Mastery Plan (2 Weeks)',
    subtitle: 'Full frontend & full-stack interview prep: Fiber, hooks/effects, React 19 Actions & RSC, App Router caching, Server Action security, and Core Web Vitals.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'React Internals, Hooks & React 19 APIs',
        tasks: [
          { id: 'rn-1', label: 'React Rendering, Fiber Reconciliation & Concurrent UI', href: '/tutorials/react-nextjs/rendering-fiber-reconciliation', kind: 'Lesson' },
          { id: 'rn-2', label: 'Hooks Deep Dive: State, Effects & Race Conditions', href: '/tutorials/react-nextjs/hooks-state-effects-traps', kind: 'Lesson' },
          { id: 'rn-3', label: 'React 19 Actions, use(), Optimistic UI & RSC', href: '/tutorials/react-nextjs/react-19-actions-forms-rsc', kind: 'Lesson' },
          { id: 'rn-4', label: 'Drill 28 React & Next.js Interview Flashcards', href: '/interview/react-nextjs', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Next.js 16 App Router, Performance & Verification',
        tasks: [
          { id: 'rn-5', label: 'Next.js 16 App Router, Caching & Server Actions Security', href: '/tutorials/react-nextjs/nextjs-app-router-caching', kind: 'Lesson' },
          { id: 'rn-6', label: 'Frontend Performance, State Management & Core Web Vitals', href: '/tutorials/react-nextjs/performance-accessibility-patterns', kind: 'Lesson' },
          { id: 'rn-7', label: 'Pass the 20-Question React/Next.js MCQ Sprint', href: '/quiz/react-nextjs', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'system-design-mastery',
    title: 'System Design (HLD & LLD) Mastery Plan (2 Weeks)',
    subtitle: 'SDE-2 & senior interview prep: estimation, sharding, consistent hashing, CAP/PACELC, Kafka/outbox, rate limiting, top 5 HLD case studies, SOLID, and Design Patterns.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'HLD Core Building Blocks & Distributed Data',
        tasks: [
          { id: 'sd-1', label: 'HLD Framework, Capacity Estimation & Scaling', href: '/tutorials/system-design/hld-framework-estimation-scaling', kind: 'Lesson' },
          { id: 'sd-2', label: 'Databases: Replication, Sharding, Consistent Hashing & CAP', href: '/tutorials/system-design/databases-sharding-replication-cap', kind: 'Lesson' },
          { id: 'sd-3', label: 'Caching, Queues, Outbox Pattern & Rate Limiting', href: '/tutorials/system-design/caching-queues-rate-limiting', kind: 'Lesson' },
          { id: 'sd-4', label: 'Drill 28 System Design Interview Flashcards', href: '/interview/system-design', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Case Studies, LLD/SOLID & Timed Verification',
        tasks: [
          { id: 'sd-5', label: 'Top 5 Classic HLD Case Studies (URL, Feed, Chat, Tickets)', href: '/tutorials/system-design/classic-hld-case-studies', kind: 'Lesson' },
          { id: 'sd-6', label: 'Low-Level Design: SOLID, Patterns & Machine Coding', href: '/tutorials/system-design/lld-solid-design-patterns', kind: 'Lesson' },
          { id: 'sd-7', label: 'Pass the 20-Question System Design MCQ Sprint', href: '/quiz/system-design', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'devops-mastery',
    title: 'Docker, Kubernetes & DevOps Mastery Plan (2 Weeks)',
    subtitle: 'Cloud-native & SRE prep: Docker internals, Kubernetes architecture & debugging, CI/CD, GitOps, Expand & Contract migrations, Terraform, Linux, and SLOs.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Containers, Kubernetes Architecture & Debugging',
        tasks: [
          { id: 'do-1', label: 'Docker Deep Dive: Multi-Stage Builds & Networking', href: '/tutorials/devops/docker-containers-images-networking', kind: 'Lesson' },
          { id: 'do-2', label: 'Kubernetes Architecture, Workloads & Services', href: '/tutorials/devops/kubernetes-architecture-workloads', kind: 'Lesson' },
          { id: 'do-3', label: 'K8s Probes, Autoscaling & CrashLoopBackOff Debugging', href: '/tutorials/devops/k8s-probes-scaling-troubleshooting', kind: 'Lesson' },
          { id: 'do-4', label: 'Drill 28 Docker, K8s & DevOps Flashcards', href: '/interview/devops', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'CI/CD, GitOps, Terraform IaC & SRE',
        tasks: [
          { id: 'do-5', label: 'CI/CD Pipelines, GitOps & Zero-Downtime Deploys', href: '/tutorials/devops/cicd-gitops-deployment-strategies', kind: 'Lesson' },
          { id: 'do-6', label: 'Terraform IaC, Linux Ops & SRE Observability', href: '/tutorials/devops/iac-terraform-linux-observability', kind: 'Lesson' },
          { id: 'do-7', label: 'Pass the 20-Question DevOps & K8s MCQ Sprint', href: '/quiz/devops', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'os-mastery',
    title: 'Operating Systems Mastery Plan (2 Weeks)',
    subtitle: 'Complete B.Tech/MCA, GATE & interview prep: processes/threads/IPC, CPU scheduling, synchronization, deadlocks, paging/TLB, disk, inodes, and RAID.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Processes, Scheduling & Concurrency Sync',
        tasks: [
          { id: 'os-1', label: 'Processes, Threads, Context Switching & IPC', href: '/tutorials/os/processes-threads-context-switch', kind: 'Lesson' },
          { id: 'os-2', label: 'CPU Process Scheduling & Live Gantt Charts', href: '/tutorials/os/process-scheduling', kind: 'Lesson' },
          { id: 'os-3', label: 'Process Sync: Mutex, Semaphores, Monitors & Classics', href: '/tutorials/os/process-sync-mutex-semaphores', kind: 'Lesson' },
          { id: 'os-4', label: 'Drill 28 Operating Systems Interview Flashcards', href: '/interview/os', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Deadlocks, Virtual Memory, Storage & Verification',
        tasks: [
          { id: 'os-5', label: 'Deadlocks, Coffman Conditions & Banker’s Algorithm', href: '/tutorials/os/deadlocks-bankers', kind: 'Lesson' },
          { id: 'os-6', label: 'Virtual Memory, Paging, TLB & Thrashing', href: '/tutorials/os/virtual-memory-paging', kind: 'Lesson' },
          { id: 'os-7', label: 'Memory Allocation, File Systems, Disk Scheduling & RAID', href: '/tutorials/os/memory-allocation-disk-filesystems', kind: 'Lesson' },
          { id: 'os-8', label: 'Pass the 20-Question OS MCQ Sprint', href: '/quiz/os', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'cn-mastery',
    title: 'Computer Networks Mastery Plan (2 Weeks)',
    subtitle: 'Full B.Tech/MCA, GATE & backend interview prep: OSI/TCP-IP, ARP/switching/routing, CIDR, TCP handshake, DNS/HTTP/3/TLS 1.3, flow/congestion control, DHCP, NAT, and IPv6.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Layers, Switching, Routing & Subnetting',
        tasks: [
          { id: 'cn-1', label: 'OSI vs TCP/IP & Encapsulation', href: '/tutorials/cn/osi-vs-tcp-ip', kind: 'Lesson' },
          { id: 'cn-2', label: 'Data Link Layer, ARP, Switching & Routing (OSPF vs BGP)', href: '/tutorials/cn/data-link-arp-switching-routing', kind: 'Lesson' },
          { id: 'cn-3', label: 'CIDR Subnetting Made Fast', href: '/tutorials/cn/subnetting-cidr', kind: 'Lesson' },
          { id: 'cn-4', label: 'Drill 28 Computer Networks Interview Flashcards', href: '/interview/cn', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'TCP, DNS/HTTP/3, TLS 1.3, NAT & Verification',
        tasks: [
          { id: 'cn-5', label: 'TCP 3-Way Handshake, Flow & Congestion Control', href: '/tutorials/cn/tcp-three-way-handshake', kind: 'Lesson' },
          { id: 'cn-6', label: 'Type a URL: DNS, HTTP/1.1 → HTTP/3 & TLS 1.3', href: '/tutorials/cn/dns-http-https-tls', kind: 'Lesson' },
          { id: 'cn-7', label: 'Flow Control, Congestion Control, DHCP, NAT & IPv6', href: '/tutorials/cn/nat-dhcp-congestion-security', kind: 'Lesson' },
          { id: 'cn-8', label: 'Pass the 20-Question Computer Networks MCQ Sprint', href: '/quiz/cn', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'compiler-design-mastery',
    title: 'Compiler Design Mastery Plan (2 Weeks)',
    subtitle: 'Full B.Tech/MCA & GATE CS prep: phases, Regex→NFA→DFA, symbol tables, FIRST/FOLLOW & LL(1), LR/SLR/LALR/CLR, SDT, IR/SSA, optimizations, and register allocation.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Lexing, Grammars & Top-Down Parsing',
        tasks: [
          { id: 'cd-1', label: 'Phases of a Compiler & Intermediate Code', href: '/tutorials/compiler-design/compilation-phases', kind: 'Lesson' },
          { id: 'cd-2', label: 'Lexical Analysis, Regex → NFA → DFA & Symbol Tables', href: '/tutorials/compiler-design/lexical-analysis-nfa-dfa', kind: 'Lesson' },
          { id: 'cd-3', label: 'LL(1) Parsing, FIRST/FOLLOW & Left Recursion', href: '/tutorials/compiler-design/ll1-parsing-first-follow', kind: 'Lesson' },
          { id: 'cd-4', label: 'Drill 28 Compiler Design Interview Flashcards', href: '/interview/compiler-design', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'LR Bottom-Up Parsing, SDT, IR/SSA & Verification',
        tasks: [
          { id: 'cd-5', label: 'LR Parsing, Conflicts, SDT & Semantic Analysis', href: '/tutorials/compiler-design/lr-parsing-sdt-semantic', kind: 'Lesson' },
          { id: 'cd-6', label: 'IR, SSA Phi Nodes, Optimizations & Code Generation', href: '/tutorials/compiler-design/ir-ssa-optimization-codegen', kind: 'Lesson' },
          { id: 'cd-7', label: 'Pass the 20-Question Compiler Design MCQ Sprint', href: '/quiz/compiler-design', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'cpp-mastery',
    title: 'C & C++23 Mastery Plan (2 Weeks)',
    subtitle: 'Campus placement, GATE & systems interview prep: memory layout, pointers, struct padding, vtable/RAII, Rule of Five, smart pointers, STL, move semantics, and threads.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Memory Layout, C Essentials & C++ OOP Internals',
        tasks: [
          { id: 'cpp-1', label: 'C/C++ Memory Layout, Pointers, References & UB', href: '/tutorials/cpp/pointers-memory-layout-ub', kind: 'Lesson' },
          { id: 'cpp-2', label: 'C Essentials: Storage Classes, Struct Padding & Macros', href: '/tutorials/cpp/c-language-storage-strings-structs', kind: 'Lesson' },
          { id: 'cpp-3', label: 'C++ OOP, vtable Internals, Virtual Destructors & Rule of 5', href: '/tutorials/cpp/cpp-oop-vtable-rule-of-five', kind: 'Lesson' },
          { id: 'cpp-4', label: 'Drill 28 C & C++23 Interview Flashcards', href: '/interview/cpp', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Smart Pointers, STL, Modern C++23 & Verification',
        tasks: [
          { id: 'cpp-5', label: 'Smart Pointers, Templates & STL Container Internals', href: '/tutorials/cpp/smart-pointers-templates-stl', kind: 'Lesson' },
          { id: 'cpp-6', label: 'Modern C++20/23: Move Semantics, Views & Concurrency', href: '/tutorials/cpp/modern-cpp20-23-concurrency', kind: 'Lesson' },
          { id: 'cpp-7', label: 'Pass the 20-Question C/C++ MCQ Sprint', href: '/quiz/cpp', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'ai-llm-mastery',
    title: 'AI / LLM Engineering & RAG Mastery Plan (2 Weeks)',
    subtitle: 'Modern AI engineer interview prep: tokens/attention, KV cache, structured outputs, hybrid RAG (HNSW/BM25/RRF/rerank), tool calling, MCP, evals, LoRA, and security.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'LLM Internals, Prompting & Production RAG',
        tasks: [
          { id: 'ai-1', label: 'LLM Internals: Tokenization, Self-Attention & KV Cache', href: '/tutorials/ai-llm/transformers-tokens-attention', kind: 'Lesson' },
          { id: 'ai-2', label: 'Prompt Engineering, Structured Outputs & Context Eng.', href: '/tutorials/ai-llm/prompt-engineering-structured-outputs', kind: 'Lesson' },
          { id: 'ai-3', label: 'Production RAG: Chunking, HNSW, Hybrid Search & Rerank', href: '/tutorials/ai-llm/embeddings-vector-db-rag', kind: 'Lesson' },
          { id: 'ai-4', label: 'Drill 28 AI/LLM & RAG Interview Flashcards', href: '/interview/ai-llm', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Agents/MCP, Evals, Fine-Tuning & Security',
        tasks: [
          { id: 'ai-5', label: 'AI Agents, Tool Calling, Memory & MCP', href: '/tutorials/ai-llm/agents-tool-calling-mcp', kind: 'Lesson' },
          { id: 'ai-6', label: 'LLM Evals, Fine-Tuning (LoRA/DPO), Security & Cost', href: '/tutorials/ai-llm/evals-fine-tuning-security-cost', kind: 'Lesson' },
          { id: 'ai-7', label: 'Pass the 20-Question AI/LLM & RAG MCQ Sprint', href: '/quiz/ai-llm', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'aws-mastery',
    title: 'AWS Cloud Fundamentals Mastery Plan (2 Weeks)',
    subtitle: 'Cloud architect & backend interview prep: IAM/VPC security, EC2/Lambda/Fargate/ALB, S3/RDS/DynamoDB, SQS/SNS/EventBridge/Step Functions, KMS, Route 53, DR, and Well-Architected pillars.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Core Security, VPC, Compute & Storage',
        tasks: [
          { id: 'aws-1', label: 'AWS Core: IAM, Shared Responsibility & VPC Networking', href: '/tutorials/aws/iam-vpc-networking-security', kind: 'Lesson' },
          { id: 'aws-2', label: 'AWS Compute: EC2, Lambda, ECS Fargate, EKS & Load Balancers', href: '/tutorials/aws/compute-ec2-lambda-ecs-alb', kind: 'Lesson' },
          { id: 'aws-3', label: 'AWS Storage & Databases: S3, EBS, EFS, RDS, Aurora & DynamoDB', href: '/tutorials/aws/storage-s3-ebs-efs-databases', kind: 'Lesson' },
          { id: 'aws-4', label: 'Drill 28 AWS Cloud Interview Flashcards', href: '/interview/aws', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Event-Driven Systems, Observability & DR',
        tasks: [
          { id: 'aws-5', label: 'Event-Driven AWS: SQS, SNS, EventBridge, Step Functions & Kinesis', href: '/tutorials/aws/messaging-event-driven-serverless', kind: 'Lesson' },
          { id: 'aws-6', label: 'Observability, KMS, Route 53, DR Strategies & Well-Architected', href: '/tutorials/aws/observability-cost-reliability-well-architected', kind: 'Lesson' },
          { id: 'aws-7', label: 'Pass the 20-Question AWS Cloud MCQ Sprint', href: '/quiz/aws', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'git-linux-mastery',
    title: 'Git & Linux Mastery Plan (2 Weeks)',
    subtitle: 'Essential developer & SRE toolkit: Git object internals, merge vs rebase, reflog/bisect, inodes, permissions, signals, grep/awk/sed, ss/dig/curl, and bash troubleshooting.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Git Internals, Workflows & Safe Recovery',
        tasks: [
          { id: 'gl-1', label: 'Git Internals, Branching Strategies & Merge vs Rebase', href: '/tutorials/git-linux/git-internals-branching-rebase', kind: 'Lesson' },
          { id: 'gl-2', label: 'Git Undo, Recovery, Reflog, Bisect & Team Workflows', href: '/tutorials/git-linux/git-undo-recovery-workflows', kind: 'Lesson' },
          { id: 'gl-3', label: 'Linux Core: Inodes, Permissions, Processes & Signals', href: '/tutorials/git-linux/linux-filesystem-permissions-processes', kind: 'Lesson' },
          { id: 'gl-4', label: 'Drill 28 Git & Linux Interview Flashcards', href: '/interview/git-linux', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'CLI Pipelines, Networking & Incident Playbooks',
        tasks: [
          { id: 'gl-5', label: 'Linux Pipes, Text Processing & Networking Diagnostics', href: '/tutorials/git-linux/linux-networking-pipes-text-tools', kind: 'Lesson' },
          { id: 'gl-6', label: 'Production Shell Scripting, Load Average & SRE Playbooks', href: '/tutorials/git-linux/shell-scripting-troubleshooting-scenarios', kind: 'Lesson' },
          { id: 'gl-7', label: 'Pass the 20-Question Git & Linux MCQ Sprint', href: '/quiz/git-linux', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'go-mastery',
    title: 'Go 1.24 Concurrency & Backend Mastery (2 Weeks)',
    subtitle: 'Backend Go interview prep: slice/map internals, typed-nil interface trap, GMP scheduler, channels/worker pools, context/sync/-race, GC/GOMEMLIMIT, testing, and net/http shutdown.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Core Types, GMP Concurrency & Sync',
        tasks: [
          { id: 'go-1', label: 'Go Core: Slices, Maps, Structs & Nil-Interface Trap', href: '/tutorials/go/slices-maps-structs-interfaces', kind: 'Lesson' },
          { id: 'go-2', label: 'Concurrency: GMP Scheduler, Channels & Worker Pools', href: '/tutorials/go/goroutines-channels-select-patterns', kind: 'Lesson' },
          { id: 'go-3', label: 'Context, Sync Primitives, Race Detector & GC', href: '/tutorials/go/context-sync-races-memory', kind: 'Lesson' },
          { id: 'go-4', label: 'Drill 28 Go 1.24 Interview Flashcards', href: '/interview/go', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Idioms, Testing & Production HTTP',
        tasks: [
          { id: 'go-5', label: 'Error Wrapping, Table-Driven Tests, Generics & Go 1.24', href: '/tutorials/go/errors-testing-generics-stdlib', kind: 'Lesson' },
          { id: 'go-6', label: 'Production HTTP Services, Shutdown, slog & pprof', href: '/tutorials/go/http-servers-graceful-shutdown-production', kind: 'Lesson' },
          { id: 'go-7', label: 'Pass the 20-Question Go 1.24 MCQ Sprint', href: '/quiz/go', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'postgresql-mastery',
    title: 'PostgreSQL Internals & Query Tuning (2 Weeks)',
    subtitle: 'Senior backend & DBA prep: MVCC/autovacuum/WAL/wraparound, B-Tree/GIN/GiST/BRIN & HOT updates, EXPLAIN (ANALYZE, BUFFERS), SKIP LOCKED, zero-downtime DDL, PgBouncer & pgvector.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Storage Engine, Indexes & Query Plans',
        tasks: [
          { id: 'pg-1', label: 'PostgreSQL Internals: MVCC, Tuples, Autovacuum & WAL', href: '/tutorials/postgresql/mvcc-vacuum-wal-internals', kind: 'Lesson' },
          { id: 'pg-2', label: 'Indexes Deep Dive: B-Tree, GIN, GiST, BRIN, Partial & HOT', href: '/tutorials/postgresql/indexes-btree-gin-gist-brin', kind: 'Lesson' },
          { id: 'pg-3', label: 'Query Tuning: EXPLAIN (ANALYZE, BUFFERS) & Keyset Pagination', href: '/tutorials/postgresql/explain-analyze-query-tuning', kind: 'Lesson' },
          { id: 'pg-4', label: 'Drill 28 PostgreSQL Interview Flashcards', href: '/interview/postgresql', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Concurrency, Zero-Downtime Ops & Scaling',
        tasks: [
          { id: 'pg-5', label: 'Transactions, Locks, Zero-Downtime DDL & PgBouncer', href: '/tutorials/postgresql/locks-isolation-deadlocks-pooling', kind: 'Lesson' },
          { id: 'pg-6', label: 'Scaling: Partitioning, Replication, JSONB & pgvector', href: '/tutorials/postgresql/partitioning-replication-jsonb-pgvector', kind: 'Lesson' },
          { id: 'pg-7', label: 'Pass the 20-Question PostgreSQL MCQ Sprint', href: '/quiz/postgresql', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'data-science-ml-mastery',
    title: 'Data Science & ML Foundations (2 Weeks)',
    subtitle: 'Applied ML & DS interview prep: Bayes/A/B testing/SRM, data leakage & CV splits, Lasso/Ridge & bias-variance, Random Forest vs XGBoost, PCA/DBSCAN, PR-AUC, LayerNorm & MLOps drift.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Stats, Validation & Classical ML Models',
        tasks: [
          { id: 'ds-1', label: 'Statistics, Probability & A/B Testing for ML Interviews', href: '/tutorials/data-science-ml/statistics-probability-ab-testing', kind: 'Lesson' },
          { id: 'ds-2', label: 'Data Pipelines, Feature Engineering & Data Leakage', href: '/tutorials/data-science-ml/feature-engineering-leakage-validation', kind: 'Lesson' },
          { id: 'ds-3', label: 'Linear Models, Logistic Reg, Regularization & Bias-Variance', href: '/tutorials/data-science-ml/linear-models-regularization-bias-variance', kind: 'Lesson' },
          { id: 'ds-4', label: 'Drill 28 Data Science & ML Interview Flashcards', href: '/interview/data-science-ml', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Ensembles, Unsupervised, Metrics & MLOps',
        tasks: [
          { id: 'ds-5', label: 'Trees, Ensembles (RF vs XGBoost), Clustering & PCA', href: '/tutorials/data-science-ml/trees-ensembles-clustering-pca', kind: 'Lesson' },
          { id: 'ds-6', label: 'Evaluation Metrics, Deep Learning & MLOps Drift Monitoring', href: '/tutorials/data-science-ml/metrics-deep-learning-mlops-drift', kind: 'Lesson' },
          { id: 'ds-7', label: 'Pass the 20-Question Data Science & ML MCQ Sprint', href: '/quiz/data-science-ml', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'nodejs-apis-mastery',
    title: 'Node.js, Express & REST/GraphQL APIs (2 Weeks)',
    subtitle: 'Full-stack & backend API prep: libuv Event Loop & Streams, Express 5 async errors & Zod, REST idempotency/ETags, GraphQL DataLoader, worker_threads, Pino, CORS & webhooks.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Node Internals, Express 5 & REST Design',
        tasks: [
          { id: 'node-1', label: 'Node.js Internals: Event Loop, libuv Phases & Streams', href: '/tutorials/nodejs-apis/node-event-loop-libuv-streams', kind: 'Lesson' },
          { id: 'node-2', label: 'Express 5, Middleware Pipeline, Validation & Shutdown', href: '/tutorials/nodejs-apis/express-middleware-error-handling', kind: 'Lesson' },
          { id: 'node-3', label: 'REST API Design: Status Codes, Idempotency & ETags', href: '/tutorials/nodejs-apis/rest-api-design-pagination-idempotency', kind: 'Lesson' },
          { id: 'node-4', label: 'Drill 28 Node.js & API Interview Flashcards', href: '/interview/nodejs-apis', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'GraphQL, Scaling & Production Security',
        tasks: [
          { id: 'node-5', label: 'GraphQL Deep Dive: REST vs GraphQL vs tRPC & DataLoader', href: '/tutorials/nodejs-apis/graphql-federation-n-plus-one-dataloader', kind: 'Lesson' },
          { id: 'node-6', label: 'Scaling Node.js: Worker Threads, Lag, Profiling & Pino', href: '/tutorials/nodejs-apis/scaling-worker-threads-observability-security', kind: 'Lesson' },
          { id: 'node-7', label: 'Pass the 20-Question Node.js & APIs MCQ Sprint', href: '/quiz/nodejs-apis', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'mongodb-redis-nosql-mastery',
    title: 'MongoDB, Redis & NoSQL Databases (2 Weeks)',
    subtitle: 'Backend & system design prep: CAP/PACELC, MongoDB schema patterns, ESR indexing & aggregations, Redis data structures, RDB/AOF, Lua distributed locks, Streams & Cluster slots.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'NoSQL Trade-offs & MongoDB Mastery',
        tasks: [
          { id: 'nosql-1', label: 'NoSQL Families, SQL vs NoSQL & CAP / PACELC', href: '/tutorials/mongodb-redis-nosql/nosql-models-sql-vs-nosql-cap', kind: 'Lesson' },
          { id: 'nosql-2', label: 'MongoDB Schema Design: Embedding vs Referencing', href: '/tutorials/mongodb-redis-nosql/mongodb-schema-design-embedding-referencing', kind: 'Lesson' },
          { id: 'nosql-3', label: 'MongoDB Indexing (ESR Rule), Aggregation & ACID', href: '/tutorials/mongodb-redis-nosql/mongodb-indexing-aggregation-transactions', kind: 'Lesson' },
          { id: 'nosql-4', label: 'Drill 28 MongoDB, Redis & NoSQL Flashcards', href: '/interview/mongodb-redis-nosql', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Redis Internals, Locks & Clustering',
        tasks: [
          { id: 'nosql-5', label: 'Redis Internals: Data Structures, RDB/AOF & Eviction', href: '/tutorials/mongodb-redis-nosql/redis-data-structures-persistence-eviction', kind: 'Lesson' },
          { id: 'nosql-6', label: 'Redis at Scale: Locks, Pub/Sub vs Streams & Cluster', href: '/tutorials/mongodb-redis-nosql/redis-distributed-locks-caching-patterns', kind: 'Lesson' },
          { id: 'nosql-7', label: 'Pass the 20-Question MongoDB/Redis/NoSQL MCQ Sprint', href: '/quiz/mongodb-redis-nosql', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'behavioral-hr-mastery',
    title: 'Behavioral, HR & Managerial Prep (2 Weeks)',
    subtitle: 'Crack every non-coding round: STAR+L story matrix, classic HR questions, Leadership Principles / Bar Raisers, conflict & outage ownership, CTC breakdown, and offer negotiation.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Story Bank, HR Basics & Leadership Signals',
        tasks: [
          { id: 'bh-1', label: 'STAR+L Framework & Reusable 8-Story Interview Bank', href: '/tutorials/behavioral-hr/star-framework-story-bank', kind: 'Lesson' },
          { id: 'bh-2', label: 'Classic HR Questions: Opener, Strengths, Gaps & Why Us', href: '/tutorials/behavioral-hr/classic-hr-tell-me-about-yourself', kind: 'Lesson' },
          { id: 'bh-3', label: 'Product Rounds: Leadership Principles & Bar Raisers', href: '/tutorials/behavioral-hr/leadership-principles-bar-raiser', kind: 'Lesson' },
          { id: 'bh-4', label: 'Drill 28 Behavioral & HR Interview Flashcards', href: '/interview/behavioral-hr', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Situational Scenarios & Offer Negotiation',
        tasks: [
          { id: 'bh-5', label: 'Conflict Resolution, Outages, Ambiguity & Deadlines', href: '/tutorials/behavioral-hr/conflict-failure-ambiguity-scenarios', kind: 'Lesson' },
          { id: 'bh-6', label: 'Compensation, CTC Breakdown, Negotiation & Smart Questions', href: '/tutorials/behavioral-hr/compensation-negotiation-smart-questions', kind: 'Lesson' },
          { id: 'bh-7', label: 'Pass the 20-Question Behavioral & HR MCQ Sprint', href: '/quiz/behavioral-hr', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'testing-qa-mastery',
    title: 'Software Testing, QA & SDET Mastery (2 Weeks)',
    subtitle: 'Full-stack QA & SDET prep: Testing Pyramid/Trophy, EP/BVA, Mocks/Stubs/Fakes & Testcontainers, Playwright vs Cypress vs Selenium 4, Pact contracts, k6 perf tests & CI gates.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'QA Foundations, Unit Testing & E2E Automation',
        tasks: [
          { id: 'qa-1', label: 'Testing Pyramid, EP/BVA & Smoke vs Sanity vs Regression', href: '/tutorials/testing-qa/testing-pyramid-fundamentals-qa', kind: 'Lesson' },
          { id: 'qa-2', label: 'Unit Testing: AAA, Test Doubles (Mock/Stub/Fake) & TDD', href: '/tutorials/testing-qa/unit-testing-mocks-stubs-fakes-tdd', kind: 'Lesson' },
          { id: 'qa-3', label: 'E2E Automation: Playwright vs Cypress vs Selenium 4', href: '/tutorials/testing-qa/e2e-automation-playwright-cypress-selenium', kind: 'Lesson' },
          { id: 'qa-4', label: 'Drill 28 Testing, QA & SDET Interview Flashcards', href: '/interview/testing-qa', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'API, Contracts, Performance & CI Quality Gates',
        tasks: [
          { id: 'qa-5', label: 'API Testing, Pact Contracts & k6 Load/Soak Testing', href: '/tutorials/testing-qa/api-contract-performance-testing', kind: 'Lesson' },
          { id: 'qa-6', label: 'Bug Lifecycle, Severity vs Priority & CI Quality Gates', href: '/tutorials/testing-qa/bug-lifecycle-ci-quality-gates-shift-left', kind: 'Lesson' },
          { id: 'qa-7', label: 'Pass the 20-Question Testing & QA MCQ Sprint', href: '/quiz/testing-qa', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'cybersecurity-appsec-mastery',
    title: 'Cybersecurity, Web AppSec & Auth (2 Weeks)',
    subtitle: 'Full-stack security prep: OWASP Top 10 (SQLi/XSS/SSRF/IDOR), OAuth 2.1 PKCE/OIDC, JWT vs Sessions, CSRF/CORS/CSP/HSTS, Argon2id/AES-GCM/TLS 1.3, Passkeys & Zero Trust.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'OWASP Attacks, Auth & Browser Defenses',
        tasks: [
          { id: 'sec-1', label: 'OWASP Top 10: SQLi, XSS, SSRF, IDOR & Cmd Injection', href: '/tutorials/cybersecurity-appsec/owasp-top-10-sqli-xss-ssrf-idor', kind: 'Lesson' },
          { id: 'sec-2', label: 'Auth Deep Dive: OAuth 2.1, OIDC, PKCE & JWT vs Sessions', href: '/tutorials/cybersecurity-appsec/oauth21-oidc-jwt-vs-sessions', kind: 'Lesson' },
          { id: 'sec-3', label: 'Browser Security: CSRF, CORS, Clickjacking & CSP Headers', href: '/tutorials/cybersecurity-appsec/csrf-cors-security-headers-csp', kind: 'Lesson' },
          { id: 'sec-4', label: 'Drill 28 Cybersecurity & AppSec Flashcards', href: '/interview/cybersecurity-appsec', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Cryptography, AuthZ Models & Supply Chain',
        tasks: [
          { id: 'sec-5', label: 'Applied Crypto: Hashing, Encryption, TLS 1.3 & Timing', href: '/tutorials/cybersecurity-appsec/cryptography-hashing-tls-secrets', kind: 'Lesson' },
          { id: 'sec-6', label: 'RBAC/ABAC/ReBAC, Passkeys, Supply Chain & Zero Trust', href: '/tutorials/cybersecurity-appsec/rbac-abac-supply-chain-zero-trust', kind: 'Lesson' },
          { id: 'sec-7', label: 'Pass the 20-Question Cybersecurity & AppSec MCQ Sprint', href: '/quiz/cybersecurity-appsec', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'aptitude-reasoning-mastery',
    title: 'Aptitude, Puzzles & Logical Reasoning (2 Weeks)',
    subtitle: 'Campus placement & OA prep (TCS NQT, Infosys, Accenture, Product OAs): Numbers/%, Time & Work, Speed/Trains, Alligation, SI/CI, P&C/Probability, Puzzles, Clocks, Calendars & DI.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Quantitative Aptitude Core & Shortcuts',
        tasks: [
          { id: 'apt-1', label: 'Number System, Cyclicity, Percentages & Profit-Loss', href: '/tutorials/aptitude-reasoning/number-system-percentages-profit-loss', kind: 'Lesson' },
          { id: 'apt-2', label: 'Time & Work (LCM), Pipes, Trains, Boats & Avg Speed', href: '/tutorials/aptitude-reasoning/time-work-pipes-speed-distance-trains', kind: 'Lesson' },
          { id: 'apt-3', label: 'Ratios, Mixtures, Alligation, Averages & SI/CI Tricks', href: '/tutorials/aptitude-reasoning/ratio-mixtures-si-ci-averages', kind: 'Lesson' },
          { id: 'apt-4', label: 'Drill 28 Aptitude & Puzzle Interview Flashcards', href: '/interview/aptitude-reasoning', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Combinatorics, Puzzles, Reasoning & DI',
        tasks: [
          { id: 'apt-5', label: 'Permutations, Combinations, Probability & Top 8 Puzzles', href: '/tutorials/aptitude-reasoning/permutation-combination-probability-puzzles', kind: 'Lesson' },
          { id: 'apt-6', label: 'Syllogisms, Seating, Clocks, Calendars & DI Speed Tricks', href: '/tutorials/aptitude-reasoning/logical-reasoning-seating-di-syllogisms', kind: 'Lesson' },
          { id: 'apt-7', label: 'Pass the 20-Question Timed Aptitude MCQ Sprint', href: '/quiz/aptitude-reasoning', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'software-engineering-mastery',
    title: 'Software Engineering & SDLC Mastery (2 Weeks)',
    subtitle: 'B.Tech/MCA exam & engineering leadership prep: SDLC/Agile/Scrum/Kanban, SRS & UML arrows, Cohesion & Coupling, COCOMO, Cyclomatic Complexity, DORA, SCM, CMMI & ISO 25010.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'SDLC Models, Requirements, UML & Design',
        tasks: [
          { id: 'se-1', label: 'SDLC Models: Waterfall, V-Model, Spiral, Agile & Scrum', href: '/tutorials/software-engineering/sdlc-models-waterfall-spiral-agile-scrum', kind: 'Lesson' },
          { id: 'se-2', label: 'Requirements Engineering, IEEE SRS & UML Diagrams', href: '/tutorials/software-engineering/requirements-engineering-srs-feasibility-uml', kind: 'Lesson' },
          { id: 'se-3', label: 'Cohesion, Coupling, Architecture Styles & Tech Debt', href: '/tutorials/software-engineering/software-design-cohesion-coupling-architecture', kind: 'Lesson' },
          { id: 'se-4', label: 'Drill 28 Software Engineering Interview Flashcards', href: '/interview/software-engineering', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Metrics, Maintenance, SCM & Process Quality',
        tasks: [
          { id: 'se-5', label: 'COCOMO, Cyclomatic Complexity, Risk (RMMM) & DORA', href: '/tutorials/software-engineering/estimation-cocomo-metrics-risk-management', kind: 'Lesson' },
          { id: 'se-6', label: 'Maintenance Types, V&V, SCM, CMMI & ISO 25010', href: '/tutorials/software-engineering/maintenance-reengineering-configuration-scm-qa', kind: 'Lesson' },
          { id: 'se-7', label: 'Pass the 20-Question Software Engineering MCQ Sprint', href: '/quiz/software-engineering', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'microservices-kafka-mastery',
    title: 'Microservices & Apache Kafka Mastery (2 Weeks)',
    subtitle: 'Senior backend & event-driven prep: DDD Bounded Contexts, Strangler Fig, Kafka partitions/KRaft/acks=all, Rebalancing/EOS/DLQ, Saga/Outbox/CDC, Circuit Breakers & OTel.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Service Boundaries & Kafka Internals',
        tasks: [
          { id: 'mk-1', label: 'Microservices Boundaries, DDD, API Gateway & Strangler Fig', href: '/tutorials/microservices-kafka/microservices-boundaries-ddd-strangler-fig', kind: 'Lesson' },
          { id: 'mk-2', label: 'Kafka Architecture: Partitions, Producers, ISR & KRaft', href: '/tutorials/microservices-kafka/kafka-architecture-topics-partitions-kraft', kind: 'Lesson' },
          { id: 'mk-3', label: 'Kafka Consumers, Rebalancing, EOS & DLQ Topologies', href: '/tutorials/microservices-kafka/kafka-consumers-groups-delivery-semantics-dlq', kind: 'Lesson' },
          { id: 'mk-4', label: 'Drill 28 Microservices & Kafka Interview Flashcards', href: '/interview/microservices-kafka', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Distributed Consistency, Resilience & Tracing',
        tasks: [
          { id: 'mk-5', label: 'Saga Pattern, Transactional Outbox, CDC, CQRS & ES', href: '/tutorials/microservices-kafka/distributed-transactions-saga-outbox-cqrs', kind: 'Lesson' },
          { id: 'mk-6', label: 'Circuit Breakers, Backoff+Jitter, Schema Registry & OTel', href: '/tutorials/microservices-kafka/resilience-circuit-breaker-observability-otel', kind: 'Lesson' },
          { id: 'mk-7', label: 'Pass the 20-Question Microservices & Kafka MCQ Sprint', href: '/quiz/microservices-kafka', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'html-css-mastery',
    title: 'HTML5, CSS3 & Accessibility Mastery (2 Weeks)',
    subtitle: 'Modern frontend foundations: Semantic HTML, async/defer, WCAG 2.2 AA & ARIA, Cascade/@layer/:where(), Stacking Context, Flexbox/Grid/Subgrid, @container & Core Web Vitals.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Semantic HTML, Accessibility & CSS Fundamentals',
        tasks: [
          { id: 'hc-1', label: 'Semantic HTML5, Script Loading, Forms & Web Storage', href: '/tutorials/html-css/semantic-html5-forms-storage-seo', kind: 'Lesson' },
          { id: 'hc-2', label: 'Web Accessibility (WCAG 2.2), ARIA & Focus Management', href: '/tutorials/html-css/accessibility-wcag-aria-keyboard-focus', kind: 'Lesson' },
          { id: 'hc-3', label: 'Cascade, Specificity, Box Model, Sticky & Stacking Context', href: '/tutorials/html-css/css-cascade-specificity-box-model-positioning', kind: 'Lesson' },
          { id: 'hc-4', label: 'Drill 28 HTML5 & CSS3 Interview Flashcards', href: '/interview/html-css', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Modern Layouts, Motion & Core Web Vitals',
        tasks: [
          { id: 'hc-5', label: 'Flexbox, CSS Grid, Subgrid, @container & Fluid Sizing', href: '/tutorials/html-css/flexbox-css-grid-container-queries-responsive', kind: 'Lesson' },
          { id: 'hc-6', label: 'Rendering Path, GPU Motion, Dark Mode & Core Web Vitals', href: '/tutorials/html-css/css-performance-rendering-animations-cwv', kind: 'Lesson' },
          { id: 'hc-7', label: 'Pass the 20-Question HTML5 & CSS3 MCQ Sprint', href: '/quiz/html-css', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'coa-toc-mastery',
    title: 'COA & Theory of Computation (2 Weeks — GATE Prep)',
    subtitle: 'High-scoring B.Tech/MCA & GATE CS core: CPU/IEEE 754, Pipelining & Hazards, Cache Mapping & AMAT, DMA, DFA/NFA/Pumping Lemma, CFG/NPDA, Decidability, Rice’s Theorem & P vs NP.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Computer Organization & Architecture (COA)',
        tasks: [
          { id: 'ct-1', label: 'CPU Architecture, Addressing Modes, Endianness & IEEE 754', href: '/tutorials/coa-toc/cpu-architecture-isa-addressing-ieee754', kind: 'Lesson' },
          { id: 'ct-2', label: 'Pipelining, Hazards (RAW/WAR/WAW), CPI & Amdahl’s Law', href: '/tutorials/coa-toc/pipelining-hazards-amdahl-cpu-performance', kind: 'Lesson' },
          { id: 'ct-3', label: 'Cache Mapping (Tag/Index/Offset), AMAT & DMA I/O', href: '/tutorials/coa-toc/cache-mapping-amat-virtual-memory-io', kind: 'Lesson' },
          { id: 'ct-4', label: 'Drill 28 COA & TOC GATE/Interview Flashcards', href: '/interview/coa-toc', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Theory of Computation (TOC) & Complexity',
        tasks: [
          { id: 'ct-5', label: 'Chomsky Hierarchy, DFA vs NFA, Moore/Mealy & Pumping Lemma', href: '/tutorials/coa-toc/finite-automata-regex-pumping-lemma', kind: 'Lesson' },
          { id: 'ct-6', label: 'CFG, NPDA > DPDA, Turing Machines, Rice’s Theorem & P vs NP', href: '/tutorials/coa-toc/cfg-pda-turing-machines-decidability', kind: 'Lesson' },
          { id: 'ct-7', label: 'Pass the 20-Question COA & TOC MCQ Sprint', href: '/quiz/coa-toc', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'rust-mastery',
    title: 'Rust 2024 Systems & Async Mastery (2 Weeks)',
    subtitle: 'Zero-GC memory-safe systems prep: Ownership, Borrowing & Lifetimes, Enums/Result, Traits vs dyn Trait, Smart Pointers & Send/Sync, Async/Tokio, Pin & unsafe FFI.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Ownership, Error Handling & Trait System',
        tasks: [
          { id: 'rs-1', label: 'Ownership, Borrowing, Slices & Lifetimes Explained', href: '/tutorials/rust/ownership-borrowing-lifetimes-memory-safety', kind: 'Lesson' },
          { id: 'rs-2', label: 'Structs, Enums, Pattern Matching & Error Handling', href: '/tutorials/rust/structs-enums-pattern-matching-error-handling', kind: 'Lesson' },
          { id: 'rs-3', label: 'Traits, Generics, Monomorphization, Closures & Iterators', href: '/tutorials/rust/traits-generics-monomorphization-closures', kind: 'Lesson' },
          { id: 'rs-4', label: 'Drill 28 Rust Interview Flashcards', href: '/interview/rust', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Smart Pointers, Fearless Concurrency & Async Tokio',
        tasks: [
          { id: 'rs-5', label: 'Smart Pointers, Interior Mutability & Concurrency', href: '/tutorials/rust/smart-pointers-interior-mutability-concurrency', kind: 'Lesson' },
          { id: 'rs-6', label: 'Async Rust & Tokio, Unsafe FFI, Cargo & Testing', href: '/tutorials/rust/async-tokio-unsafe-ffi-cargo-testing', kind: 'Lesson' },
          { id: 'rs-7', label: 'Pass the 20-Question Rust MCQ Sprint', href: '/quiz/rust', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'csharp-dotnet-mastery',
    title: 'C# 13, .NET 9 & EF Core Mastery (2 Weeks)',
    subtitle: 'Modern enterprise .NET prep: CLR/GC/LOH, Span<T>, LINQ IQueryable traps, Task vs ValueTask, ASP.NET Core DI/Middleware/HttpClientFactory, EF Core N+1/Split Queries & xUnit.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'CLR, LINQ & Async Concurrency',
        tasks: [
          { id: 'cs-1', label: 'CLR, Value vs Ref Types, Records, Span<T> & .NET GC', href: '/tutorials/csharp-dotnet/clr-types-value-ref-records-span-gc', kind: 'Lesson' },
          { id: 'cs-2', label: 'LINQ, IEnumerable vs IQueryable, Delegates & C# 13', href: '/tutorials/csharp-dotnet/linq-delegates-lambdas-generics-modern-csharp', kind: 'Lesson' },
          { id: 'cs-3', label: 'Async/Await, Task vs ValueTask, Channels & Lock', href: '/tutorials/csharp-dotnet/async-await-task-valuetask-concurrency', kind: 'Lesson' },
          { id: 'cs-4', label: 'Drill 28 C# & .NET Interview Flashcards', href: '/interview/csharp-dotnet', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'ASP.NET Core, EF Core 9 & Testing',
        tasks: [
          { id: 'cs-5', label: 'ASP.NET Core DI Lifetimes, Middleware & HttpClientFactory', href: '/tutorials/csharp-dotnet/aspnet-core-di-lifetimes-middleware-minimal-apis', kind: 'Lesson' },
          { id: 'cs-6', label: 'EF Core Tracking, N+1, Split Queries, Bulk Ops & xUnit', href: '/tutorials/csharp-dotnet/ef-core-change-tracking-n1-migrations-testing', kind: 'Lesson' },
          { id: 'cs-7', label: 'Pass the 20-Question C# & .NET MCQ Sprint', href: '/quiz/csharp-dotnet', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'angular-vue-mastery',
    title: 'Angular 19 & Vue 3.5 Mastery (2 Weeks)',
    subtitle: 'Modern enterprise & progressive frontend prep: Signals, Zoneless CD, RxJS flattening operators, Hierarchical DI, Vue 3 Proxy reactivity, Pinia/NgRx & SSR hydration.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Angular Signals, RxJS & Vue 3 Reactivity',
        tasks: [
          { id: 'av-1', label: 'Angular 19 Standalone, Signals & Change Detection', href: '/tutorials/angular-vue/angular-standalone-signals-change-detection', kind: 'Lesson' },
          { id: 'av-2', label: 'RxJS Operators (switch/merge/concat/exhaust) & DI', href: '/tutorials/angular-vue/angular-rxjs-observables-operators-di', kind: 'Lesson' },
          { id: 'av-3', label: 'Vue 3.5 Composition API & Proxy Reactivity Internals', href: '/tutorials/angular-vue/vue3-composition-api-reactivity-internals', kind: 'Lesson' },
          { id: 'av-4', label: 'Drill 28 Angular & Vue Interview Flashcards', href: '/interview/angular-vue', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'State, SSR Hydration, Forms & Comparisons',
        tasks: [
          { id: 'av-5', label: 'Pinia, NgRx SignalStore, Angular SSR & Nuxt useFetch', href: '/tutorials/angular-vue/state-management-ngrx-pinia-ssr-hydration', kind: 'Lesson' },
          { id: 'av-6', label: 'Forms, Routing, Testing & Angular vs Vue vs React', href: '/tutorials/angular-vue/angular-vs-vue-forms-routing-testing-perf', kind: 'Lesson' },
          { id: 'av-7', label: 'Pass the 20-Question Angular & Vue MCQ Sprint', href: '/quiz/angular-vue', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'php-laravel-mastery',
    title: 'PHP 8.4 & Laravel 12 Mastery (2 Weeks)',
    subtitle: 'Modern PHP backend prep: OPcache/Octane, Traits & Late Static Binding, Service Container/Facades, Eloquent N+1/locks/chunkById, Sanctum/Policies, Queues/Horizon & Pest testing.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'PHP 8.4 Internals, Container & Eloquent ORM',
        tasks: [
          { id: 'pl-1', label: 'Modern PHP 8.4: Types, OPcache, Octane, Traits & PSR-4', href: '/tutorials/php-laravel/php84-types-opcache-oop-traits-fibers', kind: 'Lesson' },
          { id: 'pl-2', label: 'Laravel Lifecycle, Service Container, Providers & Facades', href: '/tutorials/php-laravel/laravel-lifecycle-service-container-facades', kind: 'Lesson' },
          { id: 'pl-3', label: 'Eloquent ORM: Relationships, N+1, Locks & Large Datasets', href: '/tutorials/php-laravel/eloquent-orm-relationships-n1-transactions', kind: 'Lesson' },
          { id: 'pl-4', label: 'Drill 28 PHP & Laravel Interview Flashcards', href: '/interview/php-laravel', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Auth, Security, Queues, Caching & Testing',
        tasks: [
          { id: 'pl-5', label: 'Auth (Sanctum/Passport), Middleware, Validation & Security', href: '/tutorials/php-laravel/laravel-auth-sanctum-middleware-validation-security', kind: 'Lesson' },
          { id: 'pl-6', label: 'Queues, Horizon, Events, Cache::lock & Pest Testing', href: '/tutorials/php-laravel/laravel-queues-jobs-events-caching-testing', kind: 'Lesson' },
          { id: 'pl-7', label: 'Pass the 20-Question PHP & Laravel MCQ Sprint', href: '/quiz/php-laravel', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'kotlin-flutter-mastery',
    title: 'Kotlin, Jetpack Compose & Flutter Mastery (2 Weeks)',
    subtitle: 'Modern mobile dev prep: Kotlin Coroutines/Flows, Compose recomposition & UDF, Dart 3, Flutter 3 Trees/Keys/Isolates/Impeller, Riverpod vs BLoC, offline sync & mobile security.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Kotlin 2.1, Coroutines & Jetpack Compose',
        tasks: [
          { id: 'kf-1', label: 'Kotlin Null Safety, Sealed Classes, Scope Functions & Inline', href: '/tutorials/kotlin-flutter/kotlin-null-safety-sealed-classes-inline-extensions', kind: 'Lesson' },
          { id: 'kf-2', label: 'Coroutines, Structured Concurrency & Flow vs StateFlow', href: '/tutorials/kotlin-flutter/kotlin-coroutines-structured-concurrency-flows', kind: 'Lesson' },
          { id: 'kf-3', label: 'Jetpack Compose: Recomposition, State Hoisting & UDF', href: '/tutorials/kotlin-flutter/jetpack-compose-recomposition-state-android-arch', kind: 'Lesson' },
          { id: 'kf-4', label: 'Drill 28 Kotlin & Flutter Interview Flashcards', href: '/interview/kotlin-flutter', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Flutter 3 Internals, State, Sync & Security',
        tasks: [
          { id: 'kf-5', label: 'Dart 3 & Flutter: 3 Trees, Keys, Isolates & Impeller', href: '/tutorials/kotlin-flutter/dart3-flutter-widgets-keys-impeller-rendering', kind: 'Lesson' },
          { id: 'kf-6', label: 'Riverpod vs BLoC, GoRouter, Offline Sync & Mobile Sec', href: '/tutorials/kotlin-flutter/flutter-state-navigation-offline-mobile-perf', kind: 'Lesson' },
          { id: 'kf-7', label: 'Pass the 20-Question Kotlin & Flutter MCQ Sprint', href: '/quiz/kotlin-flutter', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'azure-gcp-mastery',
    title: 'Azure & GCP Cloud Architecture (2 Weeks)',
    subtitle: 'Multi-cloud & architect interview prep: AWS↔Azure↔GCP equivalence, Workload Identity, VNet vs Global VPC, AKS/GKE/Cloud Run, Cosmos DB, Spanner TrueTime, BigQuery, Pub/Sub & FinOps.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'IAM, Networking & Serverless Compute',
        tasks: [
          { id: 'ag-1', label: 'Service Mapping, Hierarchies, IAM & Workload Identity', href: '/tutorials/azure-gcp/cloud-equivalence-iam-workload-identity', kind: 'Lesson' },
          { id: 'ag-2', label: 'Azure VNet vs GCP Global VPC, Firewalls & Load Balancers', href: '/tutorials/azure-gcp/azure-vnet-gcp-vpc-networking-load-balancing', kind: 'Lesson' },
          { id: 'ag-3', label: 'Compute: AKS vs GKE Autopilot, Cloud Run & Functions', href: '/tutorials/azure-gcp/compute-aks-gke-cloud-run-functions', kind: 'Lesson' },
          { id: 'ag-4', label: 'Drill 28 Azure & GCP Cloud Interview Flashcards', href: '/interview/azure-gcp', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Global Data, Messaging, IaC, DR & FinOps',
        tasks: [
          { id: 'ag-5', label: 'Blob/GCS, Cosmos DB, Cloud Spanner, AlloyDB & BigQuery', href: '/tutorials/azure-gcp/storage-databases-bigquery-cosmos-spanner', kind: 'Lesson' },
          { id: 'ag-6', label: 'Service Bus, Pub/Sub, Bicep/Terraform, DR & FinOps', href: '/tutorials/azure-gcp/messaging-observability-iac-finops-dr', kind: 'Lesson' },
          { id: 'ag-7', label: 'Pass the 20-Question Azure & GCP MCQ Sprint', href: '/quiz/azure-gcp', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'fastapi-django-mastery',
    title: 'FastAPI & Django Backend Mastery (2 Weeks)',
    subtitle: 'Python backend & AI API interview prep: async ASGI & Pydantic v2, Django MTV & middleware, ORM N+1 tuning (Django ORM & SQLAlchemy 2.0), DRF security, Celery queues, and production deployment.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'FastAPI ASGI, Pydantic v2 & Django Internals',
        tasks: [
          { id: 'fd-1', label: 'FastAPI, Pydantic v2, async def vs def & Depends()', href: '/tutorials/fastapi-django/fastapi-pydantic-v2-async-internals', kind: 'Lesson' },
          { id: 'fd-2', label: 'Django MTV Lifecycle, Middleware Onion & Signals Traps', href: '/tutorials/fastapi-django/django-mtv-lifecycle-middleware-signals', kind: 'Lesson' },
          { id: 'fd-3', label: 'Django ORM & SQLAlchemy 2.0: Killing N+1 & Migrations', href: '/tutorials/fastapi-django/django-orm-sqlalchemy-n-plus-1-tuning', kind: 'Lesson' },
          { id: 'fd-4', label: 'Drill 28 FastAPI & Django Interview Flashcards', href: '/interview/fastapi-django', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'DRF APIs, Celery Reliability, Security & Testing',
        tasks: [
          { id: 'fd-5', label: 'DRF Serializers, Auth vs Permissions, Throttling & Cursor Pagination', href: '/tutorials/fastapi-django/drf-serializers-auth-permissions-pagination', kind: 'Lesson' },
          { id: 'fd-6', label: 'Gunicorn/Uvicorn, Celery Idempotency, OWASP & pytest', href: '/tutorials/fastapi-django/production-deployment-security-testing-celery', kind: 'Lesson' },
          { id: 'fd-7', label: 'Pass the 20-Question FastAPI & Django MCQ Sprint', href: '/quiz/fastapi-django', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'spark-airflow-mastery',
    title: 'Apache Spark & Airflow Data Engineering (2 Weeks)',
    subtitle: 'Data Engineering interview prep: Spark Catalyst/Tungsten, shuffles, BHJ/SMJ joins, skew/AQE, Structured Streaming watermarks, Airflow DAGs/Triggerer, Parquet, Delta Lake vs Iceberg & SCD Type 2.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Spark Internals, Tuning & Structured Streaming',
        tasks: [
          { id: 'sa-1', label: 'Spark Architecture: RDD, DataFrames, Catalyst & Tungsten', href: '/tutorials/spark-airflow/spark-architecture-rdd-dataframe-catalyst', kind: 'Lesson' },
          { id: 'sa-2', label: 'Shuffles, Joins, Skew Salting, AQE & OOM Diagnosis', href: '/tutorials/spark-airflow/spark-transformations-shuffles-joins-tuning', kind: 'Lesson' },
          { id: 'sa-3', label: 'Structured Streaming: Windows, Watermarks & Exactly-Once', href: '/tutorials/spark-airflow/spark-structured-streaming-watermarks-checkpoints', kind: 'Lesson' },
          { id: 'sa-4', label: 'Drill 28 Spark & Airflow Interview Flashcards', href: '/interview/spark-airflow', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Airflow Orchestration, Lakehouse & Dimensional Modeling',
        tasks: [
          { id: 'sa-5', label: 'Airflow DAGs, Executors, Deferrable Sensors & Idempotency', href: '/tutorials/spark-airflow/airflow-architecture-dags-operators-scheduling', kind: 'Lesson' },
          { id: 'sa-6', label: 'Lakehouse: Parquet, Delta Lake, Iceberg, Medallion & SCD-2', href: '/tutorials/spark-airflow/lakehouse-parquet-delta-iceberg-data-modeling', kind: 'Lesson' },
          { id: 'sa-7', label: 'Pass the 20-Question Spark & Airflow MCQ Sprint', href: '/quiz/spark-airflow', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'service-placements-mastery',
    title: 'TCS NQT, Infosys & Accenture Placement Sprint (2 Weeks)',
    subtitle: 'Complete campus placement prep: TCS Ninja/Digital/Prime, Infosys SE/DSE/SP, Accenture pseudocode & Cloud MCQs, Wipro/Cognizant/Capgemini signatures, top 15 OA patterns & TR/MR/HR scripts.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Company Exam Blueprints, Pseudocode & OA Signatures',
        tasks: [
          { id: 'sp-1', label: 'TCS NQT Blueprint: Ninja, Digital & Prime Strategy', href: '/tutorials/service-placements/tcs-nqt-ninja-digital-prime-blueprint', kind: 'Lesson' },
          { id: 'sp-2', label: 'Infosys (SE/DSE/SP) & Accenture Pseudocode Mastery', href: '/tutorials/service-placements/infosys-sp-dse-accenture-pseudocode-patterns', kind: 'Lesson' },
          { id: 'sp-3', label: 'Wipro, Cognizant GenC, Capgemini & LTIMindtree Matrix', href: '/tutorials/service-placements/wipro-cognizant-capgemini-ltimindtree-patterns', kind: 'Lesson' },
          { id: 'sp-4', label: 'Drill 28 Placement Interview Flashcards', href: '/interview/service-placements', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Top 15 Coding Patterns, Resume Defense & HR Scripts',
        tasks: [
          { id: 'sp-5', label: 'Top 15 Coding Patterns for 85%+ of Campus OAs', href: '/tutorials/service-placements/campus-coding-oa-top-15-patterns', kind: 'Lesson' },
          { id: 'sp-6', label: 'TR, MR & HR Interview Scripts & Rapid-Fire CS', href: '/tutorials/service-placements/tr-mr-hr-interview-scripts-resume-projects', kind: 'Lesson' },
          { id: 'sp-7', label: 'Pass the 20-Question Placement Readiness MCQ Sprint', href: '/quiz/service-placements', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'amazon-lp-mastery',
    title: 'Amazon Leadership Principles & Product Behavioral (2 Weeks)',
    subtitle: 'Product-company behavioral mastery: all 16 Amazon LPs, Bar Raiser follow-up probes, 8-story matrix, STAR+L metrics, One-Way/Two-Way Doors, Disagree & Commit, Earn Trust & Google/Meta/MSFT mapping.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'LP Matrix, Bar Raiser Probes & Execution Stories',
        tasks: [
          { id: 'alp-1', label: 'All 16 Leadership Principles, Leveling & Bar Raiser Loop', href: '/tutorials/amazon-lp/all-16-leadership-principles-matrix', kind: 'Lesson' },
          { id: 'alp-2', label: 'STAR+L Metrics, I-vs-We Audit & Follow-Up Probes', href: '/tutorials/amazon-lp/star-l-method-metrics-bar-raiser-drills', kind: 'Lesson' },
          { id: 'alp-3', label: 'Customer Obsession, Ownership, Bias for Action & Frugality', href: '/tutorials/amazon-lp/lp-customer-ownership-bias-for-action', kind: 'Lesson' },
          { id: 'alp-4', label: 'Drill 28 Amazon LP & Bar Raiser Flashcards', href: '/interview/amazon-lp', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Senior Judgment LPs, Mistakes & Cross-FAANG Mapping',
        tasks: [
          { id: 'alp-5', label: 'Disagree & Commit, Dive Deep, Invent & Highest Standards', href: '/tutorials/amazon-lp/lp-disagree-commit-deep-dive-are-right-a-lot', kind: 'Lesson' },
          { id: 'alp-6', label: 'Earn Trust, Think Big, People LPs & Google/Meta/MSFT Map', href: '/tutorials/amazon-lp/lp-earn-trust-learn-curious-product-behavioral', kind: 'Lesson' },
          { id: 'alp-7', label: 'Pass the 20-Question Amazon LP MCQ Sprint', href: '/quiz/amazon-lp', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'faang-hld-cases-mastery',
    title: 'FAANG System Design Case Studies (2 Weeks)',
    subtitle: 'End-to-end HLD architectures probed in SDE-2/Senior/Staff loops: WhatsApp/Discord chat, Uber/Swiggy H3 geo-dispatch, YouTube/Netflix ABR video, UPI/Stripe double-entry ledger & Ticketmaster flash sales.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Real-Time Messaging, Geo-Dispatch & Video Streaming',
        tasks: [
          { id: 'fh-1', label: 'Design WhatsApp / Discord: WebSockets, Bucketing & Presence', href: '/tutorials/faang-hld-cases/design-whatsapp-discord-realtime-chat', kind: 'Lesson' },
          { id: 'fh-2', label: 'Design Uber / Swiggy: H3 Hexes, Dispatch Locking & Surge', href: '/tutorials/faang-hld-cases/design-uber-swiggy-geo-dispatch', kind: 'Lesson' },
          { id: 'fh-3', label: 'Design YouTube / Netflix: GOP Transcoding, ABR & CDN', href: '/tutorials/faang-hld-cases/design-youtube-netflix-video-streaming', kind: 'Lesson' },
          { id: 'fh-4', label: 'Drill 28 FAANG HLD Case Study Flashcards', href: '/interview/faang-hld-cases', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Zero-Loss Payments & High-Contention Flash Sales',
        tasks: [
          { id: 'fh-5', label: 'Design UPI / Stripe: Double-Entry Ledger & Reconciliation', href: '/tutorials/faang-hld-cases/design-upi-stripe-payments-double-entry-ledger', kind: 'Lesson' },
          { id: 'fh-6', label: 'Design Ticketmaster: Virtual Queue, Seat Holds & Anti-Scalp', href: '/tutorials/faang-hld-cases/design-ticketmaster-flash-sale-seat-booking', kind: 'Lesson' },
          { id: 'fh-7', label: 'Pass the 20-Question FAANG HLD Case Study MCQ Sprint', href: '/quiz/faang-hld-cases', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'prompt-eval-labs-mastery',
    title: 'Prompt Engineering, Agents & LLM Eval Labs (2 Weeks)',
    subtitle: 'Production AI reliability & eval mastery: structured JSON Schema decoding, prompt caching, golden datasets, LLM-as-a-Judge bias calibration, RAG Triad, tool-calling HITL gates, indirect injection defense & TTFT/TPOT FinOps.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Prompt Contracts, Evals & Hallucination Defense',
        tasks: [
          { id: 'pe-1', label: 'Production Prompting, Structured Outputs & Prompt Caching', href: '/tutorials/prompt-eval-labs/production-prompt-engineering-structured-outputs', kind: 'Lesson' },
          { id: 'pe-2', label: 'LLM Evals, Golden Sets, Judge Biases & pass^k Gates', href: '/tutorials/prompt-eval-labs/llm-evals-datasets-llm-as-a-judge-calibration', kind: 'Lesson' },
          { id: 'pe-3', label: 'Hallucination Defense: RAG Triad, Citations & Abstention', href: '/tutorials/prompt-eval-labs/hallucination-defense-grounding-rag-evals', kind: 'Lesson' },
          { id: 'pe-4', label: 'Drill 28 Prompt, Agent & Eval Interview Flashcards', href: '/interview/prompt-eval-labs', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Agent Reliability, Prompt Injection Defense & FinOps',
        tasks: [
          { id: 'pe-5', label: 'Agent Reliability: Tool Calling, Loops, HITL & Sandboxing', href: '/tutorials/prompt-eval-labs/agent-reliability-tool-calling-loops-sandboxing', kind: 'Lesson' },
          { id: 'pe-6', label: 'Indirect Prompt Injection, Guardrails, TTFT/TPOT & Routing', href: '/tutorials/prompt-eval-labs/prompt-injection-guardrails-latency-cost-ops', kind: 'Lesson' },
          { id: 'pe-7', label: 'Pass the 20-Question Prompt & LLM Eval MCQ Sprint', href: '/quiz/prompt-eval-labs', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'bi-excel-analytics-mastery',
    title: 'Power BI, Tableau & Advanced Excel Analytics (2 Weeks)',
    subtitle: 'Data Analyst & BI interview mastery: VertiPaq & Query Folding, Star Schema & dynamic RLS, DAX CALCULATE/Time Intelligence, Tableau LODs & Order of Operations, XLOOKUP, Dynamic Arrays, Pivot Tables & dashboard tuning.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Power BI Modeling, DAX Mastery & Tableau LODs',
        tasks: [
          { id: 'bi-1', label: 'Power BI Architecture, Query Folding, Star Schema & RLS', href: '/tutorials/bi-excel-analytics/power-bi-architecture-power-query-star-schema', kind: 'Lesson' },
          { id: 'bi-2', label: 'DAX Row vs Filter Context, CALCULATE & Time Intelligence', href: '/tutorials/bi-excel-analytics/dax-fundamentals-context-calculate-time-intelligence', kind: 'Lesson' },
          { id: 'bi-3', label: 'Tableau LODs (FIXED/INCLUDE/EXCLUDE) & Order of Operations', href: '/tutorials/bi-excel-analytics/tableau-architecture-lods-order-of-operations', kind: 'Lesson' },
          { id: 'bi-4', label: 'Drill 28 Power BI, Tableau & Excel Flashcards', href: '/interview/bi-excel-analytics', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Advanced Excel, Dashboard Storytelling & Performance',
        tasks: [
          { id: 'bi-5', label: 'Advanced Excel: XLOOKUP, Dynamic Arrays & Pivot Tables', href: '/tutorials/bi-excel-analytics/advanced-excel-formulas-xlookup-pivots-power-pivot', kind: 'Lesson' },
          { id: 'bi-6', label: 'BI Dashboard Design, KPIs & Performance Tuning', href: '/tutorials/bi-excel-analytics/bi-dashboard-design-storytelling-performance-tuning', kind: 'Lesson' },
          { id: 'bi-7', label: 'Pass the 20-Question Power BI, Tableau & Excel MCQ Sprint', href: '/quiz/bi-excel-analytics', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'deeplearning-pytorch-mastery',
    title: 'Deep Learning, PyTorch, NumPy & Pandas (2 Weeks)',
    subtitle: 'ML & DL engineering interview mastery: NumPy broadcasting/strides, Pandas CoW & Polars, backprop, AdamW & RMSNorm, PyTorch Autograd/AMP/DataLoader, CNN/ResNet, Attention/FlashAttention & DDP/FSDP.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'NumPy, Pandas & Neural Network Foundations',
        tasks: [
          { id: 'dl-1', label: 'NumPy Vectorization, Broadcasting, Views vs Copies & Strides', href: '/tutorials/deeplearning-pytorch/numpy-vectorization-broadcasting-memory-strides', kind: 'Lesson' },
          { id: 'dl-2', label: 'Pandas GroupBy, Merges, Copy-on-Write, Memory & Polars', href: '/tutorials/deeplearning-pytorch/pandas-dataframes-groupby-joins-copy-on-write', kind: 'Lesson' },
          { id: 'dl-3', label: 'Backprop, Activations, Losses, AdamW & BatchNorm/RMSNorm', href: '/tutorials/deeplearning-pytorch/neural-networks-backprop-activations-optimizers', kind: 'Lesson' },
          { id: 'dl-4', label: 'Drill 28 PyTorch, DL, NumPy & Pandas Flashcards', href: '/interview/deeplearning-pytorch', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'PyTorch Internals, Transformers & GPU Scaling',
        tasks: [
          { id: 'dl-5', label: 'PyTorch Autograd, DataLoader, Training Loops & AMP bf16', href: '/tutorials/deeplearning-pytorch/pytorch-internals-autograd-dataset-training-loop', kind: 'Lesson' },
          { id: 'dl-6', label: 'CNNs, ResNet, Attention, FlashAttention & DDP vs FSDP', href: '/tutorials/deeplearning-pytorch/cnns-rnns-transformers-transfer-learning-gpu', kind: 'Lesson' },
          { id: 'dl-7', label: 'Pass the 20-Question PyTorch & Deep Learning MCQ Sprint', href: '/quiz/deeplearning-pytorch', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'plsql-mysql-enterprise-mastery',
    title: 'Oracle PL/SQL, MySQL & Enterprise SQL (2 Weeks)',
    subtitle: 'Crack Oracle, MySQL & enterprise SQL rounds: PL/SQL blocks/cursors, packages/triggers/ORA-04091, BULK COLLECT/FORALL, InnoDB clustered indexes/locking/MVCC, EXPLAIN, Window frames & Recursive CTEs.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Oracle PL/SQL Core, Modularization & Bulk Tuning',
        tasks: [
          { id: 'pl-1', label: 'PL/SQL Blocks, %TYPE/%ROWTYPE, Cursors & Collections', href: '/tutorials/plsql-mysql-enterprise/plsql-blocks-variables-control-flow-cursors', kind: 'Lesson' },
          { id: 'pl-2', label: 'Procedures, Functions, Packages, Triggers & ORA-04091', href: '/tutorials/plsql-mysql-enterprise/plsql-procedures-functions-packages-triggers', kind: 'Lesson' },
          { id: 'pl-3', label: 'BULK COLLECT, FORALL, SAVE EXCEPTIONS & Dynamic SQL', href: '/tutorials/plsql-mysql-enterprise/plsql-bulk-collect-forall-exceptions-tuning', kind: 'Lesson' },
          { id: 'pl-4', label: 'Drill 28 PL/SQL, MySQL & Enterprise SQL Flashcards', href: '/interview/plsql-mysql-enterprise', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'MySQL InnoDB Internals & Enterprise SQL Queries',
        tasks: [
          { id: 'pl-5', label: 'MySQL 8.4/9 InnoDB Architecture, Locking, MVCC & EXPLAIN', href: '/tutorials/plsql-mysql-enterprise/mysql-innodb-architecture-locking-isolation-tuning', kind: 'Lesson' },
          { id: 'pl-6', label: 'Window Frames, Recursive CTEs, MERGE & Top Queries', href: '/tutorials/plsql-mysql-enterprise/enterprise-sql-window-ctes-pivots-query-tuning', kind: 'Lesson' },
          { id: 'pl-7', label: 'Pass the 20-Question PL/SQL & MySQL MCQ Sprint', href: '/quiz/plsql-mysql-enterprise', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'discrete-math-verbal-mastery',
    title: 'Discrete Mathematics & Verbal Ability (2 Weeks)',
    subtitle: 'GATE CS, B.Tech/MCA & campus placement mastery: sets/relations/POSETs, propositional & predicate logic, induction, graph theory, combinatorics & recurrences plus grammar, error spotting, RC, para-jumbles & vocabulary.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Discrete Mathematics for GATE CS & Algorithms',
        tasks: [
          { id: 'dmv-1', label: 'Sets, Relations, Functions, Pigeonhole & POSETs/Lattices', href: '/tutorials/discrete-math-verbal/sets-relations-functions-lattices-posets', kind: 'Lesson' },
          { id: 'dmv-2', label: 'Propositional & Predicate Logic, Inference & Induction', href: '/tutorials/discrete-math-verbal/propositional-predicate-logic-proofs', kind: 'Lesson' },
          { id: 'dmv-3', label: 'Graph Theory, Combinatorics & Recurrence Relations', href: '/tutorials/discrete-math-verbal/graph-theory-combinatorics-recurrences', kind: 'Lesson' },
          { id: 'dmv-4', label: 'Drill 28 Discrete Math & Verbal Flashcards', href: '/interview/discrete-math-verbal', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Placement Verbal Ability & Exam Sprint',
        tasks: [
          { id: 'dmv-5', label: 'Grammar, Subject-Verb Agreement, Tenses & Error Spotting', href: '/tutorials/discrete-math-verbal/verbal-ability-grammar-error-spotting-tenses', kind: 'Lesson' },
          { id: 'dmv-6', label: 'Reading Comprehension, Para-Jumbles, CR & Root Words', href: '/tutorials/discrete-math-verbal/reading-comprehension-para-jumbles-vocabulary', kind: 'Lesson' },
          { id: 'dmv-7', label: 'Pass the 20-Question Discrete Math & Verbal MCQ Sprint', href: '/quiz/discrete-math-verbal', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'salesforce-mastery',
    title: 'Salesforce Admin, Apex & LWC Mastery (2 Weeks)',
    subtitle: 'Enterprise CRM interview prep: Data Model/OWD/Sharing Rules, Before/After Flows & Order of Execution, Governor Limits & bulkified Triggers, Async Apex (Queueable/Batch/Platform Events), WITH USER_MODE, and LWC (@api/@track/@wire/LMS/SFDX).',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Admin, Security Model, Flows & Order of Execution',
        tasks: [
          { id: 'sf-1', label: 'Data Model, Lookup vs Master-Detail & 4-Layer Security (OWD)', href: '/tutorials/salesforce/salesforce-data-model-security-sharing-owd', kind: 'Lesson' },
          { id: 'sf-2', label: 'Record-Triggered Flows & Exact Save Order of Execution', href: '/tutorials/salesforce/salesforce-admin-flows-order-of-execution', kind: 'Lesson' },
          { id: 'sf-3', label: 'Apex Governor Limits, Bulkification, Triggers & SOQL/SOSL', href: '/tutorials/salesforce/apex-fundamentals-governor-limits-bulkification', kind: 'Lesson' },
          { id: 'sf-4', label: 'Drill 28 Salesforce Admin, Apex & LWC Flashcards', href: '/interview/salesforce', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Async Apex, Integrations, LWC & SFDX DevOps',
        tasks: [
          { id: 'sf-5', label: 'Async Apex (@future/Queueable/Batch), Callouts & Testing', href: '/tutorials/salesforce/apex-async-integrations-testing-security', kind: 'Lesson' },
          { id: 'sf-6', label: 'LWC Lifecycle, @wire vs Imperative, LMS, Shadow DOM & SFDX', href: '/tutorials/salesforce/lwc-architecture-wire-events-deployment', kind: 'Lesson' },
          { id: 'sf-7', label: 'Pass the 20-Question Salesforce MCQ Sprint', href: '/quiz/salesforce', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'react-native-mastery',
    title: 'React Native & Expo Mastery (2 Weeks)',
    subtitle: 'Crack mobile interviews: New Architecture (JSI/Fabric/TurboModules/Hermes), FlatList vs FlashList, Reanimated Worklets 120fps, Native Stack/Universal Links, MMKV/Keychain/SQLite, Expo CNG/EAS/OTA, SSL pinning & Maestro/Detox.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'New Architecture, 60/120fps Lists & Navigation',
        tasks: [
          { id: 'rn-1', label: 'New Architecture: Bridge vs JSI, Fabric, TurboModules & Hermes', href: '/tutorials/react-native/new-architecture-jsi-fabric-turbo-modules-hermes', kind: 'Lesson' },
          { id: 'rn-2', label: 'FlatList vs FlashList Recycling, Reanimated Worklets & Gestures', href: '/tutorials/react-native/lists-animations-reanimated-gesture-handler-60fps', kind: 'Lesson' },
          { id: 'rn-3', label: 'Native Stack, Deep Links, State & MMKV/Keychain Storage', href: '/tutorials/react-native/navigation-state-offline-storage-networking', kind: 'Lesson' },
          { id: 'rn-4', label: 'Drill 28 React Native & Expo Flashcards', href: '/interview/react-native', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Expo CNG, OTA Updates, Security & Testing',
        tasks: [
          { id: 'rn-5', label: 'Expo CNG, EAS Build, OTA Updates, Native Modules & Debugging', href: '/tutorials/react-native/native-modules-expo-eas-ota-build-debugging', kind: 'Lesson' },
          { id: 'rn-6', label: 'Startup TTI, Memory Leaks, SSL Pinning & Maestro/Detox Testing', href: '/tutorials/react-native/mobile-performance-memory-security-testing', kind: 'Lesson' },
          { id: 'rn-7', label: 'Pass the 20-Question React Native MCQ Sprint', href: '/quiz/react-native', kind: 'Quiz' }
        ]
      }
    ]
  },
  {
    id: 'elasticsearch-mastery',
    title: 'Elasticsearch & OpenSearch Mastery (2 Weeks)',
    subtitle: 'Full-text & AI search engineering: Inverted Index/Lucene segments/Translog, Analyzers & Mappings, Query DSL/BM25/Aggs, PIT + search_after, Hybrid Vector Search (HNSW/BBQ/RRF), JVM ~31 GB Heap & Hot–Warm–Cold ILM.',
    weeks: [
      {
        week: 'Week 1',
        focus: 'Lucene Internals, Analyzers, Mappings & Query DSL',
        tasks: [
          { id: 'es-1', label: 'Inverted Index, Lucene Segments, Refresh/Flush/Translog & Shards', href: '/tutorials/elasticsearch/inverted-index-lucene-segments-shards-replicas', kind: 'Lesson' },
          { id: 'es-2', label: 'Analyzers, text vs keyword, nested Arrays & Alias Reindex', href: '/tutorials/elasticsearch/analyzers-mappings-text-vs-keyword-nested', kind: 'Lesson' },
          { id: 'es-3', label: 'Query DSL, BM25, Filter Caching, Aggs & PIT + search_after', href: '/tutorials/elasticsearch/query-dsl-bool-bm25-filters-aggregations', kind: 'Lesson' },
          { id: 'es-4', label: 'Drill 28 Elasticsearch & OpenSearch Flashcards', href: '/interview/elasticsearch', kind: 'Interview' }
        ]
      },
      {
        week: 'Week 2',
        focus: 'Hybrid Vector Search (RAG), Cluster Tuning & ILM',
        tasks: [
          { id: 'es-5', label: 'Vector & Hybrid Search: HNSW, BBQ Quantization, Pre-filter & RRF', href: '/tutorials/elasticsearch/hybrid-vector-search-knn-hnsw-rrf-rag', kind: 'Lesson' },
          { id: 'es-6', label: 'Shard Sizing, JVM ~31 GB Heap, Bulk API & Hot–Warm–Cold ILM', href: '/tutorials/elasticsearch/cluster-tuning-ilm-heap-hot-warm-cold-debugging', kind: 'Lesson' },
          { id: 'es-7', label: 'Pass the 20-Question Elasticsearch MCQ Sprint', href: '/quiz/elasticsearch', kind: 'Quiz' }
        ]
      }
    ]
  }
];
