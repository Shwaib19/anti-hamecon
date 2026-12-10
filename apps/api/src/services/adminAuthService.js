import { config } from "../config/env.js";

const SESSION_MAX_AGE_MS = 12 * 60 * 60 * 1000; // 12h

export function checkAdminPassword(password) {
  return Boolean(password) && password === config.admin.password;
}

export function setAdminSessionCookie(res) {
  res.cookie("admin_session", "1", {
    signed: true,
    httpOnly: true,
    sameSite: "lax",
    secure: config.nodeEnv === "production",
    maxAge: SESSION_MAX_AGE_MS
  });
}

export function clearAdminSessionCookie(res) {
  res.clearCookie("admin_session");
}
