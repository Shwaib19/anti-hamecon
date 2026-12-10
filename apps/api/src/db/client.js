import { createClient } from "@libsql/client";
import { config } from "../config/env.js";

export const db = createClient({
  url: config.turso.url,
  authToken: config.turso.authToken
});
