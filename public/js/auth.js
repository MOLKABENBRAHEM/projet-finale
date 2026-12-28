
/* ==========================================
   PIZZA PETE'S
   AUTHENTICATION SYSTEM
   Spring Boot + Spring Security + CSRF
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTS
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    const showSignup = document.getElementById("showSignup");
    const showLogin = document.getElementById("showLogin");

    const loginFormElement = document.getElementById("loginFormElement");
    const signupFormElement = document.getElementById("signupFormElement");

    const authMessage = document.getElementById("authMessage");

    const loginButton = document.getElementById("loginButton");
    const signupButton = document.getElementById("signupButton");

    let csrfData = null;

    // CHECK ELEMENTS
    if (
        !loginForm ||
        !signupForm ||
        !showSignup ||
        !showLogin ||
        !loginFormElement ||
        !signupFormElement ||
        !authMessage
    ) {
        console.error("Authentication: HTML elements missing.");
        return;
    }

    // ==========================================
    // SWITCH LOGIN / SIGNUP
    // ==========================================

    function displayLogin() {
        signupForm.classList.remove("active");
        loginForm.classList.add("active");
        clearMessage();
    }

    function displaySignup() {
        loginForm.classList.remove("active");
        signupForm.classList.add("active");
        clearMessage();
    }

    showSignup.addEventListener("click", displaySignup);
    showLogin.addEventListener("click", displayLogin);

    // ==========================================
    // MESSAGES
    // ==========================================

    function showMessage(message, success = false) {
        authMessage.textContent = message;
        authMessage.classList.add("visible");

        authMessage.style.color = success
            ? "#d7ad70"
            : "#ff765e";
    }

    function clearMessage() {
        authMessage.textContent = "";
        authMessage.classList.remove("visible");
    }

    // ==========================================
    // READ SERVER RESPONSE
    // ==========================================

    async function readResponse(response) {
        const contentType =
            response.headers.get("content-type") || "";

        if (contentType.includes("application/json")) {
            return await response.json();
        }

        return {};
    }

    // ==========================================
    // CSRF TOKEN
    // ==========================================

    async function loadCsrfToken() {

        const response = await fetch("/api/auth/csrf", {
            method: "GET",
            credentials: "same-origin",
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Impossible de charger le token CSRF.");
        }

        csrfData = await response.json();

        if (!csrfData.token || !csrfData.headerName) {
            throw new Error("Réponse CSRF invalide.");
        }

        return csrfData;
    }

    // ==========================================
    // LOGIN
    // ==========================================

    loginFormElement.addEventListener("submit", async (event) => {

        event.preventDefault();
        clearMessage();

        loginButton.disabled = true;
        loginButton.textContent = "CONNEXION...";

        try {

            if (!csrfData) {
                await loadCsrfToken();
            }

            const email =
                document.getElementById("loginEmail").value.trim();

            const password =
                document.getElementById("loginPassword").value;

            const rememberMe =
                document.getElementById("rememberMe").checked;

            const formData = new URLSearchParams();

            formData.append("email", email);
            formData.append("password", password);

            if (rememberMe) {
                formData.append("remember-me", "on");
            }

            const response = await fetch("/login", {
                method: "POST",
                credentials: "same-origin",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                    [csrfData.headerName]: csrfData.token
                },
                body: formData.toString(),
                redirect: "follow"
            });

            const finalUrl = new URL(response.url);

            const loginFailed =
                !response.ok ||
                finalUrl.searchParams.has("error") ||
                finalUrl.pathname.endsWith("/auth.html") ||
                finalUrl.pathname.endsWith("/login");

            if (loginFailed) {
                showMessage("E-mail ou mot de passe incorrect.");
                return;
            }

            showMessage("Connexion réussie ! Bienvenue.", true);

            // CUSTOMER DASHBOARD
            window.location.replace("/account.html");

        } catch (error) {

            console.error("Login error:", error);

            showMessage(
                "Impossible de se connecter. Vérifiez le serveur."
            );

        } finally {

            loginButton.disabled = false;
            loginButton.innerHTML =
                'SE CONNECTER <span>→</span>';

        }

    });

    // ==========================================
    // SIGN UP
    // ==========================================

    signupFormElement.addEventListener("submit", async (event) => {

        event.preventDefault();
        clearMessage();

        signupButton.disabled = true;
        signupButton.textContent = "CRÉATION DU COMPTE...";

        try {

            const name =
                document.getElementById("fullName").value.trim();

            const email =
                document.getElementById("signupEmail").value.trim();

            const password =
                document.getElementById("signupPassword").value;

            const confirmPassword =
                document.getElementById("confirmPassword").value;

            // VALIDATION

            if (name.length < 2) {
                showMessage("Veuillez saisir votre nom complet.");
                return;
            }

            if (password.length < 6) {
                showMessage(
                    "Le mot de passe doit contenir au moins 6 caractères."
                );
                return;
            }

            if (password !== confirmPassword) {
                showMessage(
                    "Les deux mots de passe ne correspondent pas."
                );
                return;
            }

            if (!csrfData) {
                await loadCsrfToken();
            }

            const response = await fetch("/api/auth/register", {
                method: "POST",
                credentials: "same-origin",
                headers: {
                    "Content-Type": "application/json",
                    [csrfData.headerName]: csrfData.token
                },
                body: JSON.stringify({
                    fullName: name,
                    email: email,
                    password: password
                })
            });

            const result = await readResponse(response);

            if (!response.ok) {

                if (response.status === 409) {
                    showMessage(
                        "Cette adresse e-mail est déjà utilisée."
                    );

                } else if (response.status === 403) {
                    showMessage(
                        "Session de sécurité expirée. Actualisez la page."
                    );

                } else {
                    showMessage(
                        result.message || "Impossible de créer le compte."
                    );
                }

                return;
            }

            showMessage(
                result.message ||
                "Compte créé avec succès ! Connectez-vous.",
                true
            );

            signupFormElement.reset();

            setTimeout(() => {

                displayLogin();

                document.getElementById("loginEmail").value = email;

            }, 1200);

        } catch (error) {

            console.error("Registration error:", error);

            showMessage(
                "Erreur de connexion au serveur."
            );

        } finally {

            signupButton.disabled = false;
            signupButton.innerHTML =
                'CRÉER MON COMPTE <span>→</span>';

        }

    });

    // ==========================================
    // INITIALIZATION
    // ==========================================

    async function initializeAuth() {

        try {

            await loadCsrfToken();

            const params =
                new URLSearchParams(window.location.search);

            if (params.has("error")) {
                displayLogin();
                showMessage("E-mail ou mot de passe incorrect.");
            }

            if (params.has("logout")) {
                displayLogin();
                showMessage(
                    "Vous êtes déconnecté avec succès.",
                    true
                );
            }

        } catch (error) {

            console.error("Authentication initialization:", error);

            showMessage(
                "Initialisation de sécurité impossible. Actualisez la page."
            );

        }

    }

    initializeAuth();

});
