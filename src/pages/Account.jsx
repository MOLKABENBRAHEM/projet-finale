
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/customer.css";
import { LanguageSwitcher } from "../i18n/LanguageContext";

import {
    api,
    clearAuth,
    getProfilePhoto,
    uploadProfilePhoto
} from "../services/api";

const money = (value) => {
    const number = Number(value);
    return Number.isFinite(number) ? `${number.toFixed(2)} DT` : "—";
};

const levelNames = {
    BRONZE: "Bronze",
    SILVER: "Silver",
    GOLD: "Gold",
    VIP: "VIP"
};

const rewardIcons = {
    DESSERT: "🍰",
    FREE_DELIVERY: "🚚",
    DISCOUNT_10: "✨",
    FREE_PIZZA: "🍕"
};

function Account() {
    const [user, setUser] = useState(null);
    const [orders, setOrders] = useState([]);
    const [error, setError] = useState("");

    const [photoUrl, setPhotoUrl] = useState("");
    const [photoBusy, setPhotoBusy] = useState(false);

    const fileInput = useRef(null);
    const photoUrlRef = useRef("");

    const [loyalty, setLoyalty] = useState(null);
    const [loyaltyError, setLoyaltyError] = useState("");
    const [loyaltyLoading, setLoyaltyLoading] = useState(false);
    const [redeeming, setRedeeming] = useState("");

    const navigate = useNavigate();

    // CHARGER LE ROYAL CLUB
    const loadLoyalty = useCallback(async () => {
        setLoyaltyLoading(true);
        setLoyaltyError("");

        try {
            const data = await api("/loyalty/me");
            setLoyalty(data);
        } catch (e) {
            setLoyaltyError(
                e.message || "Impossible de charger le Royal Club."
            );
        } finally {
            setLoyaltyLoading(false);
        }
    }, []);

    // CHARGER LA PHOTO DE PROFIL
    const loadPhoto = useCallback(async () => {
        try {
            const photo = await getProfilePhoto();

            if (!photo) return;

            const nextUrl = URL.createObjectURL(photo);

            if (photoUrlRef.current) {
                URL.revokeObjectURL(photoUrlRef.current);
            }

            photoUrlRef.current = nextUrl;
            setPhotoUrl(nextUrl);
        } catch (e) {
            console.warn("Photo de profil non disponible :", e);
        }
    }, []);

    // CHARGER LE PROFIL ET LES COMMANDES
    const load = useCallback(async () => {
        setError("");

        try {
            const profile = await api("/auth/me");

            if (profile.role === "ADMIN") {
                navigate("/admin", { replace: true });
                return;
            }

            setUser(profile);

            if (profile.role === "CUSTOMER") {
                const result = await api("/orders/my-orders");

                const customerOrders = Array.isArray(result)
                    ? result
                    : result?.orders || [];

                customerOrders.sort(
                    (a, b) =>
                        new Date(b.createdAt || 0) -
                        new Date(a.createdAt || 0)
                );

                setOrders(customerOrders);

                loadLoyalty();
            }

            loadPhoto();
        } catch (e) {
            setError(
                e.message || "Impossible de charger votre compte."
            );

            if (!localStorage.getItem("pizza-token")) {
                navigate("/auth", { replace: true });
            }
        }
    }, [navigate, loadLoyalty, loadPhoto]);

    useEffect(() => {
        load();
    }, [load]);

    // NETTOYER L'URL DE LA PHOTO
    useEffect(() => {
        return () => {
            if (photoUrlRef.current) {
                URL.revokeObjectURL(photoUrlRef.current);
                photoUrlRef.current = "";
            }
        };
    }, []);

    // AJOUTER OU MODIFIER LA PHOTO
    const choosePhoto = async (event) => {
        const file = event.target.files?.[0];

        event.target.value = "";

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (
            !allowedTypes.includes(file.type) ||
            file.size > 5 * 1024 * 1024
        ) {
            setError(
                "Choisissez une image JPEG, PNG ou WebP de 5 Mo maximum."
            );
            return;
        }

        setPhotoBusy(true);
        setError("");

        try {
            await uploadProfilePhoto(file);

            const nextUrl = URL.createObjectURL(file);

            if (photoUrlRef.current) {
                URL.revokeObjectURL(photoUrlRef.current);
            }

            photoUrlRef.current = nextUrl;
            setPhotoUrl(nextUrl);
        } catch (e) {
            setError(
                e.message || "Impossible d'enregistrer votre photo."
            );
        } finally {
            setPhotoBusy(false);
        }
    };

    // DÉCONNEXION
    const logout = async () => {
        try {
            await api("/auth/logout", {
                method: "POST"
            });
        } catch {
            // Déconnexion locale même si le serveur ne répond pas.
        }

        clearAuth();
        navigate("/auth", { replace: true });
    };

    // ÉCHANGER UNE RÉCOMPENSE
    const redeemReward = async (reward) => {
        if (!reward?.available || redeeming) return;

        const confirmed = window.confirm(
            `Échanger ${reward.pointsCost} points contre ${reward.name} ?`
        );

        if (!confirmed) return;

        setRedeeming(reward.code);
        setLoyaltyError("");

        try {
            const updated = await api("/loyalty/redeem", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    rewardCode: reward.code
                })
            });

            setLoyalty(updated);
        } catch (e) {
            setLoyaltyError(
                e.message || "Impossible d'échanger cette récompense."
            );
        } finally {
            setRedeeming("");
        }
    };

    // FORMAT DATE
    const formatDate = (date) => {
        if (!date) return "Date non disponible";

        const parsed = new Date(date);

        return Number.isNaN(parsed.getTime())
            ? "Date non disponible"
            : parsed.toLocaleDateString("fr-FR");
    };

    // INFORMATIONS CLIENT
    const firstName =
        user?.firstName ||
        user?.prenom ||
        user?.fullName?.split(" ")[0] ||
        user?.name ||
        "Client";

    const latestOrder = orders[0] || null;
    const latestItems = latestOrder?.items || [];

    const points = loyalty?.pointsBalance ?? 0;
    const level = loyalty?.level || "BRONZE";

    const progress = Math.min(
        100,
        Math.max(0, Number(loyalty?.progressPercent || 0))
    );

    return (
        <main className="customer-page pete-dashboard">

            {/* HEADER */}
            <header className="customer-header pete-header">

                <Link to="/" className="customer-brand">
                    PIZZA PETE'S <span>🇮🇹</span>
                </Link>

                <nav className="pete-nav">
                    <Link to="/">Accueil</Link>
                    <Link to="/menu">Notre menu</Link>

                    <Link
                        to="/pizza-craft"
                        className="pete-nav-highlight"
                    >
                        Créer ma pizza ✦
                    </Link>

                    <a href="#royal-club">
                        Mon Royal Club
                    </a>

                    <Link
                        to="/account"
                        className="pete-active"
                    >
                        Mon compte ↗
                    </Link>
                </nav>

                <div className="pete-header-right">
                    <span>◎ Langue</span>

                    <LanguageSwitcher />

                    <button
                        className="pete-user-menu"
                        onClick={logout}
                        type="button"
                    >
                        {photoUrl ? (
                            <img
                                src={photoUrl}
                                alt="Photo de profil"
                                className="pete-user-avatar"
                            />
                        ) : (
                            <span className="pete-user-initial">
                                {firstName.charAt(0).toUpperCase()}
                            </span>
                        )}

                        <span>
                            {firstName}
                            <small>{points} PTS</small>
                        </span>

                        <span>⌄</span>
                    </button>
                </div>

            </header>

            {error && (
                <div className="customer-error" role="alert">
                    {error}
                </div>
            )}

            {/* HERO */}
            <section className="pete-hero">

                <div className="pete-hero-welcome">

                    <span className="pete-kicker">
                        YOUR PERSONAL PIZZA EXPERIENCE
                    </span>

                    <input
                        ref={fileInput}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={choosePhoto}
                        hidden
                    />

                    <div className="pete-hero-heading">

                        <button
                            type="button"
                            className="pete-hero-photo"
                            onClick={() => fileInput.current?.click()}
                            disabled={photoBusy}
                            title="Modifier ma photo"
                            aria-label="Modifier ma photo de profil"
                        >
                            {photoUrl ? (
                                <img
                                    src={photoUrl}
                                    alt="Ma photo de profil"
                                />
                            ) : (
                                <span>
                                    {firstName.charAt(0).toUpperCase()}
                                </span>
                            )}
                        </button>

                        <div className="pete-hero-heading-text">

                            <h1>
                                CIAO, {firstName.toUpperCase()} !
                            </h1>

                            <p>
                                Votre passion, récompensée.
                            </p>

                            <span className="pete-hero-email">
                                {user?.email || ""}
                            </span>

                            {photoBusy && (
                                <small>Enregistrement de la photo...</small>
                            )}

                            <small>
                                Cliquez sur votre photo pour la modifier.
                            </small>

                        </div>

                    </div>

                </div>

                {/* MINI ROYAL CLUB */}
                <div className="pete-mini-loyalty">

                    <div className="pete-mini-top">

                        <span className="pete-medal">♛</span>

                        <div>
                            <strong>PETE'S ROYAL CLUB</strong>

                            <small>
                                MEMBRE {levelNames[level]?.toUpperCase() || level}
                            </small>
                        </div>

                        <span className="pete-card-star">✦</span>

                    </div>

                    <div className="pete-mini-points">
                        {Number(points).toLocaleString("fr-FR")} PTS
                    </div>

                    <div className="pete-progress">
                        <div style={{ width: `${progress}%` }} />
                    </div>

                    <small className="pete-mini-caption">
                        {loyalty?.nextLevel
                            ? `${loyalty.pointsToNextLevel ?? 0} points pour atteindre ${levelNames[loyalty.nextLevel] || loyalty.nextLevel}`
                            : "Profitez de votre statut Royal Club"}
                    </small>

                    <a href="#royal-club">
                        Voir mes avantages →
                    </a>

                </div>

            </section>

            {/* DASHBOARD GRID */}
            <section className="pete-dashboard-grid">

                {/* DERNIÈRE COMMANDE */}
                <article className="pete-card pete-last-order">

                    <div className="pete-pizza-visual">

                        {latestOrder ? (
                            <img
                                src="/images/pizza-background.png"
                                alt="Votre dernière pizza"
                                onError={(event) => {
                                    event.currentTarget.style.display = "none";
                                }}
                            />
                        ) : (
                            <div className="pete-pizza-emoji">
                                🍕
                            </div>
                        )}

                    </div>

                    <div className="pete-order-content">

                        <span className="pete-kicker">
                            VOTRE DERNIÈRE COMMANDE
                        </span>

                        <h2>
                            {latestOrder
                                ? "Votre dernière pizza"
                                : "Prêt à commander ?"}
                        </h2>

                        {latestOrder ? (
                            <>
                                <p>
                                    Commande #{latestOrder.id || "—"}
                                </p>

                                <div className="pete-order-items">
                                    {latestItems.map((item, index) => (
                                        <span key={item.id || index}>
                                            {item.quantity || 1} ×{" "}
                                            {item.catalogName || "Pizza"}
                                        </span>
                                    ))}
                                </div>

                                <strong className="pete-order-total">
                                    {money(latestOrder.totalPrice)}
                                </strong>

                                <Link
                                    to={`/track/${latestOrder.id}`}
                                    className="pete-red-button"
                                >
                                    📍 Suivre ma commande en direct →
                                </Link>

                                <Link
                                    to="/menu"
                                    className="pete-red-button"
                                >
                                    Commander à nouveau ↗
                                </Link>
                            </>
                        ) : (
                            <>
                                <p>
                                    Découvrez nos pizzas et composez
                                    votre prochaine commande.
                                </p>

                                <Link
                                    to="/menu"
                                    className="pete-red-button"
                                >
                                    Découvrir le menu ↗
                                </Link>
                            </>
                        )}

                    </div>

                </article>

                {/* STATISTIQUES */}
                <article className="pete-card pete-stats-card">

                    <span className="pete-kicker">
                        VOTRE PASSION EN CHIFFRES
                    </span>

                    <div className="pete-stats-number">
                        <strong>{orders.length}</strong>
                        <span>COMMANDES</span>
                    </div>

                    <div className="pete-stat-divider" />

                    <div className="pete-stats-number">
                        <strong>{points}</strong>
                        <span>POINTS GAGNÉS DISPONIBLES</span>
                    </div>

                    <div className="pete-stat-divider" />

                    <div className="pete-stats-level">
                        <span>VOTRE NIVEAU</span>
                        <strong>{levelNames[level] || level}</strong>
                    </div>

                    <a href="#royal-club">
                        Découvrir mes avantages →
                    </a>

                </article>

                {/* RÉCOMPENSES */}
                <article className="pete-card pete-rewards-card">

                    <div className="pete-card-heading">

                        <div>
                            <span className="pete-kicker">
                                PETE'S ROYAL CLUB
                            </span>

                            <h2>Vos récompenses</h2>
                        </div>

                        <span className="pete-heading-icon">
                            ♛
                        </span>

                    </div>

                    {loyaltyLoading && !loyalty ? (
                        <p>Chargement des récompenses...</p>
                    ) : loyaltyError ? (
                        <p>{loyaltyError}</p>
                    ) : loyalty?.rewards?.length ? (

                        <div className="pete-reward-list">

                            {loyalty.rewards.slice(0, 4).map((reward) => (

                                <div
                                    className="pete-reward-row"
                                    key={reward.code}
                                >

                                    <span className="pete-reward-icon">
                                        {rewardIcons[reward.code] || "🎁"}
                                    </span>

                                    <div>
                                        <strong>{reward.name}</strong>
                                        <small>{reward.pointsCost} PTS</small>
                                    </div>

                                    <button
                                        disabled={
                                            !reward.available || !!redeeming
                                        }
                                        onClick={() => redeemReward(reward)}
                                    >
                                        {redeeming === reward.code
                                            ? "..."
                                            : reward.available
                                                ? "Débloquer"
                                                : "Verrouillé"}
                                    </button>

                                </div>

                            ))}

                        </div>

                    ) : (
                        <p className="pete-muted">
                            Vos récompenses apparaîtront ici.
                        </p>
                    )}

                    <a href="#royal-club">
                        Toutes mes récompenses →
                    </a>

                </article>

                {/* SUIVI DE COMMANDE */}
                <article className="pete-card pete-tracking-card">

                    <span className="pete-kicker">
                        SUIVI DE COMMANDE
                    </span>

                    <h2>Votre commande en cours</h2>

                    {latestOrder ? (
                        <>
                            <p>
                                Commande #{latestOrder.id || "—"}
                            </p>

                            <div className="pete-tracking-status">
                                <span className="pete-tracking-dot" />

                                <strong>
                                    {latestOrder.status || "Statut indisponible"}
                                </strong>
                            </div>

                            <p className="pete-muted">
                                Dernière commande enregistrée le{" "}
                                {formatDate(latestOrder.createdAt)}
                            </p>

                            <Link
                                to={`/track/${latestOrder.id}`}
                                className="pete-red-button"
                            >
                                📍 Suivre ma commande en direct →
                            </Link>

                            <a href="#order-history">
                                Voir l'historique →
                            </a>
                        </>
                    ) : (
                        <p className="pete-muted">
                            Vous n'avez pas encore de commande à suivre.
                        </p>
                    )}

                    <div className="pete-tracking-decoration">
                        <span>🍕</span>
                        <span>→</span>
                        <span>🏠</span>
                    </div>

                </article>

                {/* PIZZA CRAFT */}
                <article className="pete-card pete-create-card">

                    <div className="pete-create-image">
                        <img
                            src="/images/offers/family-experience.jpg"
                            alt="Pizza Pete's Family Experience"
                            onError={(event) => {
                                console.error(
                                    "Image Family Experience introuvable"
                                );
                                event.currentTarget.style.display = "none";
                            }}
                        />
                    </div>

                    <div className="pete-create-content">

                        <span className="pete-kicker">
                            L'ATELIER DU PIZZAIOLO · CRÉATION
                        </span>

                        <h2>
                            Créez votre propre passion ✨
                        </h2>

                        <p>
                            Choisissez vos ingrédients, votre pâte et
                            votre sauce pour créer une pizza qui vous ressemble.
                        </p>

                        <div className="pete-create-ingredients">
                            <span>🍅 Sauce tomate</span>
                            <span>🧀 Mozzarella</span>
                            <span>🍄 Champignons</span>
                            <span>🌿 Basilic</span>
                        </div>

                        <Link
                            to="/pizza-craft"
                            className="pete-red-button"
                        >
                            Créer ma pizza maintenant ↗
                        </Link>

                    </div>

                </article>

            </section>

            {/* ROYAL CLUB COMPLET */}
            <section
                className="pete-royal-section"
                id="royal-club"
            >

                <div className="pete-section-title">

                    <div>
                        <span className="pete-kicker">
                            EXCLUSIVE CUSTOMER EXPERIENCE
                        </span>

                        <h2>PETE'S ROYAL CLUB</h2>

                        <p>
                            Chaque commande vous rapproche de nouvelles récompenses.
                        </p>
                    </div>

                    <span className="pete-big-crown">
                        ♛
                    </span>

                </div>

                {loyalty && (
                    <>

                        <div className="pete-royal-card">

                            <span className="pete-kicker">
                                YOUR MEMBERSHIP
                            </span>

                            <h3>
                                {levelNames[level] || level} MEMBER
                            </h3>

                            <span className="pete-kicker">
                                YOUR AVAILABLE POINTS
                            </span>

                            <div className="pete-royal-points">
                                {Number(points).toLocaleString("fr-FR")}
                                <small>PTS</small>
                            </div>

                            <div className="pete-progress">
                                <div style={{ width: `${progress}%` }} />
                            </div>

                            <p>
                                {loyalty.nextLevel
                                    ? `${loyalty.pointsToNextLevel ?? 0} points avant le niveau ${levelNames[loyalty.nextLevel] || loyalty.nextLevel}.`
                                    : "Vous avez atteint le niveau maximum."}
                            </p>

                        </div>

                        <div className="pete-full-rewards">

                            {loyalty.rewards?.map((reward) => (

                                <article key={reward.code}>

                                    <span>
                                        {rewardIcons[reward.code] || "🎁"}
                                    </span>

                                    <h3>{reward.name}</h3>

                                    <p>{reward.description}</p>

                                    <strong>
                                        {reward.pointsCost} points
                                    </strong>

                                    <button
                                        disabled={
                                            !reward.available || !!redeeming
                                        }
                                        onClick={() => redeemReward(reward)}
                                    >
                                        {redeeming === reward.code
                                            ? "Échange..."
                                            : reward.available
                                                ? "Échanger mes points"
                                                : "Points insuffisants"}
                                    </button>

                                </article>

                            ))}

                        </div>

                        <div className="pete-transactions">

                            <h3>Historique de mes points</h3>

                            {!loyalty.transactions?.length ? (
                                <p>
                                    Aucun mouvement de points pour le moment.
                                </p>
                            ) : (

                                loyalty.transactions.map((transaction) => (

                                    <div
                                        className="pete-transaction"
                                        key={transaction.id}
                                    >

                                        <div>
                                            <strong>
                                                {transaction.description}
                                            </strong>

                                            <small>
                                                {formatDate(transaction.createdAt)}
                                            </small>
                                        </div>

                                        <b>
                                            {Number(transaction.points) > 0 ? "+" : ""}
                                            {transaction.points} pts
                                        </b>

                                    </div>

                                ))

                            )}

                        </div>

                    </>
                )}

                {loyaltyLoading && !loyalty && (
                    <p>Chargement de votre Royal Club...</p>
                )}

                {loyaltyError && (
                    <p className="customer-error" role="alert">
                        {loyaltyError}
                    </p>
                )}

            </section>

            {/* HISTORIQUE DES COMMANDES */}
            <section
                className="pete-history"
                id="order-history"
            >

                <div className="pete-section-title">

                    <div>
                        <span className="pete-kicker">
                            YOUR ORDER HISTORY
                        </span>

                        <h2>Mes commandes</h2>
                    </div>

                    <span className="pete-history-count">
                        {orders.length} commandes
                    </span>

                </div>

                {orders.length === 0 ? (

                    <div className="pete-empty">

                        <span>🍕</span>

                        <p>
                            Vous n'avez pas encore passé de commande.
                        </p>

                        <Link to="/menu">
                            Découvrir le menu →
                        </Link>

                    </div>

                ) : (

                    <div className="pete-order-history">

                        {orders.map((order) => (

                            <article key={order.id}>

                                <div>
                                    <strong>
                                        Commande #{order.id}
                                    </strong>

                                    <small>
                                        {formatDate(order.createdAt)}
                                    </small>

                                    <p>
                                        {order.items?.map((item) =>
                                            `${item.quantity || 1} × ${item.catalogName || "Article"}`
                                        ).join(" · ")}
                                    </p>
                                </div>

                                <span>
                                    {order.status || "—"}
                                </span>

                                <strong>
                                    {money(order.totalPrice)}
                                </strong>

                                <Link
                                    to={`/track/${order.id}`}
                                    className="pete-red-button"
                                >
                                    📍 Suivre cette commande
                                </Link>

                            </article>

                        ))}

                    </div>

                )}

            </section>

            {/* FOOTER */}
            <footer className="pete-footer">
                <span>🍕 PIZZA PETE'S</span>
                <span>GOOD PIZZA. GOOD MOOD.</span>
                <button onClick={load} type="button">
                    Actualiser ↻
                </button>
            </footer>

        </main>
    );
}

export default Account;
