import { Router } from "express";
import { checkAdminPassword, setAdminSessionCookie, clearAdminSessionCookie } from "../services/adminAuthService.js";

export const adminAuthRouter = Router();

adminAuthRouter.post("/admin/login", (req, res) => {
  const { password } = req.body ?? {};
  if (!checkAdminPassword(password)) {
    return res.status(401).json({ error: "Mot de passe incorrect." });
  }
  setAdminSessionCookie(req, res);
  res.json({ authenticated: true });
});

adminAuthRouter.post("/admin/logout", (req, res) => {
  clearAdminSessionCookie(res);
  res.json({ authenticated: false });
});

adminAuthRouter.get("/admin/session", (req, res) => {
  res.json({ authenticated: req.signedCookies?.admin_session === "1" });
});
