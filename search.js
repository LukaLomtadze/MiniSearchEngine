import { pool } from "./db.js";

export async function searchUsers(query) {
  const tokens = query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  const sql = `
    SELECT
      id,
      first_name,
      last_name,
      (
        similarity(first_name || ' ' || last_name, $1) * 0.6 +
        similarity(first_name, $1) * 0.2 +
        similarity(last_name, $1) * 0.2
      ) AS score
    FROM users
    WHERE
      ${tokens.map((_, i) => `
        (
          first_name % $${i + 2}
          OR last_name % $${i + 2}
          OR (first_name || ' ' || last_name) % $${i + 2}
        )
      `).join(" AND ")}
    ORDER BY score DESC
    LIMIT 20;
  `;

  const values = [query, ...tokens];
  const { rows } = await pool.query(sql, values);

  return rows;
}
