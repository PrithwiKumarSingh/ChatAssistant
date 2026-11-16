import "dotenv/config";
import { Client } from "pg";

const client = new Client({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 15000,
});

async function main() {
  console.log("Testing direct pg connection...");

  try {
    await client.connect();

    const result = await client.query("SELECT NOW()");

    console.log("PG CONNECTION SUCCESS");
    console.log(result.rows);
  } catch (error) {
    console.error("PG CONNECTION FAILED");
    console.error(error);
  } finally {
    await client.end().catch(() => {});
  }
}

main();