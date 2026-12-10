import app from "./app.js";
import { config } from "./config/env.js";

app.listen(config.port, () => {
  console.log(`API disponible sur http://localhost:${config.port}`);
});
