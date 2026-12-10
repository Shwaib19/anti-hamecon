import { scenarios } from "@luc/shared/scenarios.js";
import { db } from "../db/client.js";
import { HttpError } from "../middleware/errorHandler.js";

export async function createParticipant({ prenomPseudo, clubFonction }) {
  if (!prenomPseudo || !prenomPseudo.trim()) {
    throw new HttpError(400, "Le prénom ou pseudo est requis.");
  }

  const result = await db.execute({
    sql: "INSERT INTO participants (prenom_pseudo, club_fonction) VALUES (?, ?)",
    args: [prenomPseudo.trim(), clubFonction?.trim() || null]
  });

  return { participantId: Number(result.lastInsertRowid) };
}

export async function submitAnswers(participantId, submittedAnswers) {
  if (!Array.isArray(submittedAnswers) || submittedAnswers.length === 0) {
    throw new HttpError(400, "Aucune réponse soumise.");
  }

  const participant = await db.execute({
    sql: "SELECT id FROM participants WHERE id = ?",
    args: [participantId]
  });
  if (participant.rows.length === 0) {
    throw new HttpError(404, "Participant introuvable.");
  }

  const graded = submittedAnswers.map(({ scenarioId, selectedOptionIndex }) => {
    const scenario = scenarios.find((s) => s.id === scenarioId);
    if (!scenario || !scenario.options[selectedOptionIndex]) {
      throw new HttpError(400, `Réponse invalide pour le scénario ${scenarioId}.`);
    }
    return {
      scenarioId,
      selectedOptionIndex,
      isCorrect: scenario.options[selectedOptionIndex].correct ? 1 : 0
    };
  });

  const score = graded.reduce((sum, a) => sum + a.isCorrect, 0);

  const statements = graded.map((a) => ({
    sql: `INSERT INTO answers (participant_id, scenario_id, selected_option_index, is_correct)
          VALUES (?, ?, ?, ?)
          ON CONFLICT (participant_id, scenario_id)
          DO UPDATE SET selected_option_index = excluded.selected_option_index, is_correct = excluded.is_correct`,
    args: [participantId, a.scenarioId, a.selectedOptionIndex, a.isCorrect]
  }));

  statements.push({
    sql: "UPDATE participants SET score = ?, completed_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ?",
    args: [score, participantId]
  });

  await db.batch(statements, "write");

  return {
    score,
    total: scenarios.length,
    perScenario: graded.map(({ scenarioId, isCorrect }) => ({ scenarioId, correct: Boolean(isCorrect) }))
  };
}
