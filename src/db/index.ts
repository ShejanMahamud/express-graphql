import { Pool } from "pg";
export const pool = new Pool({
  host: "localhost",
  port: 5432,
  database: "bloggy",
  password: "36987",
  user: "postgres",
});
