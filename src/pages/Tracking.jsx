
import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    useMap
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "../styles/tracking.css";

import { api } from "../services/api.js";

const defaultPosition = [36.8, 10.18];

const driverIcon = L.divIcon({
    className: "driver-map-icon",
    html: '<div class="driver-map-pin"><span>🛵</span></div>',
    iconSize: [52, 52],
    iconAnchor: [26, 26]
});

const steps = [
    { status: "CONFIRMED", label: "Confirmée", icon: "✓" },
    { status: "PREPARING", label: "Préparation", icon: "🍕" },
    { status: "READY", label: "Prête", icon: "📦" },
    { status: "OUT_FOR_DELIVERY", label: "En livraison", icon: "🛵" },
    { status: "DELIVERED", label: "Livrée", icon: "🏠" }
];

const statusLabels = {
    CONFIRMED: "Commande confirmée",
    PREPARING: "En préparation",
    READY: "Commande prête",
    OUT_FOR_DELIVERY: "En cours de livraison",
    DELIVERED: "Livrée",
    CANCELLED: "Commande annulée"
};

const preparationStages = [
    {
        title: "Préparation de la pâte",
        description: "Notre équipe prépare votre pâte fraîche.",
        icon: "🥣",
        status: "CONFIRMED"
    },
    {
        title: "Ajout des ingrédients",
        description: "Les ingrédients sont ajoutés avec soin.",
        icon: "🧀",
        status: "PREPARING"
    },
    {
        title: "Cuisson au four",
        description: "Votre pizza dore dans notre four.",
        icon: "🔥",
        status: "PREPARING"
    },
    {
        title: "Emballage",
        description: "Votre pizza est prête à partir.",
        icon: "📦",
        status: "READY"
    },
    {
        title: "Livraison",
        description: "Notre livreur est en route !",
        icon: "🛵",
        status: "OUT_FOR_DELIVERY"
    }
];

// Déplacement fluide de la carte
function MapUpdater({ position }) {
    const map = useMap();

    useEffect(() => {
        if (position) {
            map.panTo(position, {
                animate: true,
                duration: 0.7
            });
        }
    }, [position, map]);

    return null;
}

// Animation du scooter entre deux positions GPS
function SmoothDriverMarker({ targetPosition }) {
    const [position, setPosition] = useState(targetPosition);
    const previousPosition = useRef(targetPosition);

    useEffect(() => {
        if (!targetPosition) return;

        const start = previousPosition.current;
        const end = targetPosition;
        const startTime = Date.now();
        const duration = 1800;

        let frame;

        const animate = () => {
            const progress = Math.min(
                (Date.now() - startTime) / duration,
                1
            );

            const eased =
                progress * progress * (3 - 2 * progress);

            const lat =
                start[0] + (end[0] - start[0]) * eased;

            const lng =
                start[1] + (end[1] - start[1]) * eased;

            setPosition([lat, lng]);

            if (progress < 1) {
                frame = requestAnimationFrame(animate);
            } else {
                previousPosition.current = end;
            }
        };

        frame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(frame);
    }, [targetPosition]);

    if (!position) return null;

    return (
        <Marker position={position} icon={driverIcon}>
            <Popup>
                🛵 Votre livreur Pizza Pete'S
            </Popup>
        </Marker>
    );
}

// Confettis de livraison
function Confetti() {
    return (
        <div className="tracking-confetti" aria-hidden="true">
            {Array.from({ length: 65 }, (_, i) => (
                <span
                    key={i}
                    style={{
                        left: `${(i * 37) % 100}%`,
                        animationDelay: `${(i % 15) * 0.12}s`,
                        animationDuration: `${3 + (i % 5)}s`,
                        "--confetti-x": `${((i % 7) - 3) * 35}px`
                    }}
                />
            ))}
        </div>
    );
}

