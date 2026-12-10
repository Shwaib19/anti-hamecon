import { Router } from "express";
import { createParticipant } from "../services/participantsService.js";

export const participantsRouter = Router();

participantsRouter.post("/participants", async (req, res, next) => {
  try {
    const { prenomPseudo, clubFonction } = req.body ?? {};
    const result = await createParticipant({ prenomPseudo, clubFonction });
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
});
