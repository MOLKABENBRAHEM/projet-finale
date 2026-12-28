
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { api, clearAuth } from "../services/api";
import { LanguageSwitcher } from "../i18n/LanguageContext";

import "../styles/dashboard.css";

function Dashboard() {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [orders, setOrders] = useState([]);
    const [loyalty, setLoyalty] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function loadDashboard() {
            try {
                const profile = await api("/auth/me");
                const currentUser = profile.user || profile;

                if (!active) return;

                if (currentUser.role === "ADMIN") {
                    navigate("/admin", { replace: true });
                    return;
                }

                setUser(currentUser);

                const results = await Promise.allSettled([
                    api("/orders/my-orders"),
                    api("/loyalty/me")
                ]);

                if (!active) return;

                if (results[0].status === "fulfilled") {
                    const data = results[0].value;

                    setOrders(
                        Array.isArray(data)
                            ? data
                            : Array.isArray(data?.orders)
                                ? data.orders
                                : []
                    );
                } else {
                    console.error(
                        "Erreur commandes :",
                        results[0].reason
                    );
                }

                if (results[1].status === "fulfilled") {
                    setLoyalty(results[1].value);
                } else {
                    console.error(
                        "Erreur Royal Club :",
                        results[1].reason
                    );
                }
            } catch (err) {
                if (!active) return;

                console.error("Erreur profil :", err);
                setError(
                    "Veuillez vous connecter pour accéder à votre espace client."
                );
            } finally {
                if (active) setLoading(false);
            }
        }

        loadDashboard();

        return () => {
            active = false;
        };
    }, [navigate]);

    const handleLogout = async () => {
        try {
            await api("/auth/logout", { method: "POST" });
        } catch (err) {
            console.error("Erreur de déconnexion :", err);
        }

        clearAuth();
        navigate("/auth", { replace: true });
    };

    const formatPrice = (price) => {
        const value = Number(price);

        return Number.isFinite(value)
            ? `${value.toFixed(2)} DT`
            : "—";
    };

    const formatDate = (date) => {
        if (!date) return "Date non disponible";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Date non disponible";
        }

        return parsedDate.toLocaleDateString("fr-FR", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    if (loading) {
        return (
            <main className="dashboard-state">
                <div className="dashboard-spinner" />
                <p>Chargement de votre espace client...</p>
            </main>
        );
    }

    if (error) {
        return (
            <main className="dashboard-state">
                <h2>Accès à votre espace</h2>
                <p>{error}</p>
                <Link to="/auth" className="dashboard-primary-button">
                    Se connecter
                </Link>
            </main>
        );
    }

    const firstName =
        user?.firstName ||
        user?.prenom ||
        user?.name ||
        "Client";

    const fullName = [
        user?.firstName || user?.prenom,
        user?.lastName || user?.nom
    ].filter(Boolean).join(" ") || firstName;

    const points = loyalty?.pointsBalance ?? 0;
    const level = loyalty?.level || "Membre";

    const rawProgress = Number(loyalty?.progressPercent);
    const progress = Number.isFinite(rawProgress)
        ? Math.min(100, Math.max(0, rawProgress))
        : 0;

    const latestOrder = orders[0] || null;

    const rewards = Array.isArray(loyalty?.rewards)
        ? loyalty.rewards.slice(0, 3)
        : [];

    const recentOrders = orders.slice(0, 3);

    return (
        <div className="dashboard-page">

            {/* BARRE DE NAVIGATION */}
            <header className="dashboard-header">

                <Link to="/" className="dashboard-brand">
                    <span className="dashboard-brand-pizza">P</span>
                    <span>
                        PIZZA <b>PETE'S</b>
                        <small>THE ART OF PIZZA</small>
                    </span>
                </Link>

                <nav className="dashboard-nav">
                    <Link to="/" className="active">Accueil</Link>
                    <Link to="/menu">Notre menu</Link>
                    <Link to="/pizza-craft">Créer ma pizza</Link>
                    <Link to="/account">Mon compte</Link>
                </nav>

                <div className="dashboard-header-right">
                    <div className="dashboard-language">
                        <LanguageSwitcher />
                    </div>

                    <div className="dashboard-user">
                        <span className="dashboard-user-avatar">
                            {firstName.charAt(0).toUpperCase()}
                        </span>
                        <span className="dashboard-user-name">
                            <strong>{fullName}</strong>
                            <small>{level}</small>
                        </span>
                    </div>

                    <button
                        type="button"
                        className="dashboard-logout"
                        onClick={handleLogout}
                        title="Se déconnecter"
                    >
                        ↗
                    </button>
                </div>

            </header>

            {/* CONTENU */}
            <main className="dashboard-layout">

                {/* COLONNE GAUCHE */}
                <section className="dashboard-column dashboard-left">

                    {/* BIENVENUE */}
                    <article className="dashboard-welcome">
                        <span className="dashboard-kicker">
                            BIENVENUE CHEZ PIZZA PETE'S
                        </span>

                        <h1>
                            CIAO {firstName.toUpperCase()} !
                        </h1>

                        <h2>
                            VOTRE PASSION<br />
                            DU JOUR.
                        </h2>

                        <p>
                            Heureux de vous revoir chez Pete's.
                            Votre fidélité construit chaque jour
                            une expérience unique.
                        </p>

                        <Link
                            to="/menu"
                            className="dashboard-welcome-link"
                        >
                            Découvrir le menu <span>→</span>
                        </Link>
                    </article>

                    {/* CARTE ROYAL CLUB */}
                    <article className="dashboard-royal-card">

                        <div className="dashboard-royal-top">
                            <div>
                                <span className="dashboard-royal-brand">
                                    PETE'S
                                </span>
                                <h2>ROYAL CLUB</h2>
                            </div>
                            <span className="dashboard-royal-crown">♛</span>
                        </div>

                        <p className="dashboard-royal-member">
                            {fullName} · MEMBRE {level.toUpperCase()}
                        </p>

                        <div className="dashboard-royal-points">
                            <strong>{points}</strong>
                            <span>PTS</span>
                        </div>

                        <p className="dashboard-royal-description">
                            Vos points fidélité disponibles
                        </p>

                        <Link to="/account">
                            Voir mes avantages <span>→</span>
                        </Link>

                        <span className="dashboard-royal-decoration">♛</span>
                    </article>

                    {/* DERNIÈRE COMMANDE */}
                    <article className="dashboard-card dashboard-last-order">

                        <div className="dashboard-last-order-visual">
                            <span>🍕</span>
                        </div>

                        <div className="dashboard-last-order-info">
                            <span className="dashboard-card-label">
                                DERNIÈRE COMMANDE
                            </span>

                            {latestOrder ? (
                                <>
                                    <h3>
                                        Commande #{latestOrder.id || "—"}
                                    </h3>
                                    <p>
                                        {formatDate(latestOrder.createdAt)}
                                    </p>
                                    <strong>
                                        {formatPrice(latestOrder.totalPrice)}
                                    </strong>
                                </>
                            ) : (
                                <>
                                    <h3>Aucune commande</h3>
                                    <p>Votre prochaine pizza vous attend.</p>
                                    <Link to="/menu">Voir le menu →</Link>
                                </>
                            )}
                        </div>

                    </article>

                </section>

                {/* COLONNE CENTRALE */}
                <section className="dashboard-column dashboard-middle">

                    {/* PROGRESSION ROYAL CLUB */}
                    <article className="dashboard-card dashboard-progress-card">

                        <div className="dashboard-card-heading">
                            <div>
                                <span className="dashboard-card-label">
                                    PROGRAMME DE FIDÉLITÉ
                                </span>
                                <h2>Votre progression</h2>
                            </div>
                            <span className="dashboard-heading-icon">✦</span>
                        </div>

                        <div className="dashboard-progress-content">
                            <div className="dashboard-progress-circle">
                                <div>
                                    <strong>{progress}%</strong>
                                    <small>progression</small>
                                </div>
                            </div>

                            <div className="dashboard-progress-text">
                                <strong>{points} points</strong>
                                <p>
                                    Votre niveau actuel :
                                    <b> {level}</b>
                                </p>

                                {loyalty?.nextLevel && (
                                    <p>
                                        Prochain niveau :
                                        <b> {loyalty.nextLevel}</b>
                                    </p>
                                )}

                                {loyalty?.pointsToNextLevel != null && (
                                    <small>
                                        Encore {loyalty.pointsToNextLevel}
                                        {" "}points pour le prochain niveau.
                                    </small>
                                )}

                                <Link to="/account">
                                    Voir mes avantages →
                                </Link>
                            </div>
                        </div>

                    </article>

                    {/* SUIVI DE LA DERNIÈRE COMMANDE */}
                    <article className="dashboard-card dashboard-tracking-card">

                        <div className="dashboard-card-heading">
                            <div>
                                <span className="dashboard-card-label">
                                    VOTRE COMMANDE
                                </span>
                                <h2>Suivi de commande</h2>
                            </div>
                            <span className="dashboard-heading-icon">⌖</span>
                        </div>

                        {latestOrder ? (
                            <div className="dashboard-tracking-content">
                                <div className="dashboard-tracking-order">
                                    <strong>
                                        Commande #{latestOrder.id || "—"}
                                    </strong>
                                    <span>
                                        {latestOrder.status ||
                                            "Statut indisponible"}
                                    </span>
                                </div>

                                <p>
                                    {formatDate(latestOrder.createdAt)}
                                </p>

                                <Link to="/account">
                                    Consulter ma commande →
                                </Link>
                            </div>
                        ) : (
                            <div className="dashboard-no-order">
                                <span>🍕</span>
                                <p>
                                    Votre suivi de commande apparaîtra ici
                                    après votre première commande.
                                </p>
                            </div>
                        )}

                    </article>

                    {/* RÉCOMPENSES */}
                    <article className="dashboard-card dashboard-rewards-card">

                        <div className="dashboard-card-heading">
                            <div>
                                <span className="dashboard-card-label">
                                    ROYAL CLUB
                                </span>
                                <h2>Mes récompenses disponibles</h2>
                            </div>
                            <Link to="/account">Tout voir →</Link>
                        </div>

                        {rewards.length > 0 ? (
                            <div className="dashboard-rewards-list">
                                {rewards.map((reward, index) => (
                                    <div
                                        className="dashboard-reward-row"
                                        key={reward.code || index}
                                    >
                                        <div>
                                            <strong>
                                                {reward.name ||
                                                    "Récompense Royal Club"}
                                            </strong>
                                            <small>
                                                {reward.description || ""}
                                            </small>
                                            {reward.pointsCost != null && (
                                                <span>
                                                    {reward.pointsCost} PTS
                                                </span>
                                            )}
                                        </div>

                                        <span className={
                                            reward.available
                                                ? "dashboard-reward-available"
                                                : "dashboard-reward-unavailable"
                                        }>
                                            {reward.available
                                                ? "Disponible"
                                                : "Indisponible"}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="dashboard-rewards-empty">
                                Les récompenses seront affichées ici
                                lorsqu'elles seront retournées par le
                                programme Royal Club.
                            </div>
                        )}

                    </article>

                </section>

                {/* COLONNE DROITE */}
                <section className="dashboard-column dashboard-right">

                    {/* ATELIER DU PIZZAIOLO */}
                    <article className="dashboard-craft-card">

                        <div className="dashboard-craft-heading">
                            <span className="dashboard-card-label">
                                À VOUS DE JOUER
                            </span>
                            <span>✦</span>
                        </div>

                        <h2>L'Atelier du Pizzaiolo</h2>
                        <p>
                            Créez votre propre pizza et choisissez
                            vos ingrédients préférés.
                        </p>

                        <div className="dashboard-pizza-visual">
                            <div className="dashboard-pizza">
                                <span>🍕</span>
                            </div>
                        </div>

                        <Link
                            to="/pizza-craft"
                            className="dashboard-craft-button"
                        >
                            Créer ma pizza <span>→</span>
                        </Link>

                    </article>

                    {/* HISTORIQUE */}
                    <article className="dashboard-card dashboard-history-card">

                        <div className="dashboard-card-heading">
                            <div>
                                <span className="dashboard-card-label">
                                    VOTRE ACTIVITÉ
                                </span>
                                <h2>Historique & commandes</h2>
                            </div>
                            <Link to="/account">Tout voir →</Link>
                        </div>

                        {recentOrders.length > 0 ? (
                            <div className="dashboard-history-list">
                                {recentOrders.map((order, index) => (
                                    <div
                                        className="dashboard-history-row"
                                        key={order.id || index}
                                    >
                                        <div>
                                            <strong>
                                                Commande #{order.id || "—"}
                                            </strong>
                                            <small>
                                                {formatDate(order.createdAt)}
                                            </small>
                                        </div>

                                        <strong>
                                            {formatPrice(order.totalPrice)}
                                        </strong>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="dashboard-history-empty">
                                Aucune commande enregistrée pour le moment.
                            </p>
                        )}

                    </article>

                    {/* ACCÈS AU COMPTE */}
                    <Link to="/account" className="dashboard-account-link">
                        <span>♙</span>
                        <span>
                            <strong>Mon compte</strong>
                            <small>Profil, commandes et fidélité</small>
                        </span>
                        <b>→</b>
                    </Link>

                </section>

            </main>

            <footer className="dashboard-footer">
                <span>PIZZA PETE'S</span>
                <span>MADE WITH PASSION · THE ART OF PIZZA</span>
                <Link to="/account">Mon espace client</Link>
            </footer>

        </div>
    );
}

export default Dashboard;