// Compte à rebours
function Countdown({ deliveryDate }) {
    const [now, setNow] = useState(Date.now());

    useEffect(() => {
        const timer = setInterval(() => {
            setNow(Date.now());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    if (!deliveryDate) {
        return (
            <div className="tracking-countdown waiting">
                <span>⏳</span>
                <div>
                    <small>TEMPS DE LIVRAISON</small>
                    <strong>Estimation en attente</strong>
                </div>
            </div>
        );
    }

    const remaining = Math.max(
        0,
        Math.floor((deliveryDate - now) / 1000)
    );

    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;

    return (
        <div className="tracking-countdown">
            <div className="countdown-icon">⏱️</div>

            <div className="countdown-content">
                <small>TEMPS ESTIMÉ AVANT LIVRAISON</small>

                <strong>
                    {remaining === 0
                        ? "Arrivée imminente"
                        : `${minutes} min ${String(seconds).padStart(2, "0")} s`}
                </strong>

                <span>
                    {remaining === 0
                        ? "Votre commande devrait arriver."
                        : "Nous suivons votre livraison en direct."}
                </span>
            </div>
        </div>
    );
}

export default function Tracking() {
    const { orderId } = useParams();
    const navigate = useNavigate();

    const [tracking, setTracking] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [notification, setNotification] = useState(null);
    const [showConfetti, setShowConfetti] = useState(false);

    const previousStatus = useRef(null);
    const confettiPlayed = useRef(false);
    const notificationTimer = useRef(null);

    // Récupération automatique du suivi
    useEffect(() => {
        let active = true;

        const loadTracking = async () => {
            try {
                const data = await api(
                    `/orders/${orderId}/tracking`
                );

                if (!active) return;

                if (
                    previousStatus.current !== null &&
                    previousStatus.current !== data.status
                ) {
                    setNotification({
                        title: "Mise à jour de votre commande !",
                        message:
                            statusLabels[data.status] ||
                            data.status,
                        icon:
                            data.status === "DELIVERED"
                                ? "🎉"
                                : data.status === "OUT_FOR_DELIVERY"
                                    ? "🛵"
                                    : "🍕"
                    });

                    clearTimeout(notificationTimer.current);

                    notificationTimer.current = setTimeout(
                        () => setNotification(null),
                        5000
                    );
                }

                previousStatus.current = data.status;

                if (data.status === "DELIVERED") {
                    if (!confettiPlayed.current) {
                        setShowConfetti(true);
                        confettiPlayed.current = true;
                    }
                } else {
                    confettiPlayed.current = false;
                    setShowConfetti(false);
                }

                setTracking(data);
                setError("");

            } catch (err) {
                if (active) {
                    setError(
                        err.message ||
                        "Impossible de charger le suivi."
                    );
                }
            } finally {
                if (active) setLoading(false);
            }
        };

        loadTracking();

        const timer = setInterval(loadTracking, 3000);

        return () => {
            active = false;
            clearInterval(timer);
            clearTimeout(notificationTimer.current);
        };
    }, [orderId]);

    if (loading) {
        return (
            <main className="tracking-page">
                <div className="tracking-loading">
                    <div className="tracking-spinner" />
                    <h2>Préparation de votre suivi...</h2>
                    <p>Nous recherchons votre commande.</p>
                </div>
            </main>
        );
    }

    if (error || !tracking) {
        return (
            <main className="tracking-page">
                <div className="tracking-error">
                    <span>🍕</span>
                    <h2>Commande introuvable</h2>
                    <p>{error || "Commande indisponible."}</p>

                    <button onClick={() => navigate("/account")}>
                        Retour à mon compte
                    </button>
                </div>
            </main>
        );
    }

    const status = tracking.status;
    const isDelivered = status === "DELIVERED";
    const isCancelled = status === "CANCELLED";

    const currentStep = steps.findIndex(
        step => step.status === status
    );

    const hasGPS =
        tracking.latitude != null &&
        tracking.longitude != null &&
        Number.isFinite(Number(tracking.latitude)) &&
        Number.isFinite(Number(tracking.longitude)) &&
        Math.abs(Number(tracking.latitude)) <= 90 &&
        Math.abs(Number(tracking.longitude)) <= 180;

    const position = hasGPS
        ? [
            Number(tracking.latitude),
            Number(tracking.longitude)
        ]
        : null;

    // Le backend doit fournir une date estimée de livraison.
    const rawDeliveryDate =
        tracking.estimatedDeliveryAt ||
        tracking.estimated_delivery_at ||
        tracking.estimatedDeliveryTime;

    const parsedDeliveryDate = rawDeliveryDate
        ? new Date(rawDeliveryDate)
        : null;

    const deliveryDate =
        parsedDeliveryDate &&
        !Number.isNaN(parsedDeliveryDate.getTime())
            ? parsedDeliveryDate.getTime()
            : null;

    const preparationIndex = {
        CONFIRMED: 0,
        PREPARING: 2,
        READY: 3,
        OUT_FOR_DELIVERY: 4,
        DELIVERED: 4
    }[status] ?? -1;

    return (
        <main className="tracking-page">

            {showConfetti && <Confetti />}

            {/* NOTIFICATION */}
            {notification && (
                <div className="tracking-notification">
                    <span>{notification.icon}</span>

                    <div>
                        <strong>{notification.title}</strong>
                        <p>{notification.message}</p>
                    </div>

                    <button
                        onClick={() => setNotification(null)}
                        aria-label="Fermer"
                    >
                        ×
                    </button>
                </div>
            )}

            {/* HEADER */}
            <header className="tracking-header">
                <button
                    className="tracking-back"
                    onClick={() => navigate("/account")}
                >
                    ← Retour
                </button>

                <div className="tracking-logo">
                    <span>🍕</span>
                    <div>
                        <strong>PIZZA PETE'S</strong>
                        <small>HOT • FRESH • DELICIOUS</small>
                    </div>
                </div>

                <span className="tracking-header-label">
                    SUIVI DE COMMANDE
                </span>
            </header>

            <div className="tracking-container">

                {/* TITRE */}
                <section className="tracking-welcome">
                    <div>
                        <span className="tracking-eyebrow">
                            VOTRE COMMANDE
                        </span>

                        <h1>
                            {isDelivered
                                ? "Bon appétit ! 🍕"
                                : isCancelled
                                    ? "Commande annulée"
                                    : "Votre pizza arrive !"}
                        </h1>

                        <p>
                            Chaque étape de votre commande,
                            suivie en temps réel.
                        </p>
                    </div>

                    <div className="tracking-order-number">
                        <span>COMMANDE</span>
                        <strong>#{orderId}</strong>
                    </div>
                </section>

                {/* COMPTE A REBOURS */}
                {!isDelivered && !isCancelled && (
                    <Countdown deliveryDate={deliveryDate} />
                )}

                {/* STATUT */}
                <section className="tracking-status-card">
                    <div className="tracking-status-left">
                        <span className="tracking-status-icon">
                            {isDelivered
                                ? "✓"
                                : isCancelled
                                    ? "✕"
                                    : "🍕"}
                        </span>

                        <div>
                            <span>STATUT ACTUEL</span>
                            <strong>
                                {statusLabels[status] || status}
                            </strong>
                        </div>
                    </div>

                    <span
                        className={`tracking-status-badge ${
                            isDelivered
                                ? "delivered"
                                : isCancelled
                                    ? "cancelled"
                                    : ""
                        }`}
                    >
                        {isDelivered
                            ? "✓ Terminée"
                            : isCancelled
                                ? "Annulée"
                                : "● En cours"}
                    </span>
                </section>

                {/* TIMELINE */}
                <section className="tracking-panel">
                    <div className="tracking-panel-heading">
                        <div>
                            <span className="tracking-eyebrow">
                                PROGRESSION
                            </span>
                            <h2>Suivi de votre commande</h2>
                        </div>

                        <span className="tracking-live">
                            <i />
                            Actualisation automatique
                        </span>
                    </div>

                    {isCancelled ? (
                        <div className="tracking-cancelled">
                            Cette commande a été annulée.
                        </div>
                    ) : (
                        <div className="tracking-timeline">
                            {steps.map((step, index) => {
                                const completed =
                                    isDelivered ||
                                    (
                                        currentStep >= 0 &&
                                        index <= currentStep
                                    );

                                const active =
                                    !isDelivered &&
                                    index === currentStep;

                                return (
                                    <div
                                        key={step.status}
                                        className={`tracking-step ${
                                            completed ? "completed" : ""
                                        } ${active ? "active" : ""}`}
                                    >
                                        <div className="tracking-step-circle">
                                            {completed ? "✓" : step.icon}
                                        </div>

                                        <strong>{step.label}</strong>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </section>

                {/* PREPARATION ANIMEE */}
                {!isCancelled && !isDelivered && (
                    <section className="tracking-panel preparation-panel">
                        <div className="tracking-panel-heading">
                            <div>
                                <span className="tracking-eyebrow">
                                    DANS NOTRE CUISINE
                                </span>
                                <h2>Votre pizza en préparation 👨‍🍳</h2>
                            </div>

                            <span className="preparation-badge">
                                {status === "OUT_FOR_DELIVERY"
                                    ? "En route"
                                    : "En cours"}
                            </span>
                        </div>

                        <div className="preparation-stages">
                            {preparationStages.map((stage, index) => {
                                const completed =
                                    index < preparationIndex;

                                const active =
                                    index === preparationIndex;

                                return (
                                    <div
                                        key={stage.title}
                                        className={`preparation-stage ${
                                            completed ? "completed" : ""
                                        } ${active ? "active" : ""}`}
                                    >
                                        <div className="preparation-stage-icon">
                                            {stage.icon}
                                        </div>

                                        <div>
                                            <strong>{stage.title}</strong>
                                            <p>{stage.description}</p>
                                        </div>

                                        <span className="stage-check">
                                            {completed
                                                ? "✓"
                                                : active
                                                    ? "●"
                                                    : "○"}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                )}

                {/* LIVREUR ET GPS */}
                <div className="tracking-content-grid">

                    <section className="tracking-panel tracking-driver-panel">
                        <div className="tracking-panel-heading">
                            <div>
                                <span className="tracking-eyebrow">
                                    LIVRAISON
                                </span>
                                <h2>Votre livreur</h2>
                            </div>

                            <span className="tracking-heading-emoji">
                                🛵
                            </span>
                        </div>

                        <div className="tracking-driver-profile">
                            <div className="tracking-driver-avatar">
                                🧑
                            </div>

                            <div>
                                <strong>
                                    {tracking.driver || "Livreur Pizza Pete"}
                                </strong>
                                <span>Votre partenaire de livraison</span>
                            </div>
                        </div>

                        <div className="tracking-detail-row">
                            <span>📍 Position GPS</span>
                            <strong className={hasGPS ? "gps-active" : ""}>
                                {hasGPS
                                    ? "✓ Livreur localisé"
                                    : "En attente du GPS"}
                            </strong>
                        </div>

                        <div className="tracking-detail-row">
                            <span>🕒 Dernière actualisation</span>
                            <strong>
                                {tracking.locationUpdatedAt
                                    ? new Date(
                                        tracking.locationUpdatedAt
                                    ).toLocaleString("fr-FR")
                                    : "Pas encore disponible"}
                            </strong>
                        </div>

                        <div className="tracking-driver-note">
                            💛 Votre commande est entre de bonnes mains !
                        </div>
                    </section>

                    {/* CARTE */}
                    <section className="tracking-panel tracking-map-panel">
                        <div className="tracking-panel-heading">
                            <div>
                                <span className="tracking-eyebrow">
                                    LOCALISATION GPS
                                </span>
                                <h2>Suivez votre livreur</h2>
                            </div>

                            <span className="tracking-heading-emoji">
                                📍
                            </span>
                        </div>

                        <div className="tracking-map">
                            <MapContainer
                                center={position || defaultPosition}
                                zoom={hasGPS ? 15 : 6}
                                scrollWheelZoom={true}
                                className="tracking-leaflet-map"
                            >
                                <TileLayer
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                />

                                {position && (
                                    <SmoothDriverMarker
                                        targetPosition={position}
                                    />
                                )}

                                <MapUpdater position={position} />
                            </MapContainer>

                            {!hasGPS && (
                                <div className="tracking-map-message">
                                    <span>🛵</span>
                                    <strong>GPS en attente</strong>
                                    <p>
                                        La position du livreur apparaîtra
                                        ici dès qu'elle sera transmise.
                                    </p>
                                </div>
                            )}

                            {hasGPS && (
                                <div className="tracking-map-live">
                                    <span />
                                    GPS EN DIRECT
                                </div>
                            )}
                        </div>

                        <div className="tracking-map-footer">
                            <span className={hasGPS ? "gps-active" : ""}>
                                <i />
                                {hasGPS
                                    ? "Livreur localisé"
                                    : "En attente du GPS"}
                            </span>

                            <small>OpenStreetMap</small>
                        </div>
                    </section>
                </div>

                {/* LIVRAISON TERMINEE */}
                {isDelivered && (
                    <section className="tracking-thanks">
                        <span>🎉</span>
                        <div>
                            <strong>
                                Votre pizza est arrivée !
                            </strong>
                            <p>
                                Merci d'avoir choisi Pizza Pete'S.
                                Nous espérons que vous avez apprécié votre repas !
                            </p>
                        </div>
                    </section>
                )}

                {!isDelivered && !isCancelled && (
                    <footer className="tracking-thanks">
                        <span>❤️</span>
                        <div>
                            <strong>Merci pour votre confiance !</strong>
                            <p>
                                Nous préparons votre commande avec soin.
                            </p>
                        </div>
                    </footer>
                )}
            </div>
        </main>
    );
}
