import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { env } from '@/lib/env';
import * as schema from './schema';

const fallbackConnection = 'postgresql://postgres:postgres@localhost:5432/lasa_dev';

const globalForDb = globalThis as typeof globalThis & { lasaPool?: Pool };

export const pool =
  globalForDb.lasaPool ??
  new Pool({
    connectionString: env.DATABASE_URL ?? fallbackConnection,
    max: 5,
  });

if (process.env.NODE_ENV !== 'production') {
  globalForDb.lasaPool = pool;
}

export const db = drizzle(pool, { schema });
