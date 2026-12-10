import { existsSync } from "node:fs";
import { join } from "node:path";
import express from "express";
import app from "./app.js";
import { config } from "./config/env.js";

// Mode « tout-en-un » (Docker / VPS) : si WEB_DIST_DIR pointe vers le build du front,
// l'API sert aussi l'application Vue. Sans cette variable, seul /api est exposé (dev, Vercel).
const webDist = process.env.WEB_DIST_DIR;
if (webDist && !existsSync(join(webDist, "index.html"))) {
  // Mieux vaut échouer au démarrage que de tourner en silence avec l'API seule
  console.error(`WEB_DIST_DIR=${webDist} ne contient pas de build du front (index.html introuvable).`);
  process.exit(1);
}
if (webDist) {
  app.use(express.static(webDist, { index: false, maxAge: "1h" }));
  // Fallback SPA : toute route sans extension et hors /api renvoie index.html (vue-router gère l'URL
  // côté client). Un fichier manquant (/assets/x.js) reste un vrai 404.
  app.get(/^\/(?!api(\/|$))[^.]*$/, (req, res) => {
    res.sendFile(join(webDist, "index.html"));
  });
  console.log(`Front servi depuis ${webDist}`);
}

app.listen(config.port, () => {
  console.log(`API disponible sur http://localhost:${config.port}`);
});
