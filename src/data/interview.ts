export type Difficulty = 'Fresher' | 'Mid-Level' | 'Senior';

export interface InterviewQuestion {
  id: string;
  trackId: string;
  difficulty: Difficulty;
  tags: string[];
  q: string;
  hint: string;
  a: string;
  code?: string;
  followUp: string;
  pitfall: string;
}

export const INTERVIEW_QS: InterviewQuestion[] = [
  /* ---------- DBMS ---------- */
  {
    id: 'iq-dbms-acid',
    trackId: 'dbms',
    difficulty: 'Fresher',
    tags: ['Transactions', 'DBMS'],
    q: 'Explain ACID properties using a bank transfer example.',
    hint: 'Tie each letter to a concrete failure mode (partial update, constraint breach, concurrent read, power loss).',
    a: 'Atomicity ensures debit and credit either both commit or both roll back together. Consistency preserves invariants such as non-negative balance checks and foreign keys. Isolation prevents concurrent transactions from reading dirty or torn intermediate states. Durability guarantees committed writes survive crashes via write-ahead logging (WAL) and fsync.',
    code: `BEGIN;\nUPDATE accounts SET balance = balance - 500 WHERE id = 1;\nUPDATE accounts SET balance = balance + 500 WHERE id = 2;\nCOMMIT;`,
    followUp: 'What is the difference between Read Committed and Serializable isolation?',
    pitfall: 'Confusing Atomicity (all-or-nothing execution) with Isolation (concurrency shielding).'
  },
  {
    id: 'iq-dbms-bcnf',
    trackId: 'dbms',
    difficulty: 'Mid-Level',
    tags: ['Normalization', 'Schema'],
    q: 'How does BCNF differ from 3NF, and when might you intentionally stay in 3NF?',
    hint: 'Think superkey requirement on the determinant vs dependency preservation.',
    a: '3NF allows a functional dependency X -> A if X is a superkey OR A is a prime attribute (part of some candidate key). BCNF is stricter: for EVERY non-trivial dependency X -> A, X must be a superkey. Teams occasionally remain in 3NF because BCNF decomposition is not always dependency-preserving, forcing expensive joins just to enforce constraints.',
    followUp: 'What is a lossless-join decomposition?',
    pitfall: 'Saying BCNF always eliminates join anomalies without checking dependency preservation.'
  },
  {
    id: 'iq-dbms-index',
    trackId: 'dbms',
    difficulty: 'Mid-Level',
    tags: ['Indexing', 'PostgreSQL'],
    q: 'Why do relational databases use B+Trees instead of Hash indexes by default?',
    hint: 'Compare range scans, ORDER BY, and disk page locality.',
    a: 'B+Trees keep keys sorted and store all data pointers inside linked leaf nodes. This supports O(log n) point lookups, fast range queries (BETWEEN, <, >), prefix LIKE queries, and ordered scans (ORDER BY) with minimal random disk I/O. Hash indexes only accelerate equality (=) checks.',
    followUp: 'Why does column order matter in a composite index (a, b)?',
    pitfall: 'Adding an index on every column and slowing down INSERT/UPDATE/DELETE writes.'
  },
  /* ---------- OPERATING SYSTEMS ---------- */
  {
    id: 'iq-os-process-thread',
    trackId: 'os',
    difficulty: 'Fresher',
    tags: ['Concurrency', 'OS'],
    q: 'What is the key difference between a process and a thread?',
    hint: 'Focus on address space isolation vs shared heap and context-switch overhead.',
    a: 'A process is an executing program with its own isolated virtual address space, file descriptors, and PID. Threads live inside a process and share its heap, code, and global memory while keeping separate stacks and register states. Thread context switches are cheaper than process switches, but shared state requires synchronization (mutexes/locks).',
    followUp: 'What happens if one thread segfaults vs one process crashing?',
    pitfall: 'Claiming threads share the call stack—each thread MUST have its own stack.'
  },
  {
    id: 'iq-os-deadlock',
    trackId: 'os',
    difficulty: 'Fresher',
    tags: ['Deadlocks', 'Coffman'],
    q: 'List the four Coffman conditions required for a deadlock.',
    hint: 'Remember: breaking ANY single one prevents deadlock.',
    a: 'Deadlock can occur only when all four hold simultaneously: (1) Mutual Exclusion (non-shareable resource), (2) Hold and Wait (holding one lock while waiting for another), (3) No Preemption (resources cannot be forcibly taken), and (4) Circular Wait (a cycle in the resource allocation graph). Ordering locks globally breaks Circular Wait.',
    followUp: 'How does Banker’s Algorithm differ from deadlock prevention?',
    pitfall: 'Mixing up deadlock avoidance (runtime safe-state check) with prevention (structural rule).'
  },
  {
    id: 'iq-os-thrashing',
    trackId: 'os',
    difficulty: 'Mid-Level',
    tags: ['Virtual Memory', 'Paging'],
    q: 'What is thrashing in virtual memory systems, and how do OS kernels mitigate it?',
    hint: 'Describe the ratio of page-fault swapping time vs useful CPU execution.',
    a: 'Thrashing occurs when the combined working sets of active processes exceed physical RAM, causing constant page faults and disk swapping so CPU utilization collapses. Kernels mitigate it using Working Set tracking, Page Fault Frequency (PFF) bounds, or suspending low-priority processes to lower the degree of multiprogramming.',
    followUp: 'Why does the TLB dramatically speed up paged memory access?',
    pitfall: 'Assuming adding more runnable processes always increases CPU throughput.'
  },
  /* ---------- COMPUTER NETWORKS ---------- */
  {
    id: 'iq-cn-tcp-handshake',
    trackId: 'cn',
    difficulty: 'Fresher',
    tags: ['TCP', 'Transport'],
    q: 'Why does TCP use a 3-way handshake instead of a 2-way handshake?',
    hint: 'Think full-duplex sequence number sync and stale duplicate SYNs.',
    a: 'TCP is full-duplex, so both client and server must confirm their own initial sequence numbers (ISNs) and verify the peer received them. A 2-way handshake cannot let the server know the client actually received the server’s ISN—and stale delayed SYN packets could falsely open half-dead connections.',
    code: `Client --[SYN, seq=x]--> Server\nClient <--[SYN-ACK, seq=y, ack=x+1]-- Server\nClient --[ACK, ack=y+1]--> Server`,
    followUp: 'How does TLS 1.3 cut round trips compared to TLS 1.2?',
    pitfall: 'Forgetting that connection teardown requires 4 segments (or 3 with piggybacked FIN+ACK).'
  },
  {
    id: 'iq-cn-tcp-udp',
    trackId: 'cn',
    difficulty: 'Fresher',
    tags: ['TCP/UDP', 'Protocols'],
    q: 'When would you pick UDP over TCP in production?',
    hint: 'Consider latency sensitivity, head-of-line blocking, and QUIC/HTTP/3.',
    a: 'Choose UDP when low latency matters more than guaranteed retransmission of stale packets—such as real-time VoIP, gaming state ticks, live video streaming, and DNS lookups. Modern HTTP/3 (QUIC) also builds multiplexed, encrypted, congestion-controlled streams directly on top of UDP to eliminate TCP head-of-line blocking.',
    followUp: 'Does UDP provide any integrity checking at all?',
    pitfall: 'Saying "UDP is never used for reliable protocols" (QUIC proves otherwise).'
  },
  {
    id: 'iq-cn-cidr',
    trackId: 'cn',
    difficulty: 'Mid-Level',
    tags: ['Subnetting', 'IP'],
    q: 'How many usable host IPv4 addresses exist in a /26 CIDR subnet?',
    hint: 'Total addresses = 2^(32 - prefix). Subtract network and broadcast.',
    a: 'A /26 mask leaves 32 - 26 = 6 host bits, giving 2^6 = 64 total addresses. Subtracting the network address (all 0s) and the broadcast address (all 1s) leaves 62 usable host IPv4 addresses (subnet mask 255.255.255.192).',
    followUp: 'How does a /31 point-to-point link save addresses?',
    pitfall: 'Forgetting to subtract 2 for network and broadcast addresses in standard LAN subnets.'
  },
  /* ---------- COMPILER DESIGN ---------- */
  {
    id: 'iq-cd-phases',
    trackId: 'compiler-design',
    difficulty: 'Fresher',
    tags: ['Phases', 'AST'],
    q: 'Distinguish lexical analysis from syntax analysis (parsing).',
    hint: 'Regular expressions/tokens vs context-free grammars/parse trees.',
    a: 'The lexer (scanner) reads raw characters using regular expressions / DFAs and groups them into tokens (identifiers, keywords, literals) while skipping whitespace/comments. The parser consumes that token stream using a Context-Free Grammar (CFG) to verify structure and build a parse tree or AST.',
    followUp: 'Why can’t regular expressions match arbitrarily nested parentheses?',
    pitfall: 'Thinking the lexer validates type safety or variable declarations (that happens in semantic analysis).'
  },
  {
    id: 'iq-cd-ll1',
    trackId: 'compiler-design',
    difficulty: 'Mid-Level',
    tags: ['Parsing', 'Grammars'],
    q: 'Why must you eliminate left recursion before building an LL(1) top-down parser?',
    hint: 'Trace what a recursive-descent function for E -> E + T does immediately.',
    a: 'In a top-down LL(1) parser, a left-recursive rule like E -> E + T tries to expand E before consuming any input token, causing infinite recursion (stack overflow). Rewriting it to right recursion (E -> T E\', E\' -> + T E\' | ε) plus left-factoring common prefixes makes parsing deterministic with 1 token of lookahead.',
    followUp: 'What do the two Ls and the 1 in LL(1) stand for?',
    pitfall: 'Assuming LR parsers also forbid left recursion (bottom-up LR parsers handle left recursion naturally).'
  },
  {
    id: 'iq-cd-ir',
    trackId: 'compiler-design',
    difficulty: 'Senior',
    tags: ['IR', 'Optimization'],
    q: 'Why do modern compilers (like LLVM and javac) use an Intermediate Representation (IR)?',
    hint: 'Count front-ends × back-ends: M×N vs M+N.',
    a: 'An IR (such as Three-Address Code or SSA form) decouples language-specific front-ends from CPU-specific back-ends. Instead of writing M×N full compilers, you build M front-ends to IR and N back-ends from IR (M+N), while running target-independent optimizations like dead-code elimination and constant folding once.',
    followUp: 'What advantage does Static Single Assignment (SSA) give optimization passes?',
    pitfall: 'Thinking IR is always interpreted bytecode—LLVM IR usually lowers straight to native machine code.'
  },
  /* ---------- DAA ---------- */
  {
    id: 'iq-daa-dp-greedy',
    trackId: 'daa',
    difficulty: 'Mid-Level',
    tags: ['DP', 'Greedy'],
    q: 'How do you decide between Greedy and Dynamic Programming?',
    hint: 'Check optimal substructure + overlapping subproblems vs the greedy-choice property.',
    a: 'Both require optimal substructure. Use Greedy only when you can prove the greedy-choice property (a locally optimal choice always leads to a globally optimal answer, e.g., fractional knapsack or Dijkstra with non-negative weights). Use Dynamic Programming when subproblems overlap and a local choice can block the global optimum (e.g., 0/1 knapsack, coin change with arbitrary denominations).',
    followUp: 'Why does Dijkstra fail with negative edge weights?',
    pitfall: 'Writing a greedy coin-change algorithm for coins {1, 3, 4} and target 6 (greedy picks 4+1+1 instead of 3+3).'
  },
  {
    id: 'iq-daa-master',
    trackId: 'daa',
    difficulty: 'Mid-Level',
    tags: ['Complexity', 'Recurrence'],
    q: 'Solve T(n) = 2T(n/2) + O(n) using the Master Theorem.',
    hint: 'Compare f(n) against n^(log_b a).',
    a: 'Here a = 2, b = 2, so n^(log_2 2) = n^1 = n. Since f(n) = Θ(n) matches n^(log_b a), Case 2 of the Master Theorem applies: T(n) = Θ(n log n). This is the exact recurrence of Merge Sort.',
    followUp: 'What if f(n) = O(1), as in Binary Search T(n) = T(n/2) + O(1)?',
    pitfall: 'Forgetting that log_b(a) drives the balance between work at the leaves and work at the root.'
  },
  {
    id: 'iq-daa-dijkstra',
    trackId: 'daa',
    difficulty: 'Mid-Level',
    tags: ['Graphs', 'Shortest Path'],
    q: 'What is Dijkstra’s time complexity with a binary min-heap, and when do you switch to Bellman-Ford?',
    hint: 'Count heap push/pop operations across vertices and edges.',
    a: 'With an adjacency list and binary min-heap, Dijkstra runs in O((V + E) log V) time because each edge relaxation can insert/decrease a key in the heap. Switch to Bellman-Ford (O(VE)) whenever the graph contains negative edge weights or when you must detect negative-weight cycles.',
    followUp: 'How does A* improve on Dijkstra in pathfinding maps?',
    pitfall: 'Assuming Dijkstra works on negative edges just by removing the visited set (it can loop infinitely on negative cycles).'
  },
  /* ---------- SPRING BOOT ---------- */
  {
    id: 'iq-sb-di',
    trackId: 'spring-boot',
    difficulty: 'Fresher',
    tags: ['IoC', 'Spring Boot 3.4'],
    q: 'Why is constructor injection preferred over field (@Autowired) injection in Spring Boot?',
    hint: 'Consider immutability, unit testing without Spring context, and circular dependencies.',
    a: 'Constructor injection lets dependencies be marked final (immutable), guarantees required collaborators are present at instantiation, makes plain JUnit/Mockito testing trivial without spinning up the Spring container, and surfaces circular dependencies immediately at startup. Field injection hides dependencies and complicates testing.',
    code: `@Service\npublic class CourseService {\n  private final CourseRepository repo;\n  public CourseService(CourseRepository repo) {\n    this.repo = repo;\n  }\n}`,
    followUp: 'When does a Spring singleton bean cause subtle concurrency bugs?',
    pitfall: 'Storing per-request mutable user state inside a default singleton @Service bean.'
  },
  {
    id: 'iq-sb-nplus1',
    trackId: 'spring-boot',
    difficulty: 'Mid-Level',
    tags: ['JPA', 'Performance'],
    q: 'What is the Hibernate / JPA N+1 query problem and how do you fix it?',
    hint: '1 query fetches parent rows, then N lazy-loaded queries fetch each child collection.',
    a: 'If you load N courses with 1 SELECT and then access a lazily mapped enrollments list inside a loop, JPA fires N additional queries—totaling N+1 round trips. Fix it using JOIN FETCH in JPQL, @EntityGraph on the repository method, or DTO projections that fetch only needed columns in a single SQL query.',
    code: `@Query("SELECT c FROM Course c LEFT JOIN FETCH c.enrollments")\nList<Course> findAllWithEnrollments();`,
    followUp: 'Why should you avoid calling entity.toString() on bidirectional JPA relations?',
    pitfall: 'Switching relationships globally to FetchType.EAGER—that often creates hidden Cartesian explosions.'
  },
  {
    id: 'iq-sb-exception',
    trackId: 'spring-boot',
    difficulty: 'Mid-Level',
    tags: ['REST', 'RFC 9457'],
    q: 'How should you standardize error responses in a Spring Boot 3.x REST API?',
    hint: 'Mention @RestControllerAdvice and built-in ProblemDetail.',
    a: 'Use a centralized @RestControllerAdvice class paired with Spring 6 / Boot 3’s built-in ProblemDetail (RFC 9457). This keeps controllers clean, returns consistent JSON fields (type, title, status, detail, instance), and prevents leaking raw stack traces to clients.',
    followUp: 'How do you handle @Valid bean validation failures inside @RestControllerAdvice?',
    pitfall: 'Returning HTTP 200 OK with { "error": "..." } in the body instead of proper 4xx/5xx status codes.'
  },
  /* ---------- JAVA 21 ---------- */
  {
    id: 'iq-java-hashmap',
    trackId: 'java',
    difficulty: 'Mid-Level',
    tags: ['Collections', 'Java 21'],
    q: 'How does HashMap work internally in modern Java?',
    hint: 'Cover hash spreading, bucket bitmask, load factor 0.75, and treeification at 8/64.',
    a: 'HashMap uses a power-of-two bucket array (default capacity 16, load factor 0.75). It spreads key.hashCode() upper bits into lower bits and computes (capacity - 1) & hash. Under heavy collisions (≥ 8 nodes in one bucket AND capacity ≥ 64), Java 8+ converts the linked list into a Red-Black Tree for O(log n) worst-case lookup.',
    followUp: 'Why must immutable objects be used as HashMap keys?',
    pitfall: 'Claiming HashMap lookups are always O(1) even under adversarial hash collisions.'
  },
  {
    id: 'iq-java-vthreads',
    trackId: 'java',
    difficulty: 'Mid-Level',
    tags: ['Java 21', 'Concurrency'],
    q: 'What are Virtual Threads in Java 21, and should you pool them?',
    hint: 'Unmounting on blocking I/O vs carrier threads.',
    a: 'Virtual threads are lightweight JVM-scheduled threads meant for high-concurrency blocking I/O. When blocked on I/O, a virtual thread unmounts cheaply so its OS carrier thread runs another task. Create one virtual thread per task (e.g., Executors.newVirtualThreadPerTaskExecutor())—do NOT pool them like platform threads.',
    followUp: 'What causes thread pinning in Java 21?',
    pitfall: 'Using virtual threads expecting faster pure CPU number crunching.'
  },
  {
    id: 'iq-java-finalize',
    trackId: 'java',
    difficulty: 'Fresher',
    tags: ['Exceptions', 'Modern Java'],
    q: 'Difference between final, finally, and finalize()?',
    hint: 'Flag that finalize() is deprecated for removal.',
    a: 'final prevents reassignment, overriding, or inheritance. finally always executes after try/catch for cleanup. finalize() was a GC hook deprecated for removal since Java 18—always use try-with-resources with AutoCloseable instead.',
    followUp: 'Can try compile without catch?',
    pitfall: 'Recommending finalize() for closing files or JDBC connections.'
  },
  /* ---------- JAVASCRIPT ---------- */
  {
    id: 'iq-js-event-loop',
    trackId: 'javascript',
    difficulty: 'Mid-Level',
    tags: ['Async', 'ES2025'],
    q: 'Why does Promise.then() run before setTimeout(..., 0)?',
    hint: 'Microtask queue drains completely before the next macrotask.',
    a: 'Once the call stack empties, the Event Loop drains the entire Microtask Queue (Promises, await continuations, queueMicrotask) before running a single Macrotask (setTimeout, setInterval, I/O).',
    followUp: 'What happens if a microtask recursively queues another microtask?',
    pitfall: 'Assuming setTimeout(fn, 0) executes immediately after 0 milliseconds.'
  },
  {
    id: 'iq-js-closures',
    trackId: 'javascript',
    difficulty: 'Fresher',
    tags: ['Scope'],
    q: 'What is a closure and why does let fix the classic loop + setTimeout bug?',
    hint: 'Lexical binding per iteration vs shared function-scoped var.',
    a: 'A closure preserves references to its outer lexical bindings after the outer function returns. With let in a for-loop, each iteration creates a fresh binding of i so async callbacks print 0, 1, 2 instead of sharing one var (3, 3, 3).',
    followUp: 'Give two practical production uses of closures.',
    pitfall: 'Thinking closures copy values by value snapshot rather than live reference.'
  },
  /* ---------- PYTHON 3.13 ---------- */
  {
    id: 'iq-py-generators',
    trackId: 'python',
    difficulty: 'Mid-Level',
    tags: ['Memory', 'Python 3.13'],
    q: 'When should you prefer a Python generator over a list comprehension?',
    hint: 'Lazy O(1) memory streaming vs eager full allocation.',
    a: 'Lists materialize every element in memory immediately. Generators yield values lazily one at a time with constant O(1) memory, making them ideal for huge log files, ETL streams, and pipelines where you may stop early (e.g., next()).',
    followUp: 'Why can’t you iterate over the same generator object twice?',
    pitfall: 'Passing a generator to a helper that calls len() or indexes items.'
  }
];
