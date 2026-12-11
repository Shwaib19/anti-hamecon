import { Router } from "express";
import { scenarios } from "@luc/shared/scenarios.js";
import { db } from "../db/client.js";
import { requireAdminSession } from "../middleware/requireAdminSession.js";
import { HttpError } from "../middleware/errorHandler.js";

export const adminDataRouter = Router();

adminDataRouter.use(requireAdminSession);

adminDataRouter.get("/admin/stats", async (req, res, next) => {
  try {
    const [totals, perScenarioRows] = await Promise.all([
      db.execute(
        "SELECT COUNT(*) AS total, COUNT(completed_at) AS completed, AVG(score) AS avg_score FROM participants"
      ),
      db.execute(
        "SELECT scenario_id, COUNT(*) AS answered, SUM(CASE WHEN is_correct = 0 THEN 1 ELSE 0 END) AS failed FROM answers GROUP BY scenario_id"
      )
    ]);

    const row = totals.rows[0];
    const stats = new Map(perScenarioRows.rows.map((r) => [r.scenario_id, r]));

    res.json({
      totalParticipants: row.total,
      completedParticipants: row.completed,
      averageScore: row.avg_score === null ? null : Math.round(row.avg_score * 10) / 10,
      totalScenarios: scenarios.length,
      perScenario: scenarios.map((s) => {
        const r = stats.get(s.id);
        const answered = r?.answered ?? 0;
        const failed = r?.failed ?? 0;
        return {
          scenarioId: s.id,
          categorie: s.categorie,
          canal: s.canal,
          answered,
          failed,
          failRate: answered > 0 ? failed / answered : null
        };
      })
    });
  } catch (err) {
    next(err);
  }
});

adminDataRouter.get("/admin/participants", async (req, res, next) => {
  try {
    const result = await db.execute(
      "SELECT id, prenom_pseudo, club_fonction, score, total, created_at, completed_at FROM participants ORDER BY created_at DESC"
    );
    res.json(result.rows.map(toParticipantSummary));
  } catch (err) {
    next(err);
  }
});

adminDataRouter.get("/admin/participants/:id", async (req, res, next) => {
  try {
    const participantId = Number(req.params.id);
    if (!Number.isInteger(participantId)) {
      throw new HttpError(400, "Identifiant invalide.");
    }

    const participantResult = await db.execute({
      sql: "SELECT id, prenom_pseudo, club_fonction, score, total, created_at, completed_at FROM participants WHERE id = ?",
      args: [participantId]
    });
    if (participantResult.rows.length === 0) {
      throw new HttpError(404, "Participant introuvable.");
    }

    const answersResult = await db.execute({
      sql: "SELECT scenario_id, selected_option_index, is_correct FROM answers WHERE participant_id = ? ORDER BY scenario_id",
      args: [participantId]
    });

    const answers = answersResult.rows.map((row) => {
      const scenario = scenarios.find((s) => s.id === row.scenario_id);
      const correctIndex = scenario?.options.findIndex((o) => o.correct) ?? -1;
      return {
        scenarioId: row.scenario_id,
        question: scenario?.question ?? null,
        categorie: scenario?.categorie ?? null,
        selectedOptionIndex: row.selected_option_index,
        selectedOptionText: scenario?.options[row.selected_option_index]?.text ?? null,
        correctOptionText: correctIndex >= 0 ? scenario.options[correctIndex].text : null,
        isCorrect: Boolean(row.is_correct)
      };
    });

    res.json({
      ...toParticipantSummary(participantResult.rows[0]),
      answers
    });
  } catch (err) {
    next(err);
  }
});

adminDataRouter.delete("/admin/data", async (req, res, next) => {
  try {
    await db.batch(["DELETE FROM answers", "DELETE FROM participants"], "write");
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

function toParticipantSummary(row) {
  return {
    id: row.id,
    prenomPseudo: row.prenom_pseudo,
    clubFonction: row.club_fonction,
    score: row.score,
    total: row.total,
    createdAt: row.created_at,
    completedAt: row.completed_at
  };
}
