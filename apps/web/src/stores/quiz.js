import { defineStore } from "pinia";
import { scenarios } from "@luc/shared/scenarios.js";
import { api } from "../api/client.js";

function shuffled(length) {
  const indexes = Array.from({ length }, (_, i) => i);
  for (let i = indexes.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexes[i], indexes[j]] = [indexes[j], indexes[i]];
  }
  return indexes;
}

export const useQuizStore = defineStore("quiz", {
  state: () => ({
    participantId: null,
    prenomPseudo: "",
    clubFonction: "",
    currentStep: 1,
    answers: {}, // scenarioId -> index d'origine de l'option choisie
    optionOrder: {}, // scenarioId -> ordre d'affichage (liste d'index d'origine)
    result: null // { score, total, perScenario } rempli après soumission
  }),

  getters: {
    orderFor: (state) => (scenario) =>
      state.optionOrder[scenario.id] ?? scenario.options.map((_, i) => i),

    totalSteps: () => scenarios.length,
    currentScenario(state) {
      return scenarios[state.currentStep - 1];
    },
    localScore(state) {
      return Object.entries(state.answers).reduce((sum, [scenarioId, optionIndex]) => {
        const scenario = scenarios.find((s) => s.id === Number(scenarioId));
        return sum + (scenario?.options[optionIndex]?.correct ? 1 : 0);
      }, 0);
    },
    isLastStep(state) {
      return state.currentStep >= scenarios.length;
    }
  },

  actions: {
    async register(prenomPseudo, clubFonction) {
      const { participantId } = await api.registerParticipant(prenomPseudo, clubFonction);
      this.participantId = participantId;
      this.prenomPseudo = prenomPseudo;
      this.clubFonction = clubFonction;
      this.optionOrder = Object.fromEntries(scenarios.map((s) => [s.id, shuffled(s.options.length)]));
    },

    answerCurrent(selectedOptionIndex) {
      this.answers[this.currentScenario.id] = selectedOptionIndex;
    },

    goToNextStep() {
      if (!this.isLastStep) {
        this.currentStep += 1;
      }
    },

    async finish() {
      const payload = scenarios.map((s) => ({
        scenarioId: s.id,
        selectedOptionIndex: this.answers[s.id]
      }));
      this.result = await api.submitAnswers(this.participantId, payload);
      return this.result;
    },

    reset() {
      this.participantId = null;
      this.prenomPseudo = "";
      this.clubFonction = "";
      this.currentStep = 1;
      this.answers = {};
      this.optionOrder = {};
      this.result = null;
    }
  }
});
