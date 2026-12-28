import { useEffect, useState } from "react";
import { api, getToken } from "../services/api";

function cachedUser() {
    if (!getToken()) return null;
    try {
        return JSON.parse(localStorage.getItem("pizza-user")) || { role: "CUSTOMER" };
    } catch {
        return { role: "CUSTOMER" };
    }
}

export function useCurrentUser() {
    const [user, setUser] = useState(cachedUser);

    useEffect(() => {
        let active = true;
        const refresh = async () => {
            const cached = cachedUser();
            if (!cached) {
                if (active) setUser(null);
                return;
            }
            if (active) setUser(cached);
            try {
                const current = await api("/auth/me");
                if (active) {
                    localStorage.setItem("pizza-user", JSON.stringify(current));
                    setUser(current);
                }
            } catch {
                // Keep a saved session through a temporary server outage; api() clears it on 401.
                if (active) setUser(cachedUser());
            }
        };
        const onAuthChange = () => { void refresh(); };
        void refresh();
        window.addEventListener("pizza-auth-change", onAuthChange);
        window.addEventListener("storage", onAuthChange);
        return () => {
            active = false;
            window.removeEventListener("pizza-auth-change", onAuthChange);
            window.removeEventListener("storage", onAuthChange);
        };
    }, []);

    return user;
}
