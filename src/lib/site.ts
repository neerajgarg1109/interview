export const SITE_NAME = 'Tech Interview Ready';
export const SITE_TAGLINE = 'Modern CS, B.Tech/MCA, Spring Boot & Interview Prep';
export const SITE_DESCRIPTION =
  'Crack technical, aptitude & HR interviews and B.Tech/MCA/GATE exams with 252 interactive MDX guides, 15 live visualizers, 1344+ active-recall Q&As, and 960 timed MCQs covering Elasticsearch & OpenSearch (Lucene/BM25/HNSW/RRF/ILM), React Native & Expo (New Architecture/JSI/Fabric/Reanimated), Salesforce (Admin, Apex, Flows & LWC), Discrete Mathematics & Verbal Ability (GATE/NQT), Oracle PL/SQL, MySQL InnoDB & Enterprise SQL, Deep Learning/PyTorch/NumPy/Pandas, Power BI, Tableau & Advanced Excel, TCS NQT, Infosys, Accenture & Wipro Placements, Amazon Leadership Principles & Bar Raisers, FAANG System Design Case Studies (WhatsApp, Uber, Netflix, UPI, Ticketmaster), Prompt Engineering/Agents & LLM Evals, Java 21, Python 3.13, FastAPI & Django/DRF, Go 1.24, Rust 2024, C# 13 / .NET 9, PHP 8.4 & Laravel 12, Kotlin & Flutter, C & C++23, Node.js/Express & GraphQL, SQL/DBMS, PostgreSQL 17, MongoDB/Redis & NoSQL, Spring Boot 3.4, HTML5 & CSS3, React 19 & Next.js 16, Angular 19 & Vue 3.5, System Design, Microservices & Apache Kafka, DevOps/K8s, Testing/QA, Cybersecurity/OWASP/OAuth 2.1, AI/LLM & RAG, Data Science & ML, Apache Spark & Airflow (Data Eng), AWS, Azure & GCP Cloud, Git & Linux, Aptitude & Logical Reasoning, Software Engineering & SDLC, COA & Theory of Computation, Behavioral/HR, JavaScript/TypeScript, and DSA.';

export const SITE_KEYWORDS = [
  'technical interview preparation',
  'Elasticsearch OpenSearch Lucene inverted index Refresh Flush Translog BM25 HNSW BBQ hybrid search RRF ILM JVM 31GB Heap interview questions',
  'React Native New Architecture JSI Fabric TurboModules Hermes FlashList Reanimated Worklets Expo EAS Update OTA MMKV Keychain Maestro interview questions',
  'Salesforce Admin Apex LWC Flows Order of Execution Governor Limits OWD Sharing Rules Queueable Batch LMS SFDX interview questions',
  'Discrete Mathematics GATE CS sets relations POSETs lattices logic graph theory combinatorics Catalan verbal ability grammar error spotting RC para-jumbles',
  'Oracle PL/SQL cursors packages triggers ORA-04091 BULK COLLECT FORALL MySQL InnoDB Next-Key locks EXPLAIN window functions CTEs interview questions',
  'PyTorch Autograd AMP bf16 Deep Learning AdamW FlashAttention DDP FSDP NumPy broadcasting Pandas Copy-on-Write Polars interview questions',
  'Power BI DAX CALCULATE Query Folding Star Schema Tableau LOD FIXED Excel XLOOKUP Pivot Tables interview questions',
  'prompt engineering LLM evals LLM as a judge RAG Triad agent tool calling HITL prompt injection interview questions',
  'FAANG system design case studies WhatsApp Discord Uber Swiggy H3 YouTube Netflix UPI Stripe Ticketmaster',
  'Amazon Leadership Principles all 16 LPs Bar Raiser STAR method behavioral interview questions',
  'TCS NQT Ninja Digital Prime Infosys SP DSE Accenture pseudocode Wipro Cognizant GenC Capgemini placement questions',
  'Apache Spark PySpark Catalyst AQE Airflow DAGs Delta Lake Iceberg Parquet interview questions',
  'FastAPI Pydantic v2 ASGI Django ORM DRF Celery SQLAlchemy interview questions',
  'Azure AKS Cosmos DB VNet GCP GKE Cloud Run BigQuery Spanner interview questions',
  'Kotlin Coroutines Jetpack Compose Flutter Riverpod Isolates interview questions',
  'PHP 8.4 Laravel 12 Eloquent Sanctum Queues Horizon interview questions',
  'Angular 19 Signals RxJS Vue 3 Pinia Nuxt interview questions',
  'C# .NET 9 ASP.NET Core EF Core LINQ async interview questions',
  'Rust ownership borrowing lifetimes Tokio async interview questions',
  'COA pipelining cache AMAT TOC DFA NFA GATE CS notes',
  'HTML5 CSS3 Flexbox Grid WCAG accessibility interview questions',
  'Apache Kafka microservices Saga Outbox CQRS interview questions',
  'software engineering SDLC Agile Scrum COCOMO UML notes',
  'aptitude logical reasoning placement questions TCS NQT',
  'cybersecurity OWASP OAuth JWT interview questions',
  'QA SDET Playwright Selenium interview questions',
  'behavioral HR interview questions STAR method',
  'MongoDB Redis NoSQL interview questions',
  'Node.js Express REST GraphQL interview questions',
  'Data Science Machine Learning interview questions',
  'PostgreSQL internals interview questions',
  'Go Golang interview questions',
  'Git Linux interview questions',
  'AWS Cloud interview questions',
  'AI LLM RAG interview questions',
  'C C++ interview questions',
  'System Design HLD LLD interview questions',
  'Docker Kubernetes DevOps interview questions',
  'Java 21 interview questions',
  'Python 3.13 interview questions',
  'SQL DBMS interview questions',
  'Spring Boot 3.4 interview questions',
  'React 19 Next.js interview questions',
  'JavaScript TypeScript interview questions',
  'DSA interview questions',
  'B.Tech MCA CS notes',
  'interactive coding tutorials',
  'MCQ quiz practice'
];

export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '');
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return 'https://techinterviewready.vercel.app';
}

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function stripMarkdown(input: string): string {
  return input
    .replace(/```[\s\S]*?```/g, (m) => m.replace(/```[a-z]*\s*/gi, '').replace(/```/g, '').trim())
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\\([$])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}
