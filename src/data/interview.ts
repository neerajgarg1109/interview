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
    id: 'iq-java-jdk-jre-jvm',
    trackId: 'java',
    difficulty: 'Fresher',
    tags: ['Basics', 'JVM'],
    q: 'What is the difference between JDK, JRE, and JVM in modern Java?',
    hint: 'Separate bytecode runner, legacy runtime bundle, and compiler/developer kit.',
    a: 'The JVM executes platform-neutral bytecode and manages memory, GC, and JIT optimization. Historically, the JRE bundled the JVM with core libraries to run Java apps. The JDK adds javac, javadoc, jshell, javap, and jlink. Since Java 11+, standalone public JRE installers are no longer distributed—teams ship a JDK or a trimmed jlink runtime.',
    code: `javac Main.java   // JDK compiles to bytecode (Main.class)\njava Main         // JVM verifies, loads & runs (with tiered JIT)`,
    followUp: 'How does HotSpot tiered JIT make Java fast if it starts by interpreting bytecode?',
    pitfall: 'Claiming Java is slow because it is purely interpreted, or telling interviewers to install a standalone JRE for Java 21.'
  },
  {
    id: 'iq-java-platform-indep',
    trackId: 'java',
    difficulty: 'Fresher',
    tags: ['Basics', 'JVM'],
    q: 'Why is Java called platform-independent, yet the JVM is platform-dependent?',
    hint: 'Contrast the .class bytecode format with OS-specific native execution.',
    a: 'javac compiles source code into a single standardized bytecode format (.class) rather than CPU-specific machine code. That bytecode runs on any OS that has a compatible JVM. Because the JVM translates bytecode into native instructions and OS system calls (Linux, Windows, macOS), the JVM binary itself is platform-dependent.',
    followUp: 'Is Java 100% pure Object-Oriented? Why or why not?',
    pitfall: 'Saying the JVM itself is platform-independent.'
  },
  {
    id: 'iq-java-pure-oop',
    trackId: 'java',
    difficulty: 'Fresher',
    tags: ['OOP', 'Basics'],
    q: 'Why is Java not considered a 100% pure Object-Oriented language?',
    hint: 'Think primitive types and static members.',
    a: 'Java supports 8 primitive data types (byte, short, int, long, float, double, char, boolean) that are not objects, for stack performance and low memory overhead. It also allows static fields and methods callable directly on a class without creating an object instance.',
    followUp: 'How do wrapper classes and autoboxing interact with primitives?',
    pitfall: 'Forgetting wrapper caching traps (Integer -128..127) when discussing autoboxing.'
  },
  {
    id: 'iq-java-heap-stack',
    trackId: 'java',
    difficulty: 'Fresher',
    tags: ['JVM', 'Memory'],
    q: 'What is the difference between Heap memory, Stack memory, and Metaspace in Java?',
    hint: 'Separate per-thread frames, shared object storage, and class metadata.',
    a: 'Each thread gets its own private Stack storing method call frames, local primitives, and object references (LIFO). The Heap is shared across all threads and stores actual object instances and arrays, managed by GC. Metaspace (which replaced PermGen in Java 8) lives in native memory and stores loaded class definitions and method metadata.',
    followUp: 'Which error occurs when Stack runs out vs Heap runs out?',
    pitfall: 'Saying local String objects live on the Stack—only the reference variable is on the Stack; the object lives on the Heap/Pool.'
  },
  {
    id: 'iq-java-oops-pillars',
    trackId: 'java',
    difficulty: 'Fresher',
    tags: ['OOP', 'Design'],
    q: 'Explain the 4 pillars of OOP in Java with a real-world backend example.',
    hint: 'Use a Payments or Orders service instead of Animal/Dog.',
    a: 'Encapsulation hides raw fields and enforces invariants (BankAccount keeps balance private and validates withdrawals). Abstraction exposes a clean contract while hiding HTTP/DB details (PaymentGateway.charge). Inheritance reuses common structure via IS-A relationships. Polymorphism lets a single PaymentGateway reference execute Stripe, UPI, or Card logic dynamically at runtime.',
    followUp: 'Why do senior engineers prefer composition over inheritance?',
    pitfall: 'Confusing Encapsulation (data hiding + invariants) with Abstraction (hiding implementation complexity).'
  },
  {
    id: 'iq-java-overload-override',
    trackId: 'java',
    difficulty: 'Fresher',
    tags: ['OOP', 'Polymorphism'],
    q: 'What is the difference between method overloading and method overriding?',
    hint: 'Compare compile-time binding vs runtime dispatch and static method hiding.',
    a: 'Overloading defines multiple methods with the same name and different parameter lists; the compiler picks the version at compile time based on reference types. Overriding redefines a superclass method with the same signature in a subclass; the JVM selects the implementation at runtime based on the actual object type. Static, private, and final methods cannot be overridden.',
    code: `class Parent { static void ping() { System.out.println("P"); } }\nclass Child extends Parent { static void ping() { System.out.println("C"); } }\nParent p = new Child();\np.ping(); // Prints "P" (static method hiding, NOT overriding!)`,
    followUp: 'Can you overload methods solely by changing their return type?',
    pitfall: 'Assuming static methods participate in runtime polymorphism.'
  },
  {
    id: 'iq-java-abstract-interface',
    trackId: 'java',
    difficulty: 'Fresher',
    tags: ['OOP', 'Java 21'],
    q: 'Abstract class vs Interface in Java 21—when should you pick each?',
    hint: 'Mention default/static/private interface methods and shared mutable state.',
    a: 'Use an interface to define a capability that unrelated classes can implement (a class can implement multiple interfaces). Since Java 8–9, interfaces can include default, static, and private helper methods. Use an abstract class only when closely related subclasses share mutable instance state, non-public fields, or a common constructor.',
    followUp: 'What happens if a class implements two interfaces that define the same default method?',
    pitfall: 'Giving the outdated Java 7 answer "interfaces cannot have method bodies."'
  },
  {
    id: 'iq-java-composition',
    trackId: 'java',
    difficulty: 'Mid-Level',
    tags: ['OOP', 'SOLID'],
    q: 'Why is "prefer composition over inheritance" good Java design?',
    hint: 'Think tight coupling, single-inheritance limits, and runtime swappability.',
    a: 'Inheritance tightly couples a subclass to its parent’s internals (the fragile base class problem) and consumes Java’s single extends slot. Composition (HAS-A) injects collaborating interfaces via constructors, keeps modules loosely coupled, lets you swap behavior at runtime (Strategy pattern), and makes unit testing with mocks trivial.',
    followUp: 'How does this relate to the Open/Closed Principle (OCP) in SOLID?',
    pitfall: 'Creating deep 5-level inheritance hierarchies solely to reuse two helper methods.'
  },
  {
    id: 'iq-java-equals-op',
    trackId: 'java',
    difficulty: 'Fresher',
    tags: ['Strings', 'Follow-up Trap'],
    q: 'What is the difference between == and equals() in Java?',
    hint: 'Separate reference identity from logical equality, and explain new String().',
    a: '== compares primitive values directly or checks whether two object references point to the exact same memory address. equals() checks logical equality (Object.equals defaults to == unless overridden). String overrides equals() to compare character contents. String literals share pooled instances, while new String("x") allocates a separate Heap object.',
    code: `String a = "java";\nString b = "java";\nString c = new String("java");\nSystem.out.println(a == b);      // true  (same pool ref)\nSystem.out.println(a == c);      // false (heap vs pool)\nSystem.out.println(a.equals(c)); // true  (same chars)`,
    followUp: 'What does Integer.valueOf(127) == Integer.valueOf(127) vs 128 print?',
    pitfall: 'Forgetting to override equals() on custom DTO/Entity classes before comparing them.'
  },
  {
    id: 'iq-java-integer-cache',
    trackId: 'java',
    difficulty: 'Mid-Level',
    tags: ['Output Trap', 'Basics'],
    q: 'Predict the output: Integer a = 100, b = 100, x = 200, y = 200; print(a == b, x == y).',
    hint: 'JVM caches boxed Integer instances inside a specific byte range.',
    a: 'It prints true, false! Java caches autoboxed Integer objects from -128 to 127 in Integer.IntegerCache, so a and b reuse the same object reference. Values outside that range (200) allocate distinct Integer objects on the Heap, so x == y compares different references and evaluates to false. Always compare wrapper objects with .equals().',
    code: `Integer a = 100, b = 100;\nInteger x = 200, y = 200;\nSystem.out.println((a == b) + ", " + (x == y)); // true, false`,
    followUp: 'Can the upper bound of IntegerCache be tuned via JVM flags?',
    pitfall: 'Using == on boxed Long/Integer IDs in Spring Boot services.'
  },
  {
    id: 'iq-java-string-immutable',
    trackId: 'java',
    difficulty: 'Fresher',
    tags: ['Strings', 'Core'],
    q: 'Why are Strings immutable in Java?',
    hint: 'Hit all 4 points: String Pool, thread safety, cached hashCode, security.',
    a: 'Immutability lets the JVM safely share literals in the String Pool, makes Strings automatically thread-safe, allows hashCode() to be cached once (ideal for HashMap keys), and protects security-sensitive values like file paths, URLs, and class names from post-validation mutation.',
    followUp: 'Why did Java 9 introduce Compact Strings?',
    pitfall: 'Forgetting that calling str.toUpperCase() ignores the result unless reassigned.'
  },
  {
    id: 'iq-java-string-builders',
    trackId: 'java',
    difficulty: 'Fresher',
    tags: ['Strings', 'Performance'],
    q: 'String vs StringBuilder vs StringBuffer—which should you use in a loop?',
    hint: 'Mutability + synchronization trade-off.',
    a: 'String is immutable, so repeated += inside a loop copies characters repeatedly (O(n²) allocations). StringBuilder is mutable, unsynchronized, and fastest—use it by default inside methods and loops. StringBuffer is mutable and synchronized (thread-safe) but slower due to lock overhead; rarely needed today.',
    code: `var sb = new StringBuilder();\nfor (int i = 0; i < 1000; i++) sb.append(i).append(',');`,
    followUp: 'Does javac optimize single-line string concatenation automatically?',
    pitfall: 'Mixing up StringBuilder (non-synchronized) and StringBuffer (synchronized).'
  },
  {
    id: 'iq-java-equals-hashcode',
    trackId: 'java',
    difficulty: 'Fresher',
    tags: ['Collections', 'Follow-up Trap'],
    q: 'Explain the equals() and hashCode() contract.',
    hint: 'State both directions clearly—equal objects vs equal hash codes.',
    a: 'If a.equals(b) is true, then a.hashCode() MUST equal b.hashCode(). The converse is NOT required—two unequal objects may share the same hash code (a hash collision). Violating this contract breaks HashMap, HashSet, and LinkedHashMap because lookup hashes to the wrong bucket and misses equal keys.',
    followUp: 'What happens if you override equals() without overriding hashCode() and insert into a HashSet?',
    pitfall: 'Claiming equal hash codes guarantee a.equals(b) is true.'
  },
  {
    id: 'iq-java-hashmap',
    trackId: 'java',
    difficulty: 'Mid-Level',
    tags: ['Collections', 'Java 21'],
    q: 'How does HashMap work internally in modern Java?',
    hint: 'Cover hash spreading, bucket bitmask, load factor 0.75, and treeification at 8/64.',
    a: 'HashMap uses a power-of-two bucket array (default capacity 16, load factor 0.75). It spreads key.hashCode() upper bits into lower bits and computes (capacity - 1) & hash. Under heavy collisions (≥ 8 nodes in one bucket AND capacity ≥ 64), Java 8+ converts the linked list into a Red-Black Tree for O(log n) worst-case lookup (untreeifies at 6).',
    followUp: 'Why must immutable objects be used as HashMap keys?',
    pitfall: 'Claiming HashMap lookups are always O(1) even under adversarial hash collisions.'
  },
  {
    id: 'iq-java-arraylist-linkedlist',
    trackId: 'java',
    difficulty: 'Fresher',
    tags: ['Collections', 'Performance'],
    q: 'ArrayList vs LinkedList—which is faster in practice and why?',
    hint: 'Consider CPU cache locality, O(1) random access, and amortized resize.',
    a: 'ArrayList uses a contiguous backing array: O(1) random get(i), amortized O(1) append, and vastly superior CPU cache locality. LinkedList stores doubly-linked nodes with pointer overhead and O(n) index lookup. Even for many mid-list insertions, ArrayList often wins on modern CPUs; for queues/deques prefer ArrayDeque over LinkedList.',
    followUp: 'How does ArrayList grow when its backing array fills up?',
    pitfall: 'Reflexively saying "always use LinkedList for frequent insertions" without counting traversal cost.'
  },
  {
    id: 'iq-java-hashset-hashmap',
    trackId: 'java',
    difficulty: 'Fresher',
    tags: ['Collections'],
    q: 'How does HashSet work internally in Java?',
    hint: 'It wraps another core Map class with a dummy sentinel object.',
    a: 'HashSet is backed internally by a HashMap where each element is stored as a key mapped to a single shared dummy constant (PRESENT = new Object()). Because HashMap keys are unique, HashSet automatically prevents duplicates using hashCode() and equals().',
    followUp: 'Compare HashSet, LinkedHashSet, and TreeSet ordering guarantees.',
    pitfall: 'Forgetting TreeSet requires Comparable or a Comparator and rejects null elements.'
  },
  {
    id: 'iq-java-concurrenthashmap',
    trackId: 'java',
    difficulty: 'Mid-Level',
    tags: ['Collections', 'Concurrency'],
    q: 'Why is ConcurrentHashMap faster than Hashtable or Collections.synchronizedMap()?',
    hint: 'Lock-free reads + fine-grained per-bucket locking (Java 8+).',
    a: 'Hashtable and synchronizedMap wrap every read and write in a single global lock, blocking all other threads. Java 8+ ConcurrentHashMap performs lock-free volatile reads and uses CAS + fine-grained synchronized locking only on the head node of the specific bucket being mutated. It also forbids null keys and null values.',
    followUp: 'Why does ConcurrentHashMap disallow null keys/values?',
    pitfall: 'Describing the obsolete Java 7 fixed 16-Segment locking design as Java 21 behavior.'
  },
  {
    id: 'iq-java-fail-fast-safe',
    trackId: 'java',
    difficulty: 'Mid-Level',
    tags: ['Collections', 'Iterators'],
    q: 'What is the difference between Fail-Fast and Fail-Safe (weakly consistent) iterators?',
    hint: 'Think modCount and ConcurrentModificationException.',
    a: 'Fail-fast iterators (ArrayList, HashMap) track a structural modification counter (modCount) and throw ConcurrentModificationException immediately if the collection changes during iteration (unless via Iterator.remove() or removeIf()). Fail-safe/weakly consistent iterators (CopyOnWriteArrayList, ConcurrentHashMap) tolerate concurrent updates without throwing.',
    followUp: 'When can CopyOnWriteArrayList hurt write performance?',
    pitfall: 'Removing elements inside a for-each loop with list.remove(x) instead of list.removeIf(...).'
  },
  {
    id: 'iq-java-comparable-comparator',
    trackId: 'java',
    difficulty: 'Fresher',
    tags: ['Collections', 'Java 8+'],
    q: 'Comparable vs Comparator—when do you use each?',
    hint: 'Natural single order inside the class vs multiple external sorting strategies.',
    a: 'Comparable (java.lang) defines a class’s single natural ordering via compareTo(T o). Comparator (java.util) defines custom or multiple external sort orders via compare(T a, T b)—cleanly written today with Comparator.comparing(Employee::salary).reversed().',
    code: `employees.sort(Comparator.comparingLong(Employee::salary).reversed()\n    .thenComparing(Employee::name));`,
    followUp: 'Why should you use Integer.compare(a, b) instead of a - b inside a comparator?',
    pitfall: 'Returning a - b which overflows when comparing large negative and positive ints.'
  },
  {
    id: 'iq-java-checked-unchecked',
    trackId: 'java',
    difficulty: 'Fresher',
    tags: ['Exceptions'],
    q: 'Checked vs Unchecked exceptions—and throw vs throws?',
    hint: 'Compiler enforcement vs runtime bugs; throwing an instance vs declaring in signature.',
    a: 'Checked exceptions (e.g., IOException) must be caught or declared at compile time; unchecked exceptions extend RuntimeException (e.g., NullPointerException) and signal programmer/input errors. throw raises a single exception instance inside a method body, while throws declares potential exceptions in a method signature.',
    followUp: 'Why do modern frameworks like Spring prefer unchecked exceptions?',
    pitfall: 'Swallowing exceptions in an empty catch block or catching raw Throwable.'
  },
  {
    id: 'iq-java-finalize',
    trackId: 'java',
    difficulty: 'Fresher',
    tags: ['Exceptions', 'Modern Java'],
    q: 'Difference between final, finally, and finalize()?',
    hint: 'Flag that finalize() is deprecated for removal.',
    a: 'final prevents reassignment, overriding, or inheritance. finally always executes after try/catch for cleanup (unless System.exit or JVM crash). finalize() was a GC hook deprecated for removal since Java 18—always use try-with-resources with AutoCloseable instead.',
    followUp: 'If both try and finally contain a return statement, which value wins?',
    pitfall: 'Recommending finalize() for closing files or JDBC connections.'
  },
  {
    id: 'iq-java-thread-runnable-callable',
    trackId: 'java',
    difficulty: 'Fresher',
    tags: ['Multithreading'],
    q: 'Thread vs Runnable vs Callable—and start() vs run()?',
    hint: 'Return value, checked exceptions, single inheritance, and call stack creation.',
    a: 'Implementing Runnable (preferred over extending Thread so you don’t waste inheritance) defines a void task with no checked exceptions. Callable<V> returns a value and may throw checked exceptions, returning a Future<V> when submitted to ExecutorService. Calling start() allocates a new OS/virtual thread stack; calling run() directly executes synchronously on the current thread.',
    followUp: 'Can you call start() twice on the same Thread instance?',
    pitfall: 'Calling thread.run() expecting asynchronous execution.'
  },
  {
    id: 'iq-java-volatile-sync',
    trackId: 'java',
    difficulty: 'Mid-Level',
    tags: ['Multithreading', 'Concurrency'],
    q: 'What is the difference between volatile, synchronized, and AtomicInteger?',
    hint: 'Separate memory visibility from mutual-exclusion atomicity.',
    a: 'volatile guarantees visibility across CPU cores and prevents instruction reordering, but does NOT make compound actions like count++ atomic. synchronized guarantees both visibility and atomicity via monitor locking (blocking). AtomicInteger provides lock-free visibility and atomicity via CPU Compare-And-Swap (CAS) instructions.',
    followUp: 'What is the ABA problem in lock-free CAS programming?',
    pitfall: 'Assuming volatile int counter++ is thread-safe.'
  },
  {
    id: 'iq-java-wait-sleep',
    trackId: 'java',
    difficulty: 'Mid-Level',
    tags: ['Multithreading'],
    q: 'What is the difference between wait() and Thread.sleep()?',
    hint: 'Monitor lock release vs keeping the lock while paused.',
    a: 'wait() belongs to Object, must be called inside a synchronized block, and RELEASES the monitor lock until notified via notify()/notifyAll(). Thread.sleep() pauses the current thread for a duration WITHOUT releasing any held locks. wait() lives on Object because locks belong to objects, not threads.',
    followUp: 'Why should wait() always be called inside a while loop rather than an if check?',
    pitfall: 'Forgetting about spurious wakeups when using if (!ready) wait().'
  },
  {
    id: 'iq-java-streams',
    trackId: 'java',
    difficulty: 'Mid-Level',
    tags: ['Streams', 'Coding'],
    q: 'How do you find the first non-repeating character in a String using Java Streams?',
    hint: 'Preserve insertion order using LinkedHashMap inside groupingBy.',
    a: 'Stream the string characters, collect frequencies into a LinkedHashMap (to keep insertion order!), filter entries with count == 1, and pick findFirst(). Remember Streams are lazy and single-use.',
    code: `Character ans = "interview".chars()\n  .mapToObj(c -> (char) c)\n  .collect(Collectors.groupingBy(Function.identity(), LinkedHashMap::new, Collectors.counting()))\n  .entrySet().stream()\n  .filter(e -> e.getValue() == 1)\n  .map(Map.Entry::getKey)\n  .findFirst().orElse(null); // 'n'`,
    followUp: 'Difference between map() and flatMap() in Streams?',
    pitfall: 'Using default HashMap inside groupingBy, which loses the original character order!'
  },
  {
    id: 'iq-java-records-sealed',
    trackId: 'java',
    difficulty: 'Mid-Level',
    tags: ['Java 21', 'Modern Java'],
    q: 'When should you use Java 21 Records and Sealed Classes together?',
    hint: 'Algebraic Data Types + exhaustive switch pattern matching.',
    a: 'Records model immutable data carriers cleanly without boilerplate getters/equals/hashCode. Sealed interfaces restrict permitted subtypes via permits. Combined with Java 21 switch pattern matching, they form safe algebraic data types where the compiler verifies every possible branch with zero risky default fallback.',
    followUp: 'Why shouldn’t you turn a mutable lazy-loaded JPA @Entity into a Record?',
    pitfall: 'Trying to make a Record extend another class (records are implicitly final).'
  },
  {
    id: 'iq-java-vthreads',
    trackId: 'java',
    difficulty: 'Mid-Level',
    tags: ['Java 21', 'Concurrency'],
    q: 'What are Virtual Threads in Java 21, and should you pool them?',
    hint: 'Unmounting on blocking I/O vs carrier threads.',
    a: 'Virtual threads are lightweight JVM-scheduled threads meant for high-concurrency blocking I/O. When blocked on I/O, a virtual thread unmounts cheaply so its OS carrier thread runs another task. Create one virtual thread per task (e.g., Executors.newVirtualThreadPerTaskExecutor())—do NOT pool them like platform threads.',
    followUp: 'What causes thread pinning in Java 21 and how do you avoid it?',
    pitfall: 'Using virtual threads expecting faster pure CPU number crunching.'
  },
  {
    id: 'iq-java-gc',
    trackId: 'java',
    difficulty: 'Senior',
    tags: ['JVM', 'GC'],
    q: 'Compare G1GC and Generational ZGC in Java 21.',
    hint: 'Throughput vs sub-millisecond pause latency.',
    a: 'G1GC is the default collector in Java 21: region-based, balancing good throughput with predictable pause targets (tens of ms). Generational ZGC (-XX:+UseZGC -XX:+ZGenerational) uses colored pointers and load barriers to perform concurrent compaction, targeting sub-millisecond max pauses even on multi-hundred-GB heaps with slightly lower peak throughput.',
    followUp: 'What replaced PermGen in Java 8 and where does it live?',
    pitfall: 'Claiming calling System.gc() guarantees immediate garbage collection.'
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
    id: 'iq-py-interpreted-bytecode',
    trackId: 'python',
    difficulty: 'Fresher',
    tags: ['Basics', 'Internals'],
    q: 'Is Python interpreted or compiled, and is it dynamically or weakly typed?',
    hint: 'Separate CPython bytecode (.pyc) from runtime type checking.',
    a: 'CPython first compiles source code into bytecode (.pyc inside __pycache__) and then executes it on the Python Virtual Machine (PVM). Python is dynamically typed (variable types bind at runtime) AND strongly typed—it refuses silent incompatible coercions like "5" + 3 (raises TypeError).',
    followUp: 'What is the difference between CPython, PyPy, and Cython?',
    pitfall: 'Calling Python "weakly typed" just because variables do not need explicit type declarations.'
  },
  {
    id: 'iq-py-is-vs-eq',
    trackId: 'python',
    difficulty: 'Fresher',
    tags: ['Basics', 'Output Trap'],
    q: 'What is the difference between == and is in Python?',
    hint: 'Compare value equality (__eq__) vs object identity (id()).',
    a: '== checks value equality by calling __eq__. is checks whether both variables reference the exact same object in memory (identical id()). Always use `is None` / `is not None` for singletons, and use == for numbers and strings—even though CPython caches small ints (-5..256) as an implementation detail.',
    code: `a = [1, 2]; b = [1, 2]\nprint(a == b)   # True  (same values)\nprint(a is b)   # False (different objects)`,
    followUp: 'Why does `256 is 256` print True while `1000 is 1000` can print False across separate statements?',
    pitfall: 'Using `x is "hello"` or `n is 0` in production code.'
  },
  {
    id: 'iq-py-mutable-immutable',
    trackId: 'python',
    difficulty: 'Fresher',
    tags: ['Memory', 'Basics'],
    q: 'Which built-in Python types are mutable vs immutable, and why does it matter for dict keys?',
    hint: 'Connect immutability to stable __hash__().',
    a: 'Immutable types include int, float, str, tuple, frozenset, bytes, and bool. Mutable types include list, dict, set, and bytearray. Dict keys and set elements must be hashable (stable __hash__ throughout their lifetime), so mutable objects like lists raise TypeError: unhashable type.',
    followUp: 'Can a tuple ever fail to be used as a dict key?',
    pitfall: 'Assuming every tuple is hashable—a tuple containing a list like (1, [2]) is NOT hashable.'
  },
  {
    id: 'iq-py-shallow-deep-copy',
    trackId: 'python',
    difficulty: 'Fresher',
    tags: ['Memory', 'Output Trap'],
    q: 'Explain shallow copy vs deep copy in Python.',
    hint: 'Trace nested lists when mutating an inner element.',
    a: 'A shallow copy (copy.copy(), list.copy(), or list[:]) creates a new outer container but keeps references to the same nested inner objects. A deep copy (copy.deepcopy()) recursively duplicates every nested object so mutations never leak back to the original.',
    code: `import copy\norig = [[1, 2]]\ns = copy.copy(orig); d = copy.deepcopy(orig)\ns[0].append(9)\nprint(orig, d)  # [[1, 2, 9]]  [[1, 2]]`,
    followUp: 'What happens with `b = a` (plain assignment)?',
    pitfall: 'Thinking `orig[:]` fully isolates nested 2D matrices (`grid = [[0]*3]*3` shares rows!).'
  },
  {
    id: 'iq-py-memory-gc',
    trackId: 'python',
    difficulty: 'Mid-Level',
    tags: ['Memory', 'Internals'],
    q: 'How does CPython manage memory and garbage collection?',
    hint: 'Reference counting primary + generational cyclic GC backup.',
    a: 'CPython primarily uses reference counting: every object tracks how many references point to it and is freed immediately when the count hits 0. Because refcounting cannot break reference cycles (a -> b -> a), a secondary generational cyclic garbage collector periodically scans container objects (generations 0, 1, 2) to reclaim unreachable cycles.',
    followUp: 'How do weak references (`weakref`) help avoid accidental memory retention?',
    pitfall: 'Saying Python relies purely on mark-and-sweep like the JVM.'
  },
  {
    id: 'iq-py-list-tuple',
    trackId: 'python',
    difficulty: 'Fresher',
    tags: ['Data Structures'],
    q: 'What is the difference between a list and a tuple, and what is the single-element tuple trap?',
    hint: 'Mutability, memory, hashability, and the trailing comma.',
    a: 'Lists are mutable dynamic arrays suited for homogeneous growing collections. Tuples are immutable, slightly smaller in memory, faster to construct, and hashable (when contents are hashable). A single-element tuple requires a trailing comma: `(1,)` is a tuple, whereas `(1)` is just the integer 1.',
    followUp: 'Why does Python allow `(1, 2)` without parentheses in assignments?',
    pitfall: 'Forgetting the trailing comma and getting an int/str instead of a 1-item tuple.'
  },
  {
    id: 'iq-py-dict-internals',
    trackId: 'python',
    difficulty: 'Mid-Level',
    tags: ['Data Structures', 'Internals'],
    q: 'How does Python’s dict work internally and does it preserve insertion order?',
    hint: 'Compact hash table (3.6+/guaranteed 3.7+) with open addressing.',
    a: 'Modern Python dicts use a compact hash table storing a sparse index array alongside a dense entries array (key hash, key, value). Lookups and inserts average O(1) via open addressing. Since Python 3.7 (implementation detail in 3.6), insertion order is guaranteed by the language spec.',
    followUp: 'What does `{1: "a", True: "b"}` evaluate to and why?',
    pitfall: 'Importing OrderedDict purely to keep insertion order in Python 3.13.'
  },
  {
    id: 'iq-py-dict-true-1',
    trackId: 'python',
    difficulty: 'Mid-Level',
    tags: ['Output Trap', 'Data Structures'],
    q: 'Predict the output: print({1: "int", True: "bool", 1.0: "float"}).',
    hint: 'bool subclasses int, and equal numbers share the same hash.',
    a: 'It prints `{1: "float"}`! In Python, `bool` subclasses `int`, so `1 == True == 1.0` and `hash(1) == hash(True) == hash(1.0)`. The dict keeps the FIRST key object (`1`) and overwrites its value twice—ending with `"float"`.',
    followUp: 'What is `isinstance(True, int)` in Python?',
    pitfall: 'Assuming keys of different numeric types automatically stay separate.'
  },
  {
    id: 'iq-py-deque',
    trackId: 'python',
    difficulty: 'Fresher',
    tags: ['Data Structures', 'Performance'],
    q: 'When should you use collections.deque, Counter, and defaultdict?',
    hint: 'Focus on O(1) left pops, frequency maps, and eliminating KeyError boilerplate.',
    a: 'Use deque for queues/BFS because popleft() and appendleft() are O(1), whereas list.pop(0) shifts every item in O(n). Use Counter for O(n) frequency counting and top-k via most_common(k). Use defaultdict(list) to group items (like anagrams) cleanly without checking `if key in d`.',
    followUp: 'What is the time complexity of `x in my_set` vs `x in my_list`?',
    pitfall: 'Using list.pop(0) inside hot loops or BFS graph traversals.'
  },
  {
    id: 'iq-py-slicing',
    trackId: 'python',
    difficulty: 'Fresher',
    tags: ['Basics', 'Output Trap'],
    q: 'What does `nums[1:5:2]` and `nums[::-1]` do? Does slicing mutate the list?',
    hint: 'start:stop:step and shallow copy behavior.',
    a: 'Slicing uses half-open `[start:stop:step]` notation and returns a NEW shallow copy without mutating the original list. `nums[::-1]` steps backward to reverse cleanly. Out-of-bounds slice indices do NOT raise IndexError (unlike single indexing `nums[99]`).',
    code: `nums = [0, 1, 2, 3, 4, 5]\nprint(nums[1:5:2])  # [1, 3]\nprint(nums[::-1])   # [5, 4, 3, 2, 1, 0]`,
    followUp: 'What is the memory difference between `list[::-1]` and `reversed(list)`?',
    pitfall: 'Using slicing `[::-1]` on massive lists when lazy `reversed()` avoids copying.'
  },
  {
    id: 'iq-py-mutable-default',
    trackId: 'python',
    difficulty: 'Fresher',
    tags: ['Functions', 'Output Trap'],
    q: 'Why is `def append_item(x, items=[]):` a classic Python bug?',
    hint: 'When are default parameter values evaluated?',
    a: 'Default argument expressions are evaluated ONCE at function definition time—not on every call. Therefore every call that omits `items` mutates the exact same list object. Always use `items=None` and initialize `if items is None: items = []` inside the function body.',
    code: `def add(x, bucket=None):\n    if bucket is None: bucket = []\n    bucket.append(x)\n    return bucket`,
    followUp: 'How can you inspect the currently stored default arguments of a function?',
    pitfall: 'Forgetting the exact same trap applies to `def f(cache={}):` and mutable dataclass field defaults (use `default_factory`).'
  },
  {
    id: 'iq-py-args-kwargs',
    trackId: 'python',
    difficulty: 'Fresher',
    tags: ['Functions'],
    q: 'Explain *args and **kwargs and their required parameter order.',
    hint: 'Positional tuple vs keyword dict.',
    a: '`*args` collects extra positional arguments into a tuple; `**kwargs` collects extra keyword arguments into a dict. Signature order must be: regular/positional-only, default args, `*args`, keyword-only args, `**kwargs`. Unpacking works symmetrically when calling functions (`fn(*seq, **mapping)`).',
    followUp: 'What do `/` and `*` mean inside a Python function signature?',
    pitfall: 'Swapping `**kwargs` before `*args` (SyntaxError).'
  },
  {
    id: 'iq-py-legb',
    trackId: 'python',
    difficulty: 'Fresher',
    tags: ['Scope', 'Functions'],
    q: 'Explain Python’s LEGB scope resolution rule and UnboundLocalError.',
    hint: 'Local, Enclosing, Global, Built-in—plus assigning inside a function.',
    a: 'Python looks up variable names in order: Local → Enclosing (outer function) → Global (module) → Built-in (`len`, `sum`). If you assign to a variable anywhere inside a function without `global` or `nonlocal`, Python treats it as local across the whole function—reading it before assignment raises `UnboundLocalError`.',
    followUp: 'Difference between `global` and `nonlocal`?',
    pitfall: 'Shadowing built-ins by naming variables `list`, `id`, or `sum`.'
  },
  {
    id: 'iq-py-late-binding',
    trackId: 'python',
    difficulty: 'Mid-Level',
    tags: ['Output Trap', 'Closures'],
    q: 'Predict the output: `funcs = [lambda: i for i in range(3)]; print([f() for f in funcs])`.',
    hint: 'Closures bind variables late (by reference), not when created.',
    a: 'It prints `[2, 2, 2]`, NOT `[0, 1, 2]`! Each lambda closes over the loop variable `i`, which equals `2` when the loop finishes and the lambdas are finally invoked. Fix it by capturing the current value via a default argument: `lambda i=i: i`.',
    code: `funcs = [lambda i=i: i for i in range(3)]\nprint([f() for f in funcs])  # [0, 1, 2]`,
    followUp: 'Does the same trap happen with `def` functions inside a loop?',
    pitfall: 'Thinking lambdas snapshot loop variables automatically.'
  },
  {
    id: 'iq-py-decorators',
    trackId: 'python',
    difficulty: 'Mid-Level',
    tags: ['Functions', 'Decorators'],
    q: 'How do Python decorators work and why is @functools.wraps important?',
    hint: 'Higher-order function wrapping + metadata preservation.',
    a: 'A decorator is a callable that accepts a function and returns a replacement callable (typically a closure wrapping `*args, **kwargs`). `@timer` above `def foo()` is syntax sugar for `foo = timer(foo)`. Applying `@functools.wraps(fn)` copies `__name__`, `__doc__`, and annotations so logging, FastAPI docs, and debugging keep the original metadata.',
    followUp: 'How do you write a decorator that itself accepts arguments (e.g., `@retry(times=3)`)?',
    pitfall: 'Forgetting to `return result` from the inner wrapper function (silently returns `None`).'
  },
  {
    id: 'iq-py-new-vs-init',
    trackId: 'python',
    difficulty: 'Mid-Level',
    tags: ['OOP', 'Internals'],
    q: 'What is the difference between __new__ and __init__ in Python?',
    hint: 'Object creation/allocation vs initialization.',
    a: '`__new__(cls, ...)` is the constructor that allocates and RETURNS the brand-new instance (used for immutable subclasses like `str`/`tuple` or Singletons). `__init__(self, ...)` is the initializer called afterward on that returned object and must return `None`.',
    followUp: 'What happens if `__new__` returns an instance of a different class?',
    pitfall: 'Calling `__init__` the allocator or returning a value from `__init__` (TypeError).'
  },
  {
    id: 'iq-py-str-repr',
    trackId: 'python',
    difficulty: 'Fresher',
    tags: ['OOP'],
    q: 'Difference between __str__ and __repr__ in Python?',
    hint: 'End-user display vs unambiguous developer debugging representation.',
    a: '`__str__` returns a readable description for end users (used by `print()` and `str()`). `__repr__` returns an unambiguous representation for developers, logs, and the REPL (ideally valid Python like `Course(id=1)`). If `__str__` is omitted, Python falls back to `__repr__`.',
    followUp: 'Which one shows up when printing a list of custom objects `[obj1, obj2]`?',
    pitfall: 'Implementing `__str__` only—printing a list of objects still calls `__repr__`!'
  },
  {
    id: 'iq-py-classmethod-static',
    trackId: 'python',
    difficulty: 'Fresher',
    tags: ['OOP'],
    q: 'Compare instance methods, @classmethod, and @staticmethod.',
    hint: 'Check the implicit first parameter: self vs cls vs none.',
    a: 'Instance methods receive `self` and operate on object state. `@classmethod` receives `cls` and is ideal for alternative constructors (`User.from_dict(data)`) that respect subclasses (`cls(...)`). `@staticmethod` receives no implicit argument and acts as a pure helper namespaced inside the class.',
    followUp: 'Why is `@classmethod` better than hardcoding `User(...)` inside a factory method?',
    pitfall: 'Using `@staticmethod` for factory methods, breaking subclass inheritance.'
  },
  {
    id: 'iq-py-mro',
    trackId: 'python',
    difficulty: 'Mid-Level',
    tags: ['OOP', 'Internals'],
    q: 'How does Python solve the Diamond Problem in multiple inheritance?',
    hint: 'C3 Linearization & `Class.mro()`.',
    a: 'Python computes a deterministic Method Resolution Order (MRO) using the **C3 Linearization** algorithm, guaranteeing subclasses precede parents and left-to-right base order is preserved. Inspect it with `MyClass.mro()`. Cooperative `super()` walks the MRO so a shared base runs exactly once.',
    followUp: 'What exception does Python raise if two base classes produce an inconsistent MRO?',
    pitfall: 'Calling `BaseClass.__init__(self)` directly instead of `super().__init__()`, causing double initialization.'
  },
  {
    id: 'iq-py-dataclasses',
    trackId: 'python',
    difficulty: 'Mid-Level',
    tags: ['OOP', 'Python 3.13'],
    q: 'When should you use @dataclass(frozen=True, slots=True)?',
    hint: 'Boilerplate elimination + immutability + removing __dict__.',
    a: '`@dataclass` generates `__init__`, `__repr__`, and `__eq__` cleanly from type annotations. Adding `frozen=True` makes instances immutable and hashable (safe as dict keys/sets). Adding `slots=True` eliminates per-instance `__dict__` dictionaries, cutting RAM usage and speeding up attribute access.',
    followUp: 'How do you give a dataclass field a default empty list safely?',
    pitfall: 'Writing `tags: list[str] = []` instead of `field(default_factory=list)` (raises ValueError).'
  },
  {
    id: 'iq-py-generators',
    trackId: 'python',
    difficulty: 'Mid-Level',
    tags: ['Memory', 'Python 3.13'],
    q: 'When should you prefer a Python generator over a list comprehension?',
    hint: 'Lazy O(1) memory streaming vs eager full allocation.',
    a: 'Lists materialize every element in memory immediately. Generators use `yield` to produce values lazily one at a time with constant O(1) memory, making them ideal for huge log files, ETL streams, and pipelines where you may stop early (e.g., `next()`). Remember generators are single-pass.',
    followUp: 'How does `yield from` simplify recursive generators?',
    pitfall: 'Iterating the same generator twice or calling `len()` on it.'
  },
  {
    id: 'iq-py-context-manager',
    trackId: 'python',
    difficulty: 'Mid-Level',
    tags: ['Basics', 'Best Practices'],
    q: 'How does Python’s `with` statement (Context Manager) work under the hood?',
    hint: '__enter__ and __exit__ (or @contextmanager).',
    a: 'The `with` statement calls `__enter__()` on entry (binding its return value to `as ...`) and guarantees `__exit__(exc_type, exc, tb)` runs on exit—even if an exception occurs inside the block. It is Python’s clean equivalent of Java’s try-with-resources for files, DB transactions, and locks.',
    followUp: 'What happens if `__exit__()` returns `True`?',
    pitfall: 'Forgetting `try...finally` around `yield` when writing a `@contextmanager` generator.'
  },
  {
    id: 'iq-py-gil',
    trackId: 'python',
    difficulty: 'Mid-Level',
    tags: ['Concurrency', 'Python 3.13'],
    q: 'What is the GIL in Python, and what changed in Python 3.13?',
    hint: 'Single-thread bytecode lock in CPython + experimental 3.13t free-threaded build.',
    a: 'The Global Interpreter Lock (GIL) is a mutex in standard CPython ensuring only one thread executes Python bytecode at a time—protecting CPython’s reference counting. It is released during blocking I/O and many C extensions (NumPy). Python 3.13 keeps the GIL enabled by default while introducing an experimental free-threaded build (`python3.13t`, PEP 703) allowing true parallel multi-core threads.',
    followUp: 'If the GIL only allows one thread at a time, why does threading still help network scraping?',
    pitfall: 'Saying "Python itself inherently cannot ever run threads in parallel" without naming CPython / 3.13t.'
  },
  {
    id: 'iq-py-concurrency-pick',
    trackId: 'python',
    difficulty: 'Mid-Level',
    tags: ['Concurrency', 'Async'],
    q: 'threading vs multiprocessing vs asyncio—how do you pick the right one?',
    hint: 'High-concurrency I/O vs blocking I/O SDKs vs CPU-bound compute.',
    a: 'Use `asyncio` for thousands of concurrent network I/O operations (FastAPI, httpx, asyncpg) with minimal memory overhead. Use `ThreadPoolExecutor` when integrating blocking I/O libraries that lack async APIs. Use `ProcessPoolExecutor` / `multiprocessing` for CPU-bound work across multiple cores.',
    followUp: 'What happens if you call `time.sleep(5)` inside an `async def` coroutine?',
    pitfall: 'Blocking the entire `asyncio` event loop with synchronous `requests.get()` or `time.sleep()`.'
  },
  {
    id: 'iq-py-match-case',
    trackId: 'python',
    difficulty: 'Mid-Level',
    tags: ['Python 3.13', 'Syntax'],
    q: 'How is Python’s `match-case` more powerful than a C/Java switch statement?',
    hint: 'Structural pattern matching on dicts, lists, objects, and guards.',
    a: 'Python’s `match-case` performs structural pattern matching: it can destructure dicts, tuples, lists, and dataclasses, bind matched sub-values to variables, and attach boolean guard clauses (`if code >= 500`). It is ideal for parsing JSON payloads, AST nodes, and API events cleanly.',
    code: `match event:\n    case {"type": "login", "user": str(name)}: ...\n    case {"code": int(c)} if c >= 500: ...`,
    followUp: 'Are Python type hints enforced at runtime?',
    pitfall: 'Assuming `def f(x: int)` automatically rejects strings at runtime without mypy/pyright/Pydantic.'
  },
  {
    id: 'iq-py-coding-anagram',
    trackId: 'python',
    difficulty: 'Fresher',
    tags: ['Coding', 'Data Structures'],
    q: 'Write an O(n) Python function to group anagrams together from a list of words.',
    hint: 'Use defaultdict(list) keyed by tuple/sorted string or 26-letter count tuple.',
    a: 'Group words in a `defaultdict(list)` using a canonical key—either `"".join(sorted(w))` (O(n·k log k)) or a 26-element character-frequency tuple (O(n·k)).',
    code: `from collections import defaultdict\ndef group_anagrams(words: list[str]) -> list[list[str]]:\n    groups = defaultdict(list)\n    for w in words:\n        groups["".join(sorted(w))].append(w)\n    return list(groups.values())`,
    followUp: 'How would you optimize the key computation when words are very long?',
    pitfall: 'Sorting inside nested loops (O(n²)) instead of hashing into a dict.'
  },
  {
    id: 'iq-py-coding-flatten',
    trackId: 'python',
    difficulty: 'Mid-Level',
    tags: ['Coding', 'Generators'],
    q: 'Flatten an arbitrarily nested list lazily in Python without extra list copies.',
    hint: 'Combine recursion with `yield from`.',
    a: 'Use a recursive generator that checks `isinstance(item, list)` and delegates with `yield from flatten(item)`, yielding non-list items one by one in O(depth) stack memory.',
    code: `def flatten(items):\n    for x in items:\n        if isinstance(x, list): yield from flatten(x)\n        else: yield x`,
    followUp: 'What if the nested structure contains tuples or sets too—watch out for strings!',
    pitfall: 'Checking `isinstance(x, Iterable)` without excluding `str`/`bytes`, which triggers infinite recursion on 1-char strings.'
  },
  {
    id: 'iq-py-finally-return',
    trackId: 'python',
    difficulty: 'Mid-Level',
    tags: ['Output Trap', 'Exceptions'],
    q: 'Predict the output: `def f(): try: return 1 finally: return 2; print(f())`.',
    hint: 'A return inside `finally` overrides any pending return or exception.',
    a: 'It prints `2`! Because `finally` always runs before leaving the function frame, a `return` inside `finally` silently discards the pending `return 1` (and even swallows uncaught exceptions!). Avoid putting `return` inside `finally` in real code.',
    followUp: 'Does `finally` still run if `try` raises an unhandled ZeroDivisionError?',
    pitfall: 'Using `finally: return ...` and accidentally hiding real production exceptions.'
  }
];
