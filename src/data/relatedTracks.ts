import { getTrack, TRACKS, type Track } from './tracks';

/**
 * Curated semantic relationship graph driving cross-track internal links
 * across all 252 lesson pages, 48 interview hubs, and 48 quiz pages.
 */
const RELATED_MAP: Record<string, string[]> = {
  dbms: ['postgresql', 'mongodb-redis-nosql', 'system-design'],
  os: ['coa-toc', 'cn', 'cpp'],
  cn: ['cybersecurity-appsec', 'devops', 'system-design'],
  'compiler-design': ['coa-toc', 'rust', 'cpp'],
  'coa-toc': ['os', 'compiler-design', 'daa'],
  daa: ['service-placements', 'system-design', 'python'],
  'aptitude-reasoning': ['discrete-math-verbal', 'service-placements', 'daa'],
  'discrete-math-verbal': ['aptitude-reasoning', 'coa-toc', 'service-placements'],
  'service-placements': ['aptitude-reasoning', 'discrete-math-verbal', 'behavioral-hr'],
  'software-engineering': ['testing-qa', 'system-design', 'devops'],
  'spring-boot': ['java', 'microservices-kafka', 'postgresql'],
  'php-laravel': ['postgresql', 'nodejs-apis', 'testing-qa'],
  'fastapi-django': ['python', 'postgresql', 'devops'],
  'react-nextjs': ['javascript', 'html-css', 'angular-vue'],
  'angular-vue': ['react-nextjs', 'javascript', 'html-css'],
  'kotlin-flutter': ['react-native', 'react-nextjs', 'java'],
  'react-native': ['react-nextjs', 'kotlin-flutter', 'javascript'],
  'html-css': ['react-nextjs', 'javascript', 'angular-vue'],
  'system-design': ['faang-hld-cases', 'microservices-kafka', 'postgresql'],
  'faang-hld-cases': ['system-design', 'microservices-kafka', 'mongodb-redis-nosql'],
  'microservices-kafka': ['system-design', 'faang-hld-cases', 'devops'],
  devops: ['aws', 'azure-gcp', 'git-linux'],
  'ai-llm': ['prompt-eval-labs', 'data-science-ml', 'python'],
  'prompt-eval-labs': ['ai-llm', 'data-science-ml', 'cybersecurity-appsec'],
  aws: ['azure-gcp', 'devops', 'cybersecurity-appsec'],
  'azure-gcp': ['aws', 'devops', 'spark-airflow'],
  salesforce: ['java', 'javascript', 'plsql-mysql-enterprise'],
  'git-linux': ['devops', 'os', 'cybersecurity-appsec'],
  postgresql: ['dbms', 'plsql-mysql-enterprise', 'system-design'],
  'plsql-mysql-enterprise': ['dbms', 'postgresql', 'bi-excel-analytics'],
  'data-science-ml': ['spark-airflow', 'ai-llm', 'python'],
  'spark-airflow': ['data-science-ml', 'microservices-kafka', 'aws'],
  'bi-excel-analytics': ['data-science-ml', 'spark-airflow', 'dbms'],
  'deeplearning-pytorch': ['data-science-ml', 'ai-llm', 'python'],
  'nodejs-apis': ['javascript', 'mongodb-redis-nosql', 'microservices-kafka'],
  'mongodb-redis-nosql': ['elasticsearch', 'postgresql', 'system-design'],
  elasticsearch: ['mongodb-redis-nosql', 'ai-llm', 'microservices-kafka'],
  'behavioral-hr': ['amazon-lp', 'service-placements', 'system-design'],
  'amazon-lp': ['behavioral-hr', 'faang-hld-cases', 'system-design'],
  'testing-qa': ['software-engineering', 'devops', 'nodejs-apis'],
  'cybersecurity-appsec': ['cn', 'aws', 'prompt-eval-labs'],
  java: ['spring-boot', 'daa', 'csharp-dotnet'],
  javascript: ['react-nextjs', 'nodejs-apis', 'html-css'],
  python: ['fastapi-django', 'data-science-ml', 'ai-llm'],
  cpp: ['rust', 'os', 'daa'],
  go: ['microservices-kafka', 'devops', 'rust'],
  rust: ['cpp', 'go', 'os'],
  'csharp-dotnet': ['java', 'spring-boot', 'azure-gcp']
};

export function getRelatedTracks(trackId: string, limit = 3): Track[] {
  const current = getTrack(trackId);
  const candidateIds = RELATED_MAP[trackId] ?? [];
  const picked: Track[] = [];
  const seen = new Set<string>([trackId]);

  for (const id of candidateIds) {
    if (seen.has(id)) continue;
    const t = getTrack(id);
    if (t) {
      picked.push(t);
      seen.add(id);
    }
    if (picked.length >= limit) return picked;
  }

  // Fallback to same category, then global order
  for (const t of TRACKS) {
    if (seen.has(t.id)) continue;
    if (current && t.category === current.category) {
      picked.push(t);
      seen.add(t.id);
    }
    if (picked.length >= limit) return picked;
  }
  for (const t of TRACKS) {
    if (seen.has(t.id)) continue;
    picked.push(t);
    seen.add(t.id);
    if (picked.length >= limit) return picked;
  }
  return picked;
}
