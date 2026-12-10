import "dotenv/config";

// Le jeton Turso n'est utile que pour une base distante (libsql://...), pas pour un fichier local
const isLocalDb = (process.env.TURSO_DATABASE_URL || "").startsWith("file:");

function required(name) {
  const value = process.env[name];
  if (!value && process.env.NODE_ENV !== "test" && !(name === "TURSO_AUTH_TOKEN" && isLocalDb)) {
    console.warn(`[config] variable d'environnement manquante : ${name}`);
  }
  return value;
}

export const config = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  // Plusieurs origines possibles, séparées par des virgules (ex : "https://quiz.exemple.org,https://www.exemple.org")
  corsOrigin: (process.env.CORS_ORIGIN || "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
  turso: {
    url: required("TURSO_DATABASE_URL"),
    authToken: required("TURSO_AUTH_TOKEN")
  },
  admin: {
    password: required("ADMIN_PASSWORD"),
    sessionSecret: required("ADMIN_SESSION_SECRET")
  }
};
