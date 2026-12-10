import { config } from "../config/env.js";

const SESSION_MAX_AGE_MS = 12 * 60 * 60 * 1000; // 12h

export function checkAdminPassword(password) {
  return Boolean(password) && password === config.admin.password;
}

export function setAdminSessionCookie(req, res) {
  res.cookie("admin_session", "1", {
    signed: true,
    httpOnly: true,
    sameSite: "lax",
    // « Secure » seulement si la connexion est réellement en HTTPS (req.secure, qui tient compte de
    // X-Forwarded-Proto grâce à « trust proxy »). Un navigateur refuse de stocker un cookie Secure reçu
    // en HTTP : le login semblerait réussir puis chaque requête suivante serait rejetée (401).
    secure: req.secure,
    maxAge: SESSION_MAX_AGE_MS
  });
}

export function clearAdminSessionCookie(res) {
  res.clearCookie("admin_session");
}
