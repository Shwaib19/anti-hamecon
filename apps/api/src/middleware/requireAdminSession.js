export function requireAdminSession(req, res, next) {
  if (req.signedCookies?.admin_session === "1") {
    return next();
  }
  res.status(401).json({ error: "Non authentifié" });
}
