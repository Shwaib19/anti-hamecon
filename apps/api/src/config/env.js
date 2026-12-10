import "dotenv/config";

function required(name) {
  const value = process.env[name];
  if (!value && process.env.NODE_ENV !== "test") {
    console.warn(`[config] variable d'environnement manquante : ${name}`);
  }
  return value;
}

export const config = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:5173",
  turso: {
    url: required("TURSO_DATABASE_URL"),
    authToken: required("TURSO_AUTH_TOKEN")
  },
  admin: {
    password: required("ADMIN_PASSWORD"),
    sessionSecret: required("ADMIN_SESSION_SECRET")
  }
};
