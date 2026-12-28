const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";
const TOKEN_KEY = "pizza-token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const saveAuth = ({ token, user }) => {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    if (user) localStorage.setItem("pizza-user", JSON.stringify(user));
    window.dispatchEvent(new Event("pizza-auth-change"));
};
export const clearAuth = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem("pizza-user");
    window.dispatchEvent(new Event("pizza-auth-change"));
};

export async function api(path, options = {}) {
    const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
    let response;
    try {
        response = await fetch(`${API_BASE}${path}`, { ...options, headers, signal: AbortSignal.timeout(8000) });
    } catch (error) {
        if (error.name === "TimeoutError" || error.name === "AbortError") throw new Error("The Pizza Pete server took too long to respond. Start the IntelliJ backend on port 8080.");
        throw new Error("Cannot reach the Pizza Pete server. Check that IntelliJ is running on port 8080.");
    }
    const data = response.status === 204 ? null : await response.json().catch(() => null);
    if (!response.ok) {
        if (response.status === 401 && token) clearAuth();
        throw new Error(data?.message || `Request failed (${response.status})`);
    }
    return data;
}

export async function signIn(email, password) {
    const result = await api("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
    saveAuth(result);
    return result.user;
}

export async function signUp(fullName, email, password) {
    const result = await api("/auth/signup", { method: "POST", body: JSON.stringify({ fullName, email, password }) });
    saveAuth(result);
    return result.user;
}

export async function getProfilePhoto() {
    const token = getToken();
    const response = await fetch(`${API_BASE}/users/me/photo`, { headers: token ? { Authorization: `Bearer ${token}` } : {}, signal: AbortSignal.timeout(8000) });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`Could not load profile photo (${response.status})`);
    return response.blob();
}

export async function uploadProfilePhoto(file) {
    const form = new FormData();
    form.append("photo", file);
    const token = getToken();
    const response = await fetch(`${API_BASE}/users/me/photo`, {
        method: "PUT",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: form,
        signal: AbortSignal.timeout(8000)
    });
    const data = await response.json().catch(() => null);
    if (!response.ok) throw new Error(data?.message || `Photo upload failed (${response.status})`);
    return data;
}
