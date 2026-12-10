// En dev : API sur le port 3000. En production : même origine par défaut (Docker, ou reverse proxy),
// sauf si VITE_API_URL est défini au build (ex : front et API sur deux domaines différents).
const BASE_URL = import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? "http://localhost:3000" : "");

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
  adminParticipantDetail(id) {
    return request(`/admin/participants/${id}`);
  }
};
