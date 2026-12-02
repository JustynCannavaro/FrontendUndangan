const BASE = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api").replace(/\/$/, "");

const TOKEN_KEY = "wm_admin_token";

export function getToken() {
  return sessionStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) sessionStorage.setItem(TOKEN_KEY, token);
  else sessionStorage.removeItem(TOKEN_KEY);
}

export class ApiError extends Error {
  constructor(message, status, payload) {
    super(message);
    this.status = status;
    this.payload = payload;
  }
}

export async function api(path, options = {}) {
  const { method = "GET", body, form, raw = false, token, headers: extra } = options;

  const headers = { Accept: "application/json", ...(extra || {}) };
  if (body !== undefined) headers["Content-Type"] = "application/json";

  const auth = token === undefined ? getToken() : token;
  if (auth) headers.Authorization = `Bearer ${auth}`;

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    credentials: "include",
    body: form ? form : body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    let payload = null;
    try {
      payload = await res.json();
    } catch {
      /* non-json error */
    }
    const message =
      payload?.message ||
      (payload?.errors ? Object.values(payload.errors).flat()[0] : null) ||
      `Permintaan gagal (${res.status})`;
    throw new ApiError(message, res.status, payload);
  }

  if (raw) return res;

  const type = res.headers.get("content-type") || "";
  return type.includes("application/json") ? res.json() : res.text();
}

/* ---------- Publik ---------- */

export const getEvent = (slug) => api(`/events/${encodeURIComponent(slug)}`);
export const sendRsvp = (slug, body) => api(`/events/${slug}/rsvps`, { method: "POST", body });
export const sendGuestbook = (slug, body) =>
  api(`/events/${slug}/guestbook`, { method: "POST", body });

export const guestSessionStatus = (slug) => api(`/events/${slug}/guest-session`);
export const startGuestSession = (slug, code) =>
  api(`/events/${slug}/guest-access`, { method: "POST", body: { code } });
export const endGuestSession = (slug) =>
  api(`/events/${slug}/guest-session`, { method: "DELETE" });

export const getGallery = (slug, page = 1) =>
  api(`/events/${slug}/gallery?page=${page}`);
export const uploadMedia = (slug, file) => {
  const form = new FormData();
  form.append("file", file);
  return api(`/events/${slug}/media`, { method: "POST", form });
};

export const mediaUrl = (id) => `${BASE}/media/${id}`;

/* ---------- Admin ---------- */

export const login = (email, password) =>
  api("/login", { method: "POST", body: { email, password }, token: null });
export const logout = () => api("/logout", { method: "POST" });
export const me = () => api("/me");

export const adminDashboard = () => api("/admin/dashboard");
export const adminEvents = () => api("/admin/events");
export const adminEvent = (id) => api(`/admin/events/${id}`);
export const createEvent = (body) => api("/admin/events", { method: "POST", body });
export const updateEvent = (id, body) =>
  api(`/admin/events/${id}`, { method: "PATCH", body });
export const deleteEvent = (id) => api(`/admin/events/${id}`, { method: "DELETE" });
export const togglePublish = (id) =>
  api(`/admin/events/${id}/publish`, { method: "POST" });
export const rotateCode = (id) =>
  api(`/admin/events/${id}/access-code`, { method: "POST" });
export const adminAudit = (id) => api(`/admin/events/${id}/audit`);

export const adminRsvps = (id) => api(`/admin/events/${id}/rsvps`);
export const addRsvp = (id, body) =>
  api(`/admin/events/${id}/rsvps`, { method: "POST", body });
export const exportRsvps = (id) =>
  api(`/admin/events/${id}/rsvps/export`, { raw: true });

export const adminGuestbook = (id, status) =>
  api(`/admin/events/${id}/guestbook${status ? `?status=${status}` : ""}`);
export const moderateGuestbook = (entryId, status) =>
  api(`/admin/guestbook/${entryId}`, { method: "PATCH", body: { status } });
export const deleteGuestbook = (entryId) =>
  api(`/admin/guestbook/${entryId}`, { method: "DELETE" });

export const adminMedia = (id, params = {}) => {
  const q = new URLSearchParams(params).toString();
  return api(`/admin/events/${id}/media${q ? `?${q}` : ""}`);
};
export const moderateMedia = (mediaId, body) =>
  api(`/admin/media/${mediaId}`, { method: "PATCH", body });
export const bulkModerateMedia = (id, ids, status) =>
  api(`/admin/events/${id}/media/bulk`, { method: "POST", body: { ids, status } });
export const deleteMedia = (mediaId) =>
  api(`/admin/media/${mediaId}`, { method: "DELETE" });

export const adminGifts = (id) => api(`/admin/events/${id}/gifts`);
export const addGift = (id, body) =>
  api(`/admin/events/${id}/gifts`, { method: "POST", body });
export const verifyGift = (giftId, status) =>
  api(`/admin/gifts/${giftId}`, { method: "PATCH", body: { status } });
export const addGiftInfo = (id, body) =>
  api(`/admin/events/${id}/gift-infos`, { method: "POST", body });
export const deleteGiftInfo = (infoId) =>
  api(`/admin/gift-infos/${infoId}`, { method: "DELETE" });

export async function authedBlobUrl(path) {
  const res = await api(path, { raw: true });
  return URL.createObjectURL(await res.blob());
}
