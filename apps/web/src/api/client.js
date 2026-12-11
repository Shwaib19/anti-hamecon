// En dev : API sur le port 3000. En production : même origine par défaut (Docker, ou reverse proxy),
// sauf si VITE_API_URL est défini au build (ex : front et API sur deux domaines différents).
// Garde-fou : une adresse localhost intégrée au build (fichier .env de dev oublié) est ignorée dès que
// la page n'est pas elle-même servie depuis localhost, sinon le site déployé appellerait l'ordinateur du visiteur.
const configured = import.meta.env.VITE_API_URL;
const isLocalhostUrl = (url) => /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(url ?? "");
const pageIsLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
const useConfigured = configured != null && !(isLocalhostUrl(configured) && !pageIsLocal);
// Le repli sur localhost:3000 n'existe que pour le développement, et seulement si la page est elle-même
// sur localhost : un build mal configuré (NODE_ENV=development injecté par la plateforme) ne peut ainsi
// jamais faire appeler l'ordinateur du visiteur.
const BASE_URL = useConfigured ? configured : import.meta.env.DEV && pageIsLocal ? "http://localhost:3000" : "";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}/api${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    ...options
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const error = new Error(data?.error || `Erreur ${res.status}`);
    error.status = res.status;
    throw error;
  }

  return data;
}

export const api = {
  registerParticipant(prenomPseudo, clubFonction) {
    return request("/participants", {
      method: "POST",
      body: JSON.stringify({ prenomPseudo, clubFonction })
    });
  },
  submitAnswers(participantId, answers) {
    return request(`/participants/${participantId}/answers`, {
      method: "POST",
      body: JSON.stringify({ answers })
    });
  },
  adminLogin(password) {
    return request("/admin/login", { method: "POST", body: JSON.stringify({ password }) });
  },
  adminLogout() {
    return request("/admin/logout", { method: "POST" });
  },
  adminSession() {
    return request("/admin/session");
  },
  adminStats() {
    return request("/admin/stats");
  },
  adminParticipants() {
    return request("/admin/participants");
  },
  adminClearData() {
    return request("/admin/data", { method: "DELETE" });
  },
  adminParticipantDetail(id) {
    return request(`/admin/participants/${id}`);
  }
};
