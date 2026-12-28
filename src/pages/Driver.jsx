
import { useCallback, useEffect, useRef, useState } from "react";
import { api, clearAuth } from "../services/api.js";
import { useNavigate } from "react-router-dom";
import "./delivery.css";

export default function Driver() {
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [busyId, setBusyId] = useState(null);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [gpsStatus, setGpsStatus] = useState("");

    const lastSentRef = useRef(0);

    const loadOrders = useCallback(async () => {
        try {
            const data = await api("/delivery/orders");
            setOrders(Array.isArray(data) ? data : []);
            setError("");
        } catch (err) {
            setError(err.message || "Impossible de charger les commandes.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadOrders();
        const timer = window.setInterval(loadOrders, 10000);
        return () => window.clearInterval(timer);
    }, [loadOrders]);

    const activeOrder = orders.find(
        order => order.status === "OUT_FOR_DELIVERY"
    );

    // Partage de la position GPS pendant la livraison.
    useEffect(() => {
        if (!activeOrder) {
            setGpsStatus("");
            return;
        }

        if (!navigator.geolocation) {
            setGpsStatus("La géolocalisation n'est pas disponible sur ce navigateur.");
            return;
        }

        setGpsStatus("Recherche de votre position...");
        lastSentRef.current = 0;

        const watchId = navigator.geolocation.watchPosition(
            async position => {
                const now = Date.now();

                // Envoyer une position au maximum toutes les 5 secondes.
                if (now - lastSentRef.current < 5000) return;

                lastSentRef.current = now;

                try {
                    await api(`/delivery/orders/${activeOrder.id}/location`, {
                        method: "POST",
                        body: JSON.stringify({
                            latitude: position.coords.latitude,
                            longitude: position.coords.longitude
                        })
                    });

                    setGpsStatus("Position GPS partagée.");
                } catch (err) {
                    setGpsStatus(err.message || "Erreur pendant l'envoi GPS.");
                }
            },
            err => {
                if (err.code === 1) {
                    setGpsStatus("Autorise la géolocalisation dans ton navigateur.");
                } else if (err.code === 2) {
                    setGpsStatus("Position GPS indisponible.");
                } else {
                    setGpsStatus("Délai dépassé pendant la recherche GPS.");
                }
            },
            {
                enableHighAccuracy: true,
                maximumAge: 3000,
                timeout: 15000
            }
        );

        return () => navigator.geolocation.clearWatch(watchId);
    }, [activeOrder?.id]);

    const startDelivery = async orderId => {
        setBusyId(orderId);
        setError("");
        setMessage("");

        try {
            await api(`/delivery/orders/${orderId}/start`, {
                method: "PATCH"
            });

            setMessage(`La commande #${orderId} est en cours de livraison.`);
            await loadOrders();
        } catch (err) {
            setError(err.message);
        } finally {
            setBusyId(null);
        }
    };

    const completeDelivery = async orderId => {
        if (!window.confirm("Confirmer que cette commande a été livrée ?")) {
            return;
        }

        setBusyId(orderId);
        setError("");

        try {
            await api(`/delivery/orders/${orderId}/complete`, {
                method: "PATCH"
            });

            setMessage(`Commande #${orderId} livrée avec succès !`);
            await loadOrders();
        } catch (err) {
            setError(err.message);
        } finally {
            setBusyId(null);
        }
    };

    const logout = () => {
        clearAuth();
        navigate("/auth");
    };

    return (
        <main className="driver-page">
            <header className="driver-header">
                <div>
                    <div className="driver-brand">PIZZA PETE'S</div>
                    <h1>Espace livreur</h1>
                    <p>Gère tes commandes et partage ta position GPS.</p>
                </div>

                <button className="driver-logout" onClick={logout}>
                    Déconnexion
                </button>
            </header>

            {error && <div className="driver-alert error">{error}</div>}
            {message && <div className="driver-alert success">{message}</div>}

            {activeOrder && (
                <section className="driver-gps-panel">
                    <div>
                        <span className="driver-live-dot" />
                        <strong>Livraison en cours — commande #{activeOrder.id}</strong>
                    </div>
                    <p>{gpsStatus || "Activation du GPS..."}</p>
                    <small>
                        Garde cette page ouverte pendant la livraison et autorise
                        l'accès à ta position.
                    </small>
                </section>
            )}

            <section className="driver-orders-section">
                <div className="driver-section-heading">
                    <div>
                        <h2>Mes commandes</h2>
                        <p>{orders.length} commande(s) attribuée(s)</p>
                    </div>
                    <button
                        className="driver-refresh"
                        onClick={loadOrders}
                    >
                        Actualiser
                    </button>
                </div>

                {loading ? (
                    <p className="driver-empty">Chargement des commandes...</p>
                ) : orders.length === 0 ? (
                    <p className="driver-empty">
                        Aucune commande ne t'est attribuée pour le moment.
                    </p>
                ) : (
                    <div className="driver-orders-grid">
                        {orders.map(order => (
                            <article className="driver-order-card" key={order.id}>
                                <div className="driver-order-top">
                                    <strong>Commande #{order.id}</strong>
                                    <span className={`driver-status ${order.status?.toLowerCase()}`}>
                                        {order.status}
                                    </span>
                                </div>

                                <div className="driver-order-info">
                                    <p><strong>Client :</strong> {order.customer}</p>
                                    <p><strong>Adresse :</strong> {order.deliveryAddress}</p>
                                    <p><strong>Téléphone :</strong> {order.deliveryPhone}</p>
                                    {order.deliveryInstructions && (
                                        <p>
                                            <strong>Instructions :</strong>{" "}
                                            {order.deliveryInstructions}
                                        </p>
                                    )}
                                    <p>
                                        <strong>Total :</strong>{" "}
                                        {Number(order.totalPrice || 0).toFixed(2)} TND
                                    </p>
                                </div>

                                {order.status === "READY" && (
                                    <button
                                        className="driver-primary-button"
                                        disabled={busyId === order.id || Boolean(activeOrder)}
                                        onClick={() => startDelivery(order.id)}
                                    >
                                        {busyId === order.id
                                            ? "Démarrage..."
                                            : "Démarrer la livraison"}
                                    </button>
                                )}

                                {order.status === "OUT_FOR_DELIVERY" && (
                                    <button
                                        className="driver-complete-button"
                                        disabled={busyId === order.id}
                                        onClick={() => completeDelivery(order.id)}
                                    >
                                        {busyId === order.id
                                            ? "Confirmation..."
                                            : "Confirmer la livraison"}
                                    </button>
                                )}

                                {order.status === "DELIVERED" && (
                                    <p className="driver-delivered">
                                        Livraison terminée
                                    </p>
                                )}
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}
