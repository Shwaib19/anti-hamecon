import { Router } from "express";
import { submitAnswers } from "../services/participantsService.js";
import { HttpError } from "../middleware/errorHandler.js";

export const submissionsRouter = Router();

submissionsRouter.post("/participants/:id/answers", async (req, res, next) => {
  try {
    const participantId = Number(req.params.id);
    if (!Number.isInteger(participantId)) {
      throw new HttpError(400, "Identifiant de participant invalide.");
    }
    const { answers } = req.body ?? {};
    const result = await submitAnswers(participantId, answers);
    res.json(result);
  } catch (err) {
    next(err);
  }
});
