
document.addEventListener("DOMContentLoaded", () => {

    const welcomeName = document.getElementById("welcomeName");
    const sidebarName = document.getElementById("sidebarName");
    const profileName = document.getElementById("profileName");
    const profileEmail = document.getElementById("profileEmail");
    const avatarInitials = document.getElementById("avatarInitials");

    const totalOrders = document.getElementById("totalOrders");
    const totalFavorites = document.getElementById("totalFavorites");
    const loyaltyPoints = document.getElementById("loyaltyPoints");

    const lastOrder = document.getElementById("lastOrder");
    const favoritesList = document.getElementById("favoritesList");

    const loyaltyCardPoints = document.getElementById("loyaltyCardPoints");
    const loyaltyProgress = document.getElementById("loyaltyProgress");
    const loyaltyMessage = document.getElementById("loyaltyMessage");

    // ==========================================
    // CHARGER LES INFORMATIONS DU CLIENT
    // ==========================================

    async function loadCustomerAccount() {
        try {
            const response = await fetch("/api/auth/me", {
                method: "GET",
                credentials: "same-origin",
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.status === 401 || response.status === 403) {
                window.location.href = "/auth.html";
                return;
            }

            if (!response.ok) {
                throw new Error("Impossible de charger le compte client.");
            }

            const customer = await response.json();

            displayCustomer(customer);

        } catch (error) {
            console.error("Erreur compte client :", error);

            welcomeName.textContent = "cher client";
            sidebarName.textContent = "Mon compte";
            profileName.textContent = "Informations indisponibles";
            profileEmail.textContent = "Informations indisponibles";
        }
    }

    // ==========================================
    // AFFICHER LES INFORMATIONS
    // ==========================================

    function displayCustomer(customer) {

        const name = customer.fullName || customer.name || "Client";
        const email = customer.email || "Non renseigné";

        const firstName = name.trim().split(/\s+/)[0];

        welcomeName.textContent = firstName;
        sidebarName.textContent = name;
        profileName.textContent = name;
        profileEmail.textContent = email;

        // Initiales du client
        const initials = name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(word => word.charAt(0).toUpperCase())
            .join("");

        avatarInitials.textContent = initials || "P";

        // Statistiques
        const orders = Number(customer.totalOrders || 0);
        const favorites = Array.isArray(customer.favorites)
            ? customer.favorites
            : [];

        const points = Number(customer.points || 0);

        totalOrders.textContent = orders;
        totalFavorites.textContent =
            customer.totalFavorites ?? favorites.length;

        loyaltyPoints.textContent = points;
        loyaltyCardPoints.textContent = points + " points";

        // Fidélité : progression vers 200 points
        const target = 200;
        const progress = Math.min((points / target) * 100, 100);

        loyaltyProgress.style.width = progress + "%";

        if (points >= target) {
            loyaltyMessage.textContent =
                "Bravo ! Vous avez atteint votre objectif de points.";
        } else {
            loyaltyMessage.textContent =
                (target - points) + " points pour atteindre 200 points.";
        }

        displayLastOrder(customer.lastOrder);
        displayFavorites(favorites);
    }

    // ==========================================
    // DERNIÈRE COMMANDE
    // ==========================================

    function displayLastOrder(order) {

        if (!order) {
            lastOrder.innerHTML = `
                <span class="empty-icon">🍕</span>
                <strong>Pas encore de commande</strong>
                <p>Votre prochaine aventure gourmande commence ici.</p>
                <a href="/menu.html">Voir le menu →</a>
            `;
            return;
        }

        const orderName = escapeHTML(
            order.name || order.productName || "Commande Pizza Pete's"
        );

        const status = escapeHTML(
            order.status || "En cours"
        );

        const date = order.date
            ? escapeHTML(order.date)
            : "Date non disponible";

        lastOrder.innerHTML = `
            <div class="order-information">
                <span class="empty-icon">🍕</span>
                <strong>${orderName}</strong>
                <p>${date}</p>
                <p>Statut : ${status}</p>
            </div>
        `;
    }

    // ==========================================
    // FAVORIS
    // ==========================================

    function displayFavorites(favorites) {

        if (!favorites || favorites.length === 0) {
            favoritesList.innerHTML = `
                <span>♡</span>
                <p>Vos pizzas préférées apparaîtront ici.</p>
                <a href="/menu.html" class="text-link">
                    Découvrir les pizzas →
                </a>
            `;
            return;
        }

        favoritesList.innerHTML = "";

        favorites.forEach(favorite => {

            const name = typeof favorite === "string"
                ? favorite
                : favorite.name || favorite.productName || "Pizza favorite";

            const item = document.createElement("div");
            item.className = "favorite-item";

            item.textContent = "♡ " + name;

            favoritesList.appendChild(item);
        });
    }

    // ==========================================
    // PROTECTION DU TEXTE AFFICHÉ
    // ==========================================

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    }

    // ==========================================
    // DÉCONNEXION
    // ==========================================

    async function getCsrfToken() {
        const response = await fetch("/api/auth/csrf", {
            credentials: "same-origin"
        });

        if (!response.ok) {
            throw new Error("Impossible de récupérer le jeton de sécurité.");
        }

        return response.json();
    }

    const logoutButton = document.getElementById("logoutButton");

    logoutButton.addEventListener("click", async () => {

        logoutButton.disabled = true;
        logoutButton.textContent = "Déconnexion...";

        try {
            const csrf = await getCsrfToken();

            const response = await fetch("/logout", {
                method: "POST",
                credentials: "same-origin",
                headers: {
                    [csrf.headerName]: csrf.token
                }
            });

            if (!response.ok) {
                throw new Error("La déconnexion a échoué.");
            }

            window.location.href = "/auth.html";

        } catch (error) {
            console.error(error);
            alert("Impossible de vous déconnecter. Réessayez.");
            logoutButton.disabled = false;
            logoutButton.textContent = "↪ Déconnexion";
        }
    });

    // ==========================================
    // NAVIGATION ACTIVE
    // ==========================================

    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", () => {

            document.querySelectorAll(".nav-link").forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");
        });
    });

    // ==========================================
    // INITIALISATION
    // ==========================================

    loadCustomerAccount();

});
