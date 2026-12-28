import { Pool } from "pg";

const g = globalThis as unknown as { pool?: Pool };
export const pool = (g.pool ??= new Pool({ connectionString: process.env.DATABASE_URL?.replace(/sslmode=(prefer|require|verify-ca)\b/, "sslmode=verify-full") }));
export const q = async <T = Record<string, unknown>>(sql: string, args: unknown[] = []) =>
  (await pool.query(sql, args)).rows as T[];
