export type SqlValue = string | number | null;
export type SqlRow = Record<string, SqlValue>;

export const SQL_DB: Record<string, SqlRow[]> = {
  users: [
    { id: 1, name: 'Aarav', track: 'Java', xp: 1420 },
    { id: 2, name: 'Maya', track: 'JavaScript', xp: 1980 },
    { id: 3, name: 'Rohan', track: 'DBMS', xp: 860 },
    { id: 4, name: 'Priya', track: 'Spring Boot', xp: 1650 },
    { id: 5, name: 'Zoya', track: 'OS', xp: 540 }
  ],
  courses: [
    { id: 101, title: 'Java 21 Core', level: 'Mid' },
    { id: 102, title: 'ES2025 Async', level: 'Mid' },
    { id: 103, title: 'DBMS & Indexing', level: 'Beginner' },
    { id: 104, title: 'Operating Systems', level: 'Mid' },
    { id: 105, title: 'Spring Boot 3.4', level: 'Senior' }
  ],
  enrollments: [
    { id: 1, user_id: 1, course_id: 101, progress: 100 },
    { id: 2, user_id: 1, course_id: 103, progress: 75 },
    { id: 3, user_id: 2, course_id: 102, progress: 90 },
    { id: 4, user_id: 2, course_id: 104, progress: 60 },
    { id: 5, user_id: 4, course_id: 105, progress: 85 },
    { id: 6, user_id: 4, course_id: 103, progress: 100 }
  ]
};

export interface SqlResult {
  cols: string[];
  rows: SqlRow[];
}

