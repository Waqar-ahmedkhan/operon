import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

import * as schema from "./schema";

const databaseUrl =
  process.env.DATABASE_URL ||
  "postgresql://postgres:postgres@localhost:5432/postgres"

// Pooled HTTP connection — safe for serverless/edge and Next.js Server Components.
const sql = neon(databaseUrl)

export const db = drizzle({ client: sql, schema, casing: "snake_case" })

export { schema };
