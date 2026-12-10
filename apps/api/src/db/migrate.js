import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { db } from "./client.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const schema = readFileSync(join(__dirname, "schema.sql"), "utf-8");

async function migrate() {
  await db.executeMultiple(schema);
  console.log("Migration appliquée avec succès.");
}

migrate()
  .catch((err) => {
    console.error("Échec de la migration :", err);
    process.exitCode = 1;
  })
  .finally(() => db.close());
