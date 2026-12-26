export interface McqQuestion {
  id: string;
  trackId: string;
  q: string;
  options: string[];
  ans: number;
  exp: string;
}

export const MCQS: McqQuestion[] = [
  /* DBMS */
  { id: 'm-dbms-1', trackId: 'dbms', q: 'Which ACID property guarantees committed data survives a server power failure?', options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'], ans: 3, exp: 'Durability ensures committed transactions are persisted (via WAL/fsync) even after a crash.' },
  { id: 'm-dbms-2', trackId: 'dbms', q: 'In BCNF, for every non-trivial functional dependency X → A, what must X be?', options: ['A prime attribute', 'A foreign key', 'A superkey', 'A nullable column'], ans: 2, exp: 'BCNF requires the determinant X of every non-trivial FD to be a superkey.' },
  { id: 'm-dbms-3', trackId: 'dbms', q: 'Which SQL clause filters groups AFTER GROUP BY aggregation?', options: ['WHERE', 'HAVING', 'DISTINCT', 'ORDER BY'], ans: 1, exp: 'WHERE filters individual rows before grouping; HAVING filters aggregated groups afterward.' },
  { id: 'm-dbms-4', trackId: 'dbms', q: 'Which index structure best supports range queries (BETWEEN) and ORDER BY in PostgreSQL?', options: ['Hash index', 'B+Tree index', 'Unsorted heap', 'Bloom filter'], ans: 1, exp: 'B+Trees store sorted keys in linked leaf pages, making range scans and ordered reads very fast.' },

  /* OS */
  { id: 'm-os-1', trackId: 'os', q: 'Which CPU scheduling algorithm minimizes average waiting time (when burst times are known)?', options: ['FCFS', 'Round Robin', 'Shortest Job First (SJF)', 'FIFO'], ans: 2, exp: 'Non-preemptive SJF (and preemptive SRTF) mathematically minimize average waiting time.' },
  { id: 'm-os-2', trackId: 'os', q: 'Which Coffman condition is broken by imposing a global lock acquisition order?', options: ['Mutual Exclusion', 'Hold and Wait', 'No Preemption', 'Circular Wait'], ans: 3, exp: 'If every thread acquires locks in strictly increasing ID order, no dependency cycle can form.' },
  { id: 'm-os-3', trackId: 'os', q: 'What is thrashing in a virtual memory OS?', options: ['CPU overheating from turbo boost', 'Excessive page swapping causing CPU utilization to drop sharply', 'Disk fragmentation on SSDs', 'Running out of file descriptors'], ans: 1, exp: 'When active working sets exceed RAM, the OS spends more time paging to disk than executing instructions.' },

  /* CN */
  { id: 'm-cn-1', trackId: 'cn', q: 'How many usable host IPv4 addresses are in a standard /26 CIDR subnet?', options: ['30', '62', '64', '126'], ans: 1, exp: '2^(32-26) = 64 total addresses minus network & broadcast = 62 usable hosts.' },
  { id: 'm-cn-2', trackId: 'cn', q: 'What is the sequence of packets in a standard TCP 3-way handshake?', options: ['SYN → ACK → FIN', 'SYN → SYN-ACK → ACK', 'ACK → SYN → SYN-ACK', 'GET → 200 OK → ACK'], ans: 1, exp: 'Client sends SYN, server replies SYN-ACK, client confirms with ACK.' },
  { id: 'm-cn-3', trackId: 'cn', q: 'Which transport protocol does HTTP/3 (QUIC) run on top of?', options: ['Raw Ethernet', 'ICMP', 'UDP', 'SCTP'], ans: 2, exp: 'QUIC builds encrypted, multiplexed streams over UDP to avoid TCP head-of-line blocking.' },

  /* Compiler Design */
  { id: 'm-cd-1', trackId: 'compiler-design', q: 'Which compiler phase converts raw character streams into tokens?', options: ['Lexical Analyzer (Lexer)', 'Parser', 'Code Generator', 'Register Allocator'], ans: 0, exp: 'The lexer groups characters into tokens using regular expressions / DFAs.' },
  { id: 'm-cd-2', trackId: 'compiler-design', q: 'What grammar issue causes infinite recursion in a top-down LL(1) recursive-descent parser?', options: ['Right recursion', 'Left recursion', 'Epsilon productions', 'Uppercase terminals'], ans: 1, exp: 'Rules like E → E + T immediately call E again before consuming any input token.' },
  { id: 'm-cd-3', trackId: 'compiler-design', q: 'Why do compilers like LLVM target an Intermediate Representation (IR)?', options: ['To eliminate RAM usage', 'To decouple M front-ends from N back-ends (M+N instead of M×N)', 'To skip parsing completely', 'To force dynamic typing'], ans: 1, exp: 'A shared IR lets optimizations run once and connects multiple source languages to multiple CPU targets.' },

  /* DAA */
  { id: 'm-daa-1', trackId: 'daa', q: 'Using the Master Theorem, what is T(n) = 2T(n/2) + Θ(n)?', options: ['Θ(n)', 'Θ(log n)', 'Θ(n log n)', 'Θ(n²)'], ans: 2, exp: 'Case 2 applies since f(n) = n matches n^(log₂2) = n, giving Θ(n log n).' },
  { id: 'm-daa-2', trackId: 'daa', q: 'When does Dijkstra’s algorithm fail to guarantee shortest paths?', options: ['Dense graphs', 'Graphs with negative edge weights', 'Directed acyclic graphs', 'Disconnected graphs'], ans: 1, exp: 'Dijkstra assumes settled vertices already have minimal distance, which breaks with negative weights.' },
  { id: 'm-daa-3', trackId: 'daa', q: 'What is the worst-case number of comparisons for Binary Search on 1,000,000 sorted elements?', options: ['~20', '~100', '~1,000', '~500,000'], ans: 0, exp: 'log₂(1,000,000) ≈ 19.93, so at most 20 comparisons.' },

  /* Spring Boot */
  { id: 'm-sb-1', trackId: 'spring-boot', q: 'Which dependency injection style is recommended in Spring Boot 3.x?', options: ['Field @Autowired injection', 'Constructor injection', 'Static global lookup', 'XML setter injection only'], ans: 1, exp: 'Constructor injection allows final fields, simplifies unit testing, and fails fast on missing/circular dependencies.' },
  { id: 'm-sb-2', trackId: 'spring-boot', q: 'How do you fix the JPA N+1 query problem when loading parents with children?', options: ['Set every relation to FetchType.EAGER', 'Use JOIN FETCH, @EntityGraph, or a DTO projection query', 'Disable database transactions', 'Catch LazyInitializationException silently'], ans: 1, exp: 'Fetching required associations in one query (JOIN FETCH / @EntityGraph) removes the extra N round trips.' },
  { id: 'm-sb-3', trackId: 'spring-boot', q: 'Which Spring 6 / Boot 3 class implements RFC 9457 standardized REST error payloads?', options: ['ErrorMap', 'ProblemDetail', 'HttpCrash', 'FaultBean'], ans: 1, exp: 'ProblemDetail provides type, title, status, detail, and instance fields natively.' },

  /* Java 21 */
  { id: 'm-java-1', trackId: 'java', q: 'When does a Java 8+ HashMap bucket treeify into a Red-Black Tree?', options: ['On the 2nd collision', 'At ≥ 8 nodes in the bucket AND capacity ≥ 64', 'Whenever total size exceeds 16', 'Never'], ans: 1, exp: 'TREEIFY_THRESHOLD is 8 and MIN_TREEIFY_CAPACITY is 64; smaller maps resize instead.' },
  { id: 'm-java-2', trackId: 'java', q: 'What is true about Java 21 Virtual Threads?', options: ['Always pool them in a fixed pool of 16', 'They speed up raw matrix multiplication 10x', 'Create one per task for high-concurrency blocking I/O', 'They require an external C library'], ans: 2, exp: 'Virtual threads unmount cheaply during blocking I/O and should not be pooled.' },
  { id: 'm-java-3', trackId: 'java', q: 'Which keyword closes the set of allowed subtypes on a Java 21 sealed interface?', options: ['locks', 'permits', 'allows', 'restricts'], ans: 1, exp: 'A sealed interface lists permitted implementors after permits.' },

  /* JavaScript */
  { id: 'm-js-1', trackId: 'javascript', q: 'Log order of: log("A"); setTimeout(()=>log("B"),0); Promise.resolve().then(()=>log("C")); log("D");', options: ['A B C D', 'A D B C', 'A D C B', 'A C B D'], ans: 2, exp: 'Sync code (A, D) runs first, then microtasks (C), then macrotasks (B).' },
  { id: 'm-js-2', trackId: 'javascript', q: 'Which ES2023+ array method sorts WITHOUT mutating the original array?', options: ['sort()', 'toSorted()', 'order()', 'arrange()'], ans: 1, exp: 'toSorted() returns a sorted copy while leaving the original array intact.' },

  /* Python 3.13 */
  { id: 'm-py-1', trackId: 'python', q: 'Which syntax creates a lazy generator expression in Python?', options: ['[x*2 for x in nums]', '{x*2 for x in nums}', '(x*2 for x in nums)', '<x*2 for x in nums>'], ans: 2, exp: 'Parentheses create a lazy generator that yields values on demand.' },
  { id: 'm-py-2', trackId: 'python', q: 'How do you type a nullable string natively in modern Python 3.10–3.13?', options: ['str?', 'str | None', 'Maybe<str>', 'string|null'], ans: 1, exp: 'PEP 604 supports built-in union types using the | operator.' }
];