export function execMiniSql(raw: string): SqlResult {
  const cleaned = raw.replace(/--[^\n]*/g, ' ').replace(/;/g, '').replace(/\s+/g, ' ').trim();
  const selectMatch = cleaned.match(/^SELECT\s+(.+?)\s+FROM\s+(\w+)(?:\s+(?:AS\s+)?(\w+))?(.*)$/i);
  if (!selectMatch) {
    throw new Error('Supported subset: SELECT <cols> FROM <table> [JOIN ...] [WHERE ...] [GROUP BY ...] [ORDER BY ...]');
  }

  const [, rawCols, baseTableName, baseAliasRaw, tail] = selectMatch;
  const baseKey = baseTableName.toLowerCase();
  if (!SQL_DB[baseKey]) {
    throw new Error(`Unknown table "${baseTableName}". Available: ${Object.keys(SQL_DB).join(', ')}`);
  }

  const isKeyword = (s?: string) => Boolean(s && /^(LEFT|RIGHT|INNER|JOIN|WHERE|GROUP|ORDER)$/i.test(s));
  const baseAlias = baseAliasRaw && !isKeyword(baseAliasRaw) ? baseAliasRaw.toLowerCase() : baseKey;
  const rest = baseAliasRaw && isKeyword(baseAliasRaw) ? `${baseAliasRaw} ${tail}`.trim() : tail.trim();

  let rows: SqlRow[] = SQL_DB[baseKey].map((r) => {
    const obj: SqlRow = {};
    Object.entries(r).forEach(([k, v]) => {
      obj[`${baseAlias}.${k}`] = v;
      obj[k] = v;
    });
    return obj;
  });

  let cursor = rest;
  const joinRe = /^(LEFT|RIGHT|INNER)?\s*JOIN\s+(\w+)(?:\s+(?:AS\s+)?(\w+))?\s+ON\s+([\w.]+)\s*=\s*([\w.]+)/i;
  while (joinRe.test(cursor)) {
    const m = cursor.match(joinRe);
    if (!m) break;
    const jType = (m[1] || 'INNER').toUpperCase();
    const tName = m[2].toLowerCase();
    if (!SQL_DB[tName]) throw new Error(`Unknown joined table "${m[2]}"`);
    const tAlias = (m[3] || tName).toLowerCase();
    const lKey = m[4].toLowerCase();
    const rKey = m[5].toLowerCase();

    const nextRows: SqlRow[] = [];
    const rightMatched = new Set<number>();
    const rightNullTemplate: SqlRow = {};
    Object.keys(SQL_DB[tName][0] || {}).forEach((k) => {
      rightNullTemplate[`${tAlias}.${k}`] = null;
    });

    rows.forEach((lr) => {
      let matched = false;
      SQL_DB[tName].forEach((rr, rIdx) => {
        const rObj: SqlRow = {};
        Object.entries(rr).forEach(([k, v]) => {
          rObj[`${tAlias}.${k}`] = v;
        });
        const combined: SqlRow = { ...lr, ...rObj };
        if (combined[lKey] !== undefined && combined[lKey] === combined[rKey]) {
          nextRows.push(combined);
          matched = true;
          rightMatched.add(rIdx);
        }
      });
      if (!matched && jType === 'LEFT') {
        nextRows.push({ ...lr, ...rightNullTemplate });
      }
    });

    if (jType === 'RIGHT') {
      const leftNull: SqlRow = {};
      Object.keys(rows[0] || {}).forEach((k) => {
        leftNull[k] = null;
      });
      SQL_DB[tName].forEach((rr, rIdx) => {
        if (!rightMatched.has(rIdx)) {
          const rObj: SqlRow = {};
          Object.entries(rr).forEach(([k, v]) => {
            rObj[`${tAlias}.${k}`] = v;
          });
          nextRows.push({ ...leftNull, ...rObj });
        }
      });
    }

    rows = nextRows;
    cursor = cursor.slice(m[0].length).trim();
  }

  let orderCol: string | null = null;
  let orderDir: 'ASC' | 'DESC' = 'ASC';
  const orderM = cursor.match(/\bORDER\s+BY\s+([\w.]+)(?:\s+(ASC|DESC))?/i);
  if (orderM) {
    orderCol = orderM[1].toLowerCase();
    orderDir = (orderM[2] || 'ASC').toUpperCase() as 'ASC' | 'DESC';
    cursor = cursor.replace(orderM[0], '').trim();
  }

  let groupCol: string | null = null;
  const grpM = cursor.match(/\bGROUP\s+BY\s+([\w.]+)/i);
  if (grpM) {
    groupCol = grpM[1].toLowerCase();
    cursor = cursor.replace(grpM[0], '').trim();
  }

  const whereM = cursor.match(/\bWHERE\s+([\w.]+)\s*(IS\s+NOT\s+NULL|IS\s+NULL|>=|<=|!=|=|>|<)\s*([^ ]*)/i);
  if (whereM) {
    const col = whereM[1].toLowerCase();
    const op = whereM[2].toUpperCase().replace(/\s+/g, ' ');
    const rawVal = whereM[3].replace(/^['"]|['"]$/g, '');
    const numVal = Number(rawVal);
    const val: SqlValue = isNaN(numVal) || rawVal === '' ? rawVal : numVal;
    rows = rows.filter((r) => {
      const cv = r[col];
      if (op === 'IS NULL') return cv === null || cv === undefined;
      if (op === 'IS NOT NULL') return cv !== null && cv !== undefined;
      if (op === '=') return String(cv).toLowerCase() === String(val).toLowerCase();
      if (op === '!=') return String(cv).toLowerCase() !== String(val).toLowerCase();
      if (cv === null || cv === undefined || typeof val !== 'number') return false;
      const ncv = Number(cv);
      if (op === '>') return ncv > val;
      if (op === '<') return ncv < val;
      if (op === '>=') return ncv >= val;
      if (op === '<=') return ncv <= val;
      return true;
    });
  }

  const colSpecs = rawCols.split(',').map((s) => s.trim()).map((spec) => {
    const asM = spec.match(/^(.+?)\s+AS\s+(\w+)$/i);
    const expr = (asM ? asM[1] : spec).trim();
    const label = (asM ? asM[2] : spec.replace(/^[\w]+\./, '')).trim();
    return { expr, label };
  });

  let outRows: SqlRow[] = [];
  if (groupCol) {
    const groups = new Map<SqlValue, SqlRow[]>();
    rows.forEach((r) => {
      const key = r[groupCol!] ?? null;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(r);
    });
    groups.forEach((grpRows) => {
      const out: SqlRow = {};
      colSpecs.forEach(({ expr, label }) => {
        const fnM = expr.match(/^(COUNT|AVG|SUM)\(([\w.*]+)\)$/i);
        if (fnM) {
          const fn = fnM[1].toUpperCase();
          const target = fnM[2].toLowerCase();
          const vals = target === '*'
            ? grpRows.map(() => 1)
            : grpRows.map((g) => g[target]).filter((v) => v !== null && v !== undefined);
          if (fn === 'COUNT') out[label] = vals.length;
          else if (fn === 'SUM') out[label] = vals.reduce<number>((a, b) => a + Number(b), 0);
          else if (fn === 'AVG') {
            out[label] = vals.length
              ? Math.round((vals.reduce<number>((a, b) => a + Number(b), 0) / vals.length) * 10) / 10
              : null;
          }
        } else {
          out[label] = grpRows[0]?.[expr.toLowerCase()] ?? null;
        }
      });
      outRows.push(out);
    });
  } else {
    outRows = rows.map((r) => {
      const out: SqlRow = {};
      colSpecs.forEach(({ expr, label }) => {
        out[label] = r[expr.toLowerCase()] ?? null;
      });
      return out;
    });
  }

  if (orderCol) {
    const simpleOrder = orderCol.replace(/^[\w]+\./, '');
    outRows.sort((a, b) => {
      const av = a[orderCol!] ?? a[simpleOrder] ?? '';
      const bv = b[orderCol!] ?? b[simpleOrder] ?? '';
      if (av < bv) return orderDir === 'ASC' ? -1 : 1;
      if (av > bv) return orderDir === 'ASC' ? 1 : -1;
      return 0;
    });
  }

  return { cols: colSpecs.map((c) => c.label), rows: outRows };
}
