import { Router } from "express";
import { participantsRouter } from "./participants.js";
import { submissionsRouter } from "./submissions.js";
import { adminAuthRouter } from "./adminAuth.js";
import { adminDataRouter } from "./adminData.js";

export const apiRouter = Router();

apiRouter.get("/health", (req, res) => res.json({ ok: true }));

apiRouter.use(participantsRouter);
apiRouter.use(submissionsRouter);
apiRouter.use(adminAuthRouter);
apiRouter.use(adminDataRouter);
