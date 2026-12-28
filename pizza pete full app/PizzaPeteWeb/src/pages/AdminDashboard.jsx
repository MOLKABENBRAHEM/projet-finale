
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, clearAuth } from "../services/api";
import { LanguageSwitcher, useLanguage } from "../i18n/LanguageContext";
import "../styles/admin.css";
import "../styles/dashboard.css";

const statuses = [
  "PENDING", "CONFIRMED", "PREPARING", "READY",
  "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"
];

const statusColors = {
  PENDING: "#FBBF24",
  CONFIRMED: "#38BDF8",
  PREPARING: "#A78BFA",
  READY: "#34D399",
  OUT_FOR_DELIVERY: "#FB923C",
  DELIVERED: "#22C55E",
  CANCELLED: "#F87171"
};

const money = (value) => `${Number(value || 0).toFixed(2)} DT`;
const dateLabel = (value) =>
  value ? new Date(value).toLocaleString() : "—";

const blankProduct = {
  name: "",
  description: "",
  category: "pizza",
  price: "",
  imageUrl: "",
  active: true
};

const blankStock = {
  name: "Mozzarella",
  quantity: "",
  unit: "kg",
  threshold: ""
};

export default function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [products, setProducts] = useState([]);
  const [stock, setStock] = useState([]);

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const [orderQuery, setOrderQuery] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("ALL");
  const [customerQuery, setCustomerQuery] = useState("");

  const [editing, setEditing] = useState(null);
  const [productForm, setProductForm] = useState(blankProduct);
  const [stockForm, setStockForm] = useState(blankStock);
  const [history, setHistory] = useState(null);

  const navigate = useNavigate();
  const { t } = useLanguage();

  // LOAD DATA
  const load = useCallback(async () => {
    setError("");

    try {
      const [d, o, u, dr, p, iv] = await Promise.all([
        api("/admin/dashboard"),
        api("/admin/orders"),
        api("/admin/users"),
        api("/admin/drivers"),
        api("/admin/catalog"),
        api("/admin/inventory")
      ]);

      setDashboard(d);
      setOrders(o);
      setUsers(u);
      setDrivers(dr);
      setProducts(p);
      setStock(iv);
    } catch (e) {
      setError(e.message || t("Unable to load the admin dashboard."));

      if (e.message?.includes("401") || e.message?.includes("403")) {
        navigate("/auth", { replace: true });
      }
    }
  }, [navigate, t]);

  useEffect(() => {
    load();
    const timer = window.setInterval(load, 30000);
    return () => window.clearInterval(timer);
  }, [load]);

  // API ACTIONS
  const act = async (fn) => {
    setBusy(true);
    setError("");

    try {
      await fn();
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const updateStatus = (id, status) =>
    act(() =>
      api(`/admin/orders/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status })
      })
    );

  const assignDriver = (id, driverId) =>
    driverId &&
    act(() =>
      api(`/admin/orders/${id}/driver`, {
        method: "PATCH",
        body: JSON.stringify({ driverId: Number(driverId) })
      })
    );

  const updateRole = (id, role) =>
    act(() =>
      api(`/admin/users/${id}/role`, {
        method: "PATCH",
        body: JSON.stringify({ role })
      })
    );

  const signOut = async () => {
    try {
      await api("/auth/logout", { method: "POST" });
    } catch {}

    clearAuth();
    navigate("/auth", { replace: true });
  };

  // ORDER SEARCH AND FILTER
  const filteredOrders = useMemo(
    () =>
      orders.filter((o) => {
        const query = orderQuery.trim().replace(/^#/, "").toLowerCase();

        const matchesSearch =
          !query ||
          String(o.id).includes(query) ||
          (o.customer || "").toLowerCase().includes(query);

        const matchesStatus =
          orderStatusFilter === "ALL" ||
          o.status === orderStatusFilter;

        return matchesSearch && matchesStatus;
      }),
    [orders, orderQuery, orderStatusFilter]
  );

  // CUSTOMER SEARCH
  const filteredUsers = useMemo(
    () =>
      users.filter(
        (u) =>
          !customerQuery ||
          (u.fullName || "").toLowerCase().includes(customerQuery.toLowerCase()) ||
          (u.email || "").toLowerCase().includes(customerQuery.toLowerCase())
      ),
    [users, customerQuery]
  );

  // PRODUCT MANAGEMENT
  const saveProduct = () =>
    act(async () => {
      await api(
        editing ? `/admin/catalog/${editing}` : "/admin/catalog",
        {
          method: editing ? "PUT" : "POST",
          body: JSON.stringify({
            ...productForm,
            price: Number(productForm.price)
          })
        }
      );

      setEditing(null);
      setProductForm(blankProduct);
    });

  const beginEdit = (p) => {
    setEditing(p.id);
    setProductForm({ ...p, price: String(p.price) });

    document.querySelector("#menu-management")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  // STOCK MANAGEMENT
  const saveStock = () =>
    act(async () => {
      await api("/admin/inventory", {
        method: "POST",
        body: JSON.stringify({
          ...stockForm,
          quantity: Number(stockForm.quantity),
          threshold: Number(stockForm.threshold)
        })
      });

      setStockForm(blankStock);
    });

  // CUSTOMER HISTORY
  const showHistory = async (user) => {
    try {
      setHistory({
        user,
        orders: await api(`/admin/users/${user.id}/orders`)
      });
    } catch (e) {
      setError(e.message);
    }
  };

  // CHART DATA
  const sales = dashboard?.lastSevenDays || [];
  const heat = dashboard?.heatmap || [];

  const maxRevenue = Math.max(
    1,
    ...sales.map((day) => Number(day.revenue || 0))
  );

  const maxHeat = Math.max(
    1,
    ...heat.map((cell) => Number(cell.revenue || 0))
  );

  const statusStats = statuses
    .map((status) => ({
      status,
      count: orders.filter((order) => order.status === status).length,
      color: statusColors[status]
    }))
    .filter((item) => item.count > 0);

  const statusTotal = statusStats.reduce(
    (sum, item) => sum + item.count,
    0
  );

  let donutPosition = 0;

  const donutGradient = statusStats
    .map((item) => {
      const start = donutPosition;
      donutPosition += statusTotal
        ? (item.count / statusTotal) * 100
        : 0;

      return `${item.color} ${start}% ${donutPosition}%`;
    })
    .join(", ");

  const linePoints = sales.map((day, index) => ({
    x: sales.length > 1
      ? 35 + (index * 630) / (sales.length - 1)
      : 350,
    y: 180 - (Number(day.revenue || 0) / maxRevenue) * 145
  }));

  const linePath = linePoints
    .map((point, index) =>
      `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
    )
    .join(" ");

  const areaPath = linePoints.length
    ? `${linePath} L ${linePoints[linePoints.length - 1].x} 190 L ${linePoints[0].x} 190 Z`
    : "";

  // ORDER COUNTS
  const pendingCount = orders.filter(
    o => o.status === "PENDING"
  ).length;

  const preparingCount = orders.filter(
    o => ["CONFIRMED", "PREPARING"].includes(o.status)
  ).length;

  const deliveredCount = orders.filter(
    o => o.status === "DELIVERED"
  ).length;

  return (
    <div className="admin-shell">

      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <a className="admin-brand" href="/">
          ✦ <span>PIZZA<br />PETE'S</span>
        </a>

        <div className="admin-side-label">{t("WORKSPACE")}</div>

        <a className="admin-side-link active" href="#overview">
          ▦ <span>{t("Overview")}</span>
        </a>

        <a className="admin-side-link" href="#orders">
          ▤ <span>{t("Orders")}</span>
          <b>{dashboard?.pendingOrders || 0}</b>
        </a>

        <a className="admin-side-link" href="#menu-management">
          ◉ <span>{t("Menu")}</span>
        </a>

        <a className="admin-side-link" href="#customers">
          ♙ <span>{t("Customers")}</span>
        </a>

        <a className="admin-side-link" href="#inventory">
          ◌ <span>{t("Inventory")}</span>
        </a>

        <div className="admin-side-bottom">
          <span className="admin-live-dot" /> {t("API connected")}
        </div>
      </aside>

      <main className="admin-main" id="overview">

        {/* HEADER */}
        <header className="admin-topbar">
          <div>
            <span className="admin-eyebrow">PIZZA PETE'S · OPERATIONS</span>
            <h1>{t("Admin dashboard")}</h1>
            <p>{t("Live overview of orders, sales and delivery operations.")}</p>
          </div>

          <div className="admin-actions">
            <LanguageSwitcher />
            <button className="admin-signout" onClick={signOut}>
              {t("Sign out")}
            </button>
          </div>
        </header>

        {error && (
          <div className="admin-error" role="alert">
            {error}
            <button onClick={load}>{t("Retry")}</button>
          </div>
        )}

        {!dashboard ? (
          <div className="admin-loading">{t("Loading dashboard…")}</div>
        ) : (
          <>

            {/* MAIN STATISTICS */}
            <section className="admin-kpis admin-kpis-wide">

              <article className="admin-kpi revenue">
                <small>{t("Today's revenue")}</small>
                <strong>{money(dashboard.revenueToday)}</strong>
                <span>{dashboard.ordersToday} {t("orders today")}</span>
              </article>

              <article className="admin-kpi revenue">
                <small>{t("This week's revenue")}</small>
                <strong>{money(dashboard.revenueThisWeek)}</strong>
                <span>{dashboard.ordersThisWeek} {t("orders this week")}</span>
              </article>

              <article className="admin-kpi revenue">
                <small>{t("This month's revenue")}</small>
                <strong>{money(dashboard.revenueThisMonth)}</strong>
                <span>{dashboard.ordersThisMonth} {t("orders this month")}</span>
              </article>

              <article className="admin-kpi">
                <small>{t("Customers")}</small>
                <strong>{dashboard.customers}</strong>
                <span>{t("Registered customers")}</span>
              </article>

              <article className="admin-kpi">
                <small>{t("Average basket this month")}</small>
                <strong>{money(dashboard.averageOrderValue)}</strong>
                <span>{dashboard.totalOrders} {t("lifetime orders")}</span>
              </article>

              <article className="admin-kpi">
                <small>{t("Needs attention")}</small>
                <strong>{dashboard.pendingOrders}</strong>
                <span>
                  {dashboard.inKitchen} {t("in kitchen")} ·{" "}
                  {dashboard.onTheRoad} {t("on the road")}
                </span>
              </article>

            </section>

            {/* CHARTS */}
            <section className="admin-charts-grid">

              {/* ORDERS DONUT */}
              <article className="admin-panel chart-panel">
                <div className="admin-panel-head">
                  <div>
                    <span className="admin-eyebrow">ORDERS ANALYTICS</span>
                    <h2>{t("Orders by status")}</h2>
                  </div>
                  <span className="admin-total-pill">
                    {statusTotal} {t("orders")}
                  </span>
                </div>

                <div className="donut-layout">
                  <div
                    className="donut-chart"
                    style={{
                      background: statusTotal
                        ? `conic-gradient(${donutGradient})`
                        : "#263449"
                    }}
                  >
                    <div className="donut-hole">
                      <strong>{statusTotal}</strong>
                      <span>{t("Total orders")}</span>
                    </div>
                  </div>

                  <div className="donut-legend">
                    {statusStats.map((item) => (
                      <div className="legend-item" key={item.status}>
                        <span
                          className="legend-dot"
                          style={{ background: item.color }}
                        />
                        <span className="legend-name">
                          {t(item.status.replaceAll("_", " "))}
                        </span>
                        <strong>{item.count}</strong>
                        <small>
                          {statusTotal
                            ? `${Math.round((item.count / statusTotal) * 100)}%`
                            : "0%"}
                        </small>
                      </div>
                    ))}

                    {!statusStats.length && (
                      <p className="admin-empty">{t("No orders yet.")}</p>
                    )}
                  </div>
                </div>
              </article>

              {/* REVENUE HISTOGRAM */}
              <article className="admin-panel chart-panel">
                <div className="admin-panel-head">
                  <div>
                    <span className="admin-eyebrow">WEEKLY PERFORMANCE</span>
                    <h2>{t("Revenue histogram")}</h2>
                  </div>
                  <span className="admin-total-pill">
                    {money(dashboard.revenueThisWeek)}
                  </span>
                </div>

                <div className="power-bars">
                  {sales.map((day) => {
                    const revenue = Number(day.revenue || 0);
                    const height = Math.max(
                      4,
                      (revenue / maxRevenue) * 100
                    );

                    return (
                      <div
                        className="power-bar-col"
                        key={day.date}
                        title={`${day.date}: ${money(revenue)}`}
                      >
                        <strong>{revenue.toFixed(0)}</strong>
                        <div className="power-bar-bg">
                          <i style={{ height: `${height}%` }} />
                        </div>
                        <small>
                          {new Date(`${day.date}T12:00:00`).toLocaleDateString(
                            undefined,
                            { weekday: "short" }
                          )}
                        </small>
                      </div>
                    );
                  })}

                  {!sales.length && (
                    <p className="admin-empty">{t("No sales data yet.")}</p>
                  )}
                </div>
              </article>

              {/* SALES EVOLUTION */}
              <article className="admin-panel chart-panel line-panel">
                <div className="admin-panel-head">
                  <div>
                    <span className="admin-eyebrow">SALES TREND</span>
                    <h2>{t("Sales evolution")}</h2>
                  </div>
                  <span className="admin-total-pill">
                    {money(dashboard.revenueThisWeek)}
                  </span>
                </div>

                <div className="power-line-wrap">
                  <svg
                    viewBox="0 0 700 220"
                    role="img"
                    aria-label="Sales evolution over the last seven days"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient
                        id="salesAreaGradient"
                        x1="0" y1="0" x2="0" y2="1"
                      >
                        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                      </linearGradient>

                      <linearGradient id="salesLineGradient">
                        <stop offset="0%" stopColor="#38BDF8" />
                        <stop offset="100%" stopColor="#A78BFA" />
                      </linearGradient>
                    </defs>

                    {[35, 80, 125, 170].map((y) => (
                      <line
                        key={y}
                        x1="25" y1={y} x2="675" y2={y}
                        stroke="rgba(148,163,184,0.15)"
                        strokeDasharray="5 6"
                      />
                    ))}

                    {linePoints.length > 1 && (
                      <path d={areaPath} fill="url(#salesAreaGradient)" />
                    )}

                    {linePoints.length > 1 && (
                      <path
                        d={linePath}
                        fill="none"
                        stroke="url(#salesLineGradient)"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}

                    {linePoints.map((point, index) => (
                      <g key={index}>
                        <circle
                          cx={point.x}
                          cy={point.y}
                          r="7"
                          fill="#0F172A"
                          stroke="#38BDF8"
                          strokeWidth="3"
                        >
                          <title>
                            {sales[index]?.date}: {money(sales[index]?.revenue)}
                          </title>
                        </circle>
                      </g>
                    ))}
                  </svg>
                </div>

                <div className="line-labels">
                  {sales.map((day) => (
                    <span key={day.date}>
                      {new Date(`${day.date}T12:00:00`).toLocaleDateString(
                        undefined,
                        { weekday: "short" }
                      )}
                    </span>
                  ))}
                </div>
              </article>

              {/* TOP PRODUCTS */}
              <article className="admin-panel chart-panel">
                <div className="admin-panel-head">
                  <div>
                    <span className="admin-eyebrow">TOP SELLERS</span>
                    <h2>{t("Most ordered items")}</h2>
                  </div>
                </div>

                <div className="admin-status-list">
                  {(dashboard.topItems || []).map((item, i) => (
                    <div className="admin-status-row" key={item.name}>
                      <b className="admin-rank">{i + 1}</b>
                      <span>{item.name}</span>
                      <b>{item.quantity}</b>
                    </div>
                  ))}

                  {!dashboard.topItems?.length && (
                    <p className="admin-empty">{t("No order items yet.")}</p>
                  )}
                </div>
              </article>

            </section>

            {/* ALERTS */}
            <section className="admin-panel">
              <div className="admin-panel-head">
                <div>
                  <span className="admin-eyebrow">PETE'S CONTROL CENTER</span>
                  <h2>{t("Alerts and insights")}</h2>
                </div>
                <span className="admin-total-pill">
                  {dashboard.alerts?.length || 0} {t("active alerts")}
                </span>
              </div>

              <div className="admin-alert-grid">
                {(dashboard.alerts || []).map((a, i) => (
                  <article
                    className={`admin-alert alert-${a.type.toLowerCase()}`}
                    key={`${a.type}-${i}`}
                  >
                    <b>
                      {a.type === "WAITING" ? "◷"
                        : a.type === "LOW_STOCK" ? "!"
                        : a.type === "NEW_ORDER" ? "✦" : "↗"}{" "}
                      {a.title}
                    </b>

                    <span>{a.detail}</span>

                    {a.orderId && (
                      <button
                        onClick={() =>
                          document.querySelector("#orders")?.scrollIntoView({
                            behavior: "smooth"
                          })
                        }
                      >
                        {t("View orders")}
                      </button>
                    )}
                  </article>
                ))}

                {!dashboard.alerts?.length && (
                  <p className="admin-empty">{t("No alerts right now.")}</p>
                )}
              </div>
            </section>

            {/* HEATMAP */}
            <section className="admin-panel">
              <div className="admin-panel-head">
                <div>
                  <span className="admin-eyebrow">{t("SALES HEATMAP")}</span>
                  <h2>{t("Revenue by day and hour")}</h2>
                </div>
              </div>

              <div className="admin-heatmap">
                <div className="heat-row heat-head">
                  <span />
                  {Array.from({ length: 24 }, (_, h) => (
                    <small key={h}>
                      {h % 3 === 0 ? String(h).padStart(2, "0") : ""}
                    </small>
                  ))}
                </div>

                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                  (day, d) => (
                    <div className="heat-row" key={day}>
                      <b>{t(day)}</b>

                      {Array.from({ length: 24 }, (_, h) => {
                        const c = heat.find(
                          (x) => x.day === d && x.hour === h
                        );
                        const amount = Number(c?.revenue || 0);

                        return (
                          <i
                            key={h}
                            title={`${day} ${h}:00 · ${money(amount)} · ${c?.orders || 0} orders`}
                            style={{
                              background: amount
                                ? `rgba(226,157,74,${0.15 + 0.8 * amount / maxHeat})`
                                : undefined
                            }}
                          />
                        );
                      })}
                    </div>
                  )
                )}
              </div>

              <p className="heat-legend">
                {t("Quiet periods are dark; higher revenue periods glow brighter.")}
              </p>
            </section>

            {/* =================================
                PREMIUM ORDER MANAGEMENT
            ================================= */}
            <section className="admin-panel orders-panel" id="orders">

              <div className="orders-heading">
                <div>
                  <span className="admin-eyebrow">PIZZA PETE'S · FULFILMENT</span>
                  <h2>{t("Order management")}</h2>
                  <p>Monitor and manage every customer order.</p>
                </div>

                <button
                  className="orders-refresh"
                  disabled={busy}
                  onClick={load}
                >
                  ↻ Refresh orders
                </button>
              </div>

              {/* ORDER STATISTICS */}
              <div className="orders-stats">

                <article className="orders-stat">
                  <span>Total orders</span>
                  <strong>{orders.length}</strong>
                  <small>All customer orders</small>
                </article>

                <article className="orders-stat pending">
                  <span>Pending</span>
                  <strong>{pendingCount}</strong>
                  <small>Waiting for confirmation</small>
                </article>

                <article className="orders-stat preparing">
                  <span>Preparing</span>
                  <strong>{preparingCount}</strong>
                  <small>Being prepared</small>
                </article>

                <article className="orders-stat delivered">
                  <span>Delivered</span>
                  <strong>{deliveredCount}</strong>
                  <small>Successfully completed</small>
                </article>

              </div>

              {/* SEARCH AND FILTERS */}
              <div className="orders-toolbar">

                <div className="orders-search-box">
                  <span>⌕</span>
                  <input
                    value={orderQuery}
                    onChange={(e) => setOrderQuery(e.target.value)}
                    placeholder="Search order ID or customer..."
                  />
                </div>

                <select
                  className="orders-filter"
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                >
                  <option value="ALL">All statuses</option>
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status.replaceAll("_", " ")}
                    </option>
                  ))}
                </select>

                <span className="orders-result-count">
                  {filteredOrders.length} orders found
                </span>

              </div>

              {/* ORDERS TABLE */}
              <div className="admin-table-wrap orders-table-wrap">
                <table className="admin-table orders-table">

                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Customer</th>
                      <th>Order details</th>
                      <th>Date</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Delivery</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredOrders.map((o) => (
                      <tr key={o.id}>

                        <td>
                          <b className="orders-id">#{o.id}</b>
                          <small>Customer order</small>
                        </td>

                        <td>
                          <b>{o.customer || "Unknown customer"}</b>
                          <small>{o.deliveryPhone || "No phone"}</small>
                        </td>

                        <td>
                          <div className="orders-items">
                            {(o.items || []).map((item, index) => (
                              <span key={index}>
                                {item.quantity}× {item.catalogName}
                              </span>
                            ))}
                          </div>
                        </td>

                        <td>{dateLabel(o.createdAt)}</td>

                        <td className="admin-money">
                          {money(o.totalPrice)}
                        </td>

                        <td>
                          <span className={`order-status status-${(o.status || "").toLowerCase().replaceAll("_", "-")}`}>
                            <i />
                            {o.status.replaceAll("_", " ")}
                          </span>

                          <select
                            className="admin-select orders-status-select"
                            value={o.status}
                            disabled={busy}
                            onChange={(e) =>
                              updateStatus(o.id, e.target.value)
                            }
                          >
                            {statuses.map((s) => (
                              <option key={s} value={s}>
                                {s.replaceAll("_", " ")}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td>
                          <select
                            className="admin-select"
                            value={o.driverId || ""}
                            disabled={busy || !drivers.length}
                            onChange={(e) =>
                              assignDriver(o.id, e.target.value)
                            }
                          >
                            <option value="">Unassigned</option>
                            {drivers.map((d) => (
                              <option key={d.id} value={d.id}>
                                {d.fullName}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td>
                          <div className="orders-actions">
                            {o.status === "PENDING" && (
                              <>
                                <button
                                  className="orders-accept"
                                  disabled={busy}
                                  onClick={() =>
                                    updateStatus(o.id, "CONFIRMED")
                                  }
                                >
                                  Accept
                                </button>

                                <button
                                  className="orders-reject"
                                  disabled={busy}
                                  onClick={() =>
                                    updateStatus(o.id, "CANCELLED")
                                  }
                                >
                                  Reject
                                </button>
                              </>
                            )}
                          </div>
                        </td>

                      </tr>
                    ))}

                    {!filteredOrders.length && (
                      <tr>
                        <td colSpan="8" className="admin-empty">
                          No orders match your search.
                        </td>
                      </tr>
                    )}
                  </tbody>

                </table>
              </div>
            </section>

            {/* MENU MANAGEMENT */}
            <section className="admin-panel" id="menu-management">
              <div className="admin-panel-head">
                <div>
                  <span className="admin-eyebrow">{t("CATALOG")}</span>
                  <h2>{t("Menu management")}</h2>
                </div>

                <span className="admin-total-pill">
                  {products.filter((p) => p.active).length}{" "}
                  {t("active products")}
                </span>
              </div>

              <form
                className="admin-product-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  saveProduct();
                }}
              >
                <input
                  required
                  placeholder={t("Product name")}
                  value={productForm.name}
                  onChange={(e) =>
                    setProductForm({ ...productForm, name: e.target.value })
                  }
                />

                <input
                  required
                  placeholder={t("Description")}
                  value={productForm.description}
                  onChange={(e) =>
                    setProductForm({
                      ...productForm,
                      description: e.target.value
                    })
                  }
                />

                <select
                  value={productForm.category}
                  onChange={(e) =>
                    setProductForm({
                      ...productForm,
                      category: e.target.value
                    })
                  }
                >
                  {["pizza", "drink", "dessert", "extra", "offer"].map((c) => (
                    <option key={c} value={c}>{t(c)}</option>
                  ))}
                </select>

                <input
                  required
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder={t("Price DT")}
                  value={productForm.price}
                  onChange={(e) =>
                    setProductForm({ ...productForm, price: e.target.value })
                  }
                />

                <input
                  placeholder={t("Image URL")}
                  value={productForm.imageUrl || ""}
                  onChange={(e) =>
                    setProductForm({
                      ...productForm,
                      imageUrl: e.target.value
                    })
                  }
                />

                <label className="admin-check">
                  <input
                    type="checkbox"
                    checked={!!productForm.active}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        active: e.target.checked
                      })
                    }
                  />
                  {t("Available")}
                </label>

                <button className="admin-refresh" type="submit" disabled={busy}>
                  {editing ? t("Save changes") : t("Add product")}
                </button>

                {editing && (
                  <button
                    type="button"
                    className="admin-refresh"
                    onClick={() => {
                      setEditing(null);
                      setProductForm(blankProduct);
                    }}
                  >
                    {t("Cancel")}
                  </button>
                )}
              </form>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>{t("Product")}</th>
                      <th>{t("Category")}</th>
                      <th>{t("Price")}</th>
                      <th>{t("Availability")}</th>
                      <th>{t("Actions")}</th>
                    </tr>
                  </thead>

                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id}>
                        <td>
                          <b>{p.name}</b>
                          <small>{p.description}</small>
                        </td>

                        <td>{t(p.category)}</td>
                        <td>{money(p.price)}</td>
                        <td>{p.active ? t("Available") : t("Hidden")}</td>

                        <td>
                          <button
                            className="admin-inline"
                            onClick={() => beginEdit(p)}
                          >
                            {t("Edit")}
                          </button>

                          <button
                            className={`admin-inline ${p.active ? "danger" : ""}`}
                            onClick={() =>
                              act(() =>
                                api(`/admin/catalog/${p.id}`, {
                                  method: "PUT",
                                  body: JSON.stringify({
                                    ...p,
                                    active: !p.active
                                  })
                                })
                              )
                            }
                          >
                            {p.active ? t("Disable") : t("Enable")}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* CUSTOMERS */}
            <section className="admin-panel" id="customers">
              <div className="admin-panel-head">
                <div>
                  <span className="admin-eyebrow">{t("CUSTOMER CARE")}</span>
                  <h2>{t("Customers and order history")}</h2>
                </div>

                <input
                  className="admin-search"
                  value={customerQuery}
                  onChange={(e) => setCustomerQuery(e.target.value)}
                  placeholder={t("Search name or email")}
                />
              </div>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>{t("Customer")}</th>
                      <th>{t("Email")}</th>
                      <th>{t("Phone")}</th>
                      <th>{t("Orders")}</th>
                      <th>{t("Total spent")}</th>
                      <th>{t("Role")}</th>
                      <th>{t("History")}</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredUsers.map((u) => (
                      <tr key={u.id}>
                        <td><b>{u.fullName}</b></td>
                        <td>{u.email}</td>
                        <td>{u.phone || "—"}</td>
                        <td>{u.orderCount}</td>
                        <td>{money(u.totalSpent)}</td>

                        <td>
                          <select
                            className="admin-select"
                            value={u.role}
                            onChange={(e) =>
                              updateRole(u.id, e.target.value)
                            }
                          >
                            <option value="CUSTOMER">{t("Customer")}</option>
                            <option value="DELIVERY">{t("Delivery")}</option>
                            <option value="ADMIN">{t("Admin")}</option>
                          </select>
                        </td>

                        <td>
                          <button
                            className="admin-inline"
                            onClick={() => showHistory(u)}
                          >
                            {t("View orders")}
                          </button>
                        </td>
                      </tr>
                    ))}

                    {!filteredUsers.length && (
                      <tr>
                        <td colSpan="7" className="admin-empty">
                          {t("No customers found.")}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {/* INVENTORY */}
            <section className="admin-panel" id="inventory">
              <div className="admin-panel-head">
                <div>
                  <span className="admin-eyebrow">{t("STOCK CONTROL")}</span>
                  <h2>{t("Ingredient inventory")}</h2>
                </div>

                <span className="admin-total-pill">
                  {t("Low stock alerts use these thresholds")}
                </span>
              </div>

              <form
                className="admin-stock-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  saveStock();
                }}
              >
                <input
                  required
                  placeholder={t("Ingredient")}
                  value={stockForm.name}
                  onChange={(e) =>
                    setStockForm({ ...stockForm, name: e.target.value })
                  }
                />

                <input
                  required
                  type="number"
                  min="0"
                  step="0.1"
                  placeholder={t("Quantity")}
                  value={stockForm.quantity}
                  onChange={(e) =>
                    setStockForm({ ...stockForm, quantity: e.target.value })
                  }
                />

                <input
                  required
                  placeholder={t("Unit")}
                  value={stockForm.unit}
                  onChange={(e) =>
                    setStockForm({ ...stockForm, unit: e.target.value })
                  }
                />

                <input
                  required
                  type="number"
                  min="0"
                  step="0.1"
                  placeholder={t("Alert below")}
                  value={stockForm.threshold}
                  onChange={(e) =>
                    setStockForm({ ...stockForm, threshold: e.target.value })
                  }
                />

                <button className="admin-refresh" type="submit" disabled={busy}>
                  {t("Save stock")}
                </button>
              </form>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>{t("Ingredient")}</th>
                      <th>{t("In stock")}</th>
                      <th>{t("Low threshold")}</th>
                      <th>{t("State")}</th>
                    </tr>
                  </thead>

                  <tbody>
                    {stock.map((i) => (
                      <tr key={i.id}>
                        <td><b>{i.name}</b></td>
                        <td>{i.quantity} {i.unit}</td>
                        <td>{i.threshold} {i.unit}</td>
                        <td>
                          {Number(i.quantity) <= Number(i.threshold)
                            ? t("Low stock")
                            : t("Healthy")}
                        </td>
                      </tr>
                    ))}

                    {!stock.length && (
                      <tr>
                        <td colSpan="4" className="admin-empty">
                          {t("Add mozzarella and other ingredients to enable stock alerts.")}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

          </>
        )}

        <footer className="admin-footer">
          PIZZA PETE'S OPERATIONS
        </footer>
      </main>

      {/* CUSTOMER HISTORY MODAL */}
      {history && (
        <div
          className="admin-modal-backdrop"
          onClick={() => setHistory(null)}
        >
          <section
            className="admin-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-panel-head">
              <div>
                <span className="admin-eyebrow">
                  {t("CUSTOMER HISTORY")}
                </span>
                <h2>{history.user.fullName}</h2>
              </div>

              <button
                className="admin-refresh"
                onClick={() => setHistory(null)}
              >
                {t("Close")}
              </button>
            </div>

            {history.orders.length ? (
              history.orders.map((o) => (
                <article className="history-order" key={o.id}>
                  <b>
                    #{o.id} · {o.status} · {money(o.totalPrice)}
                  </b>
                  <small>
                    {dateLabel(o.createdAt)} —{" "}
                    {(o.items || [])
                      .map((i) => `${i.quantity}× ${i.catalogName}`)
                      .join(", ")}
                  </small>
                </article>
              ))
            ) : (
              <p className="admin-empty">{t("No previous orders.")}</p>
            )}
          </section>
        </div>
      )}

    </div>
  );
}
