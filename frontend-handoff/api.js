// Put in frontend/src/lib/api.js
const BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

function sessionId() {
  let id = localStorage.getItem("br_session");
  if (!id) localStorage.setItem("br_session", (id = crypto.randomUUID()));
  return id;
}

async function call(path, method = "GET", body) {
  const res = await fetch(BASE + path, {
    method,
    headers: { "Content-Type": "application/json", "X-Session-Id": sessionId() },
    body: body && JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(typeof err.detail === "string" ? err.detail : "Please check your input and try again.");
  }
  return res.status === 204 ? null : res.json();
}

export const api = {
  list: () => call("/api/projects"),
  get: (id) => call(`/api/projects/${id}`),
  create: (data) => call("/api/projects", "POST", { ...data, deadline: data.deadline || null }),
  reply: (id, text) => call(`/api/projects/${id}/reply`, "POST", { text }),
  saveBrief: (id, brief) => call(`/api/projects/${id}/brief`, "PUT", { brief }),
  remove: (id) => call(`/api/projects/${id}`, "DELETE"),
};
