export type PlaygroundLang = 'js' | 'html' | 'sql';

export interface PlaygroundPreset {
  lang: PlaygroundLang;
  label: string;
  code: string;
}

export const PLAYGROUND_PRESETS: Record<string, PlaygroundPreset> = {
  'js-event-loop': {
    lang: 'js',
    label: 'JS: Event Loop Priority Order',
    code: `console.log("1. Synchronous start");

setTimeout(() => {
  console.log("4. Macrotask (setTimeout 0ms)");
}, 0);

Promise.resolve()
  .then(() => {
    console.log("3a. Microtask #1 (Promise.then)");
    return "chained";
  })
  .then((v) => console.log("3b. Microtask #2 (" + v + ")"));

queueMicrotask(() => console.log("3c. queueMicrotask"));
console.log("2. Synchronous end");`
  },
  'js-dijkstra': {
    lang: 'js',
    label: 'DAA: Dijkstra Shortest Paths',
    code: `function dijkstra(graph, start) {
  const dist = {};
  const visited = new Set();
  for (const node of Object.keys(graph)) dist[node] = Infinity;
  dist[start] = 0;

  while (visited.size < Object.keys(graph).length) {
    let cur = null;
    for (const node of Object.keys(dist)) {
      if (!visited.has(node) && (cur === null || dist[node] < dist[cur])) cur = node;
    }
    if (cur === null || dist[cur] === Infinity) break;
    visited.add(cur);
    for (const [next, w] of graph[cur]) {
      if (dist[cur] + w < dist[next]) dist[next] = dist[cur] + w;
    }
  }
  return dist;
}

const graph = {
  A: [["B", 4], ["C", 2]],
  B: [["C", 1], ["D", 5]],
  C: [["B", 1], ["D", 8], ["E", 10]],
  D: [["E", 2]],
  E: []
};
console.log("Shortest distances from A:", dijkstra(graph, "A"));`
  },
  'js-closures': {
    lang: 'js',
    label: 'JS: Closure Rate Limiter',
    code: `function createRateLimiter(maxCalls) {
  let count = 0;
  return (route) => {
    if (count >= maxCalls) return route + " -> 429 Too Many Requests";
    count++;
    return route + " -> 200 OK (" + count + "/" + maxCalls + ")";
  };
}
const api = createRateLimiter(2);
console.log(api("GET /api/courses"));
console.log(api("GET /api/profile"));
console.log(api("DELETE /api/users/5"));`
  },
  'html-card': {
    lang: 'html',
    label: 'HTML/CSS: Docs Callout Card',
    code: `<style>
  body { font-family: system-ui, sans-serif; padding: 20px; background: #f4f6f9; color: #16202a; }
  .card { max-width: 360px; margin: auto; padding: 20px; background: #fff; border: 1px solid #dbe2ea; border-radius: 12px; }
  .tag { display: inline-block; font-size: 12px; font-weight: 600; color: #0f766e; background: #ccfbf1; padding: 2px 8px; border-radius: 999px; }
  h2 { margin: 10px 0 6px; font-size: 19px; }
  p { margin: 0 0 14px; font-size: 14px; color: #475569; line-height: 1.5; }
  button { background: #0f766e; color: #fff; border: 0; padding: 8px 14px; border-radius: 8px; font-weight: 600; cursor: pointer; }
</style>
<div class="card">
  <span class="tag">Spring Boot 3.4</span>
  <h2>Layered REST Lab</h2>
  <p>Edit this HTML/CSS directly and hit Run to inspect changes immediately.</p>
  <button onclick="this.textContent='Marked Complete'">Complete Lesson</button>
</div>`
  },
  'sql-left-join': {
    lang: 'sql',
    label: 'SQL: LEFT JOIN Users & Courses',
    code: `SELECT u.name, c.title, e.progress
FROM users u
LEFT JOIN enrollments e ON u.id = e.user_id
LEFT JOIN courses c ON e.course_id = c.id
ORDER BY u.name ASC;`
  },
  'sql-anti-join': {
    lang: 'sql',
    label: 'SQL: Anti-Join (Unenrolled Users)',
    code: `SELECT u.name, u.track
FROM users u
LEFT JOIN enrollments e ON u.id = e.user_id
WHERE e.user_id IS NULL;`
  },
  'sql-group-by': {
    lang: 'sql',
    label: 'SQL: GROUP BY + AVG Progress',
    code: `SELECT c.title, COUNT(e.id) AS learners, AVG(e.progress) AS avg_progress
FROM courses c
LEFT JOIN enrollments e ON c.id = e.course_id
GROUP BY c.title
ORDER BY learners DESC;`
  }
};
