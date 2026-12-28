
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/auth.css";
import { LanguageSwitcher, useLanguage } from "../i18n/LanguageContext";
import { api, getToken, signIn, signUp } from "../services/api";

function Auth() {
    const [isSignup, setIsSignup] = useState(false);
    const [message, setMessage] = useState("");
    const [busy, setBusy] = useState(false);
    const navigate = useNavigate();
    const { t } = useLanguage();

    useEffect(() => {
        if (!getToken()) return;
        let active = true;
        api("/auth/me").then((user) => {
            if (active) navigate(user.role === "ADMIN" ? "/admin" : "/account", { replace: true });
        }).catch((error) => {
            if (active && !getToken()) return;
            if (active) setMessage(error.message || t("Could not verify your saved login."));
        });
        return () => { active = false; };
    }, [navigate, t]);

    const openUserHome = (user) => {
        const requested = new URLSearchParams(window.location.search).get("continue");
        const safeRequested = requested?.startsWith("/") && !requested.startsWith("//") ? requested : "/account";
        navigate(user.role === "ADMIN" ? "/admin" : safeRequested, { replace: true });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        setBusy(true);
        setMessage("");
        try {
            openUserHome(await signIn(form.get("email"), form.get("password")));
        } catch (error) {
            setMessage(error.message || t("Could not sign in."));
        } finally {
            setBusy(false);
        }
    };

    const handleSignup = async (e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        const password = form.get("signupPassword");
        const confirmPassword = form.get("confirmPassword");

        if (password !== confirmPassword) {
            setMessage(t("Passwords do not match."));
            return;
        }
        setBusy(true);
        setMessage("");
        try {
            openUserHome(await signUp(form.get("fullName"), form.get("email"), password));
        } catch (error) {
            setMessage(error.message || t("Could not create your account."));
        } finally {
            setBusy(false);
        }
    };

    const switchForm = (signup) => {
        setIsSignup(signup);
        setMessage("");
    };

    return (
        <div className="auth-page">

            {/* VIDEO BACKGROUND */}
            <div className="video-background">
                <video autoPlay muted loop playsInline preload="auto">
                    <source src="/videos/fire-background.mp4" type="video/mp4" />
                    Votre navigateur ne supporte pas la vidéo.
                </video>
            </div>

            <div className="video-overlay"></div>
            <div className="gold-particles"></div>

            {/* NAVBAR */}
            <header className="auth-navbar">
                <Link to="/" className="auth-brand">
                    <span className="brand-icon">✦</span>
                    PIZZA <span>PETE'S</span>
                </Link>

                <Link to="/" className="back-home">
                    <span>←</span> Back to home
                </Link>
                <LanguageSwitcher />
            </header>

            {/* MAIN */}
            <main className="auth-container">

                {/* LEFT SIDE */}
                <section className="auth-welcome">

                    <div className="welcome-label">
                        <span></span>
                        AUTHENTIC ITALIAN EXPERIENCE
                        <span></span>
                    </div>

                    <h1>
                        Good food.<br />
                        <span>Great moments.</span>
                    </h1>

                    <p className="welcome-description">
                        Discover the taste of Italy, where every pizza
                        tells a story and every moment becomes special.
                    </p>

                    <div className="welcome-features">

                        <div className="feature-item">
                            <span className="feature-icon">✦</span>
                            <div>
                                <strong>Fresh Ingredients</strong>
                                <small>Quality in every bite</small>
                            </div>
                        </div>

                        <div className="feature-item">
                            <span className="feature-icon">♨</span>
                            <div>
                                <strong>Authentic Recipes</strong>
                                <small>Inspired by Italian tradition</small>
                            </div>
                        </div>

                    </div>

                    <div className="welcome-bottom">
                        <span>MADE WITH PASSION</span>
                        <div></div>
                        <span>EST. ITALIAN STYLE</span>
                    </div>

                </section>

                {/* RIGHT SIDE */}
                <section className="auth-card">

                    <div className="card-decoration"></div>

                    <div className="auth-card-header">
                        <div className="auth-logo">P</div>

                        <span className="card-eyebrow">
                            YOUR TABLE IS WAITING
                        </span>

                        <h2>
                            {isSignup ? (
                                <>Join <span>us.</span></>
                            ) : (
                                <>Welcome <span>back.</span></>
                            )}
                        </h2>

                        <p>
                            {isSignup
                                ? "Create your account and enjoy the experience."
                                : "Sign in to continue your experience."}
                        </p>
                    </div>

                    {/* LOGIN FORM */}
                    {!isSignup && (
                        <div className="auth-form active">

                            <form onSubmit={handleLogin}>

                                <div className="form-group">
                                    <label htmlFor="loginEmail">
                                        Email address
                                    </label>

                                    <input
                                        type="email"
                                        id="loginEmail"
                                        name="email"
                                        placeholder="your@email.com"
                                        autoComplete="email"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="loginPassword">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        id="loginPassword"
                                        name="password"
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                        required
                                    />
                                </div>

                                <div className="form-options">

                                    <label className="remember-option">
                                        <input
                                            type="checkbox"
                                            id="rememberMe"
                                        />
                                        <span>Remember me</span>
                                    </label>

                                    <a href="#forgot" className="forgot-link">
                                        Forgot password?
                                    </a>

                                </div>

                                <button
                                    type="submit"
                                    className="auth-submit"
                                    id="loginButton"
                                    disabled={busy}
                                >
                                    <span>{busy ? t("Please wait…") : t("Sign In")}</span>
                                    <span className="button-arrow">→</span>
                                </button>

                            </form>

                            <div className="auth-divider">
                                <span>OR</span>
                            </div>

                            <p className="switch-text">
                                New to Pizza Pete's?

                                <button
                                    type="button"
                                    id="showSignup"
                                    onClick={() => switchForm(true)}
                                >
                                    Create an account
                                </button>
                            </p>

                        </div>
                    )}

                    {/* SIGNUP FORM */}
                    {isSignup && (
                        <div className="auth-form active">

                            <form onSubmit={handleSignup}>

                                <div className="form-group">
                                    <label htmlFor="fullName">
                                        Full name
                                    </label>

                                    <input
                                        type="text"
                                        id="fullName"
                                        name="fullName"
                                        placeholder="Your full name"
                                        autoComplete="name"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="signupEmail">
                                        Email address
                                    </label>

                                    <input
                                        type="email"
                                        id="signupEmail"
                                        name="email"
                                        placeholder="your@email.com"
                                        autoComplete="email"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="signupPassword">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        id="signupPassword"
                                        name="signupPassword"
                                        placeholder="Minimum 6 characters"
                                        autoComplete="new-password"
                                        minLength={6}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="confirmPassword">
                                        Confirm password
                                    </label>

                                    <input
                                        type="password"
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        placeholder="Confirm your password"
                                        autoComplete="new-password"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="auth-submit"
                                    id="signupButton"
                                    disabled={busy}
                                >
                                    <span>{busy ? t("Please wait…") : t("Create Account")}</span>
                                    <span className="button-arrow">→</span>
                                </button>

                            </form>

                            <div className="auth-divider">
                                <span>OR</span>
                            </div>

                            <p className="switch-text">
                                Already have an account?

                                <button
                                    type="button"
                                    id="showLogin"
                                    onClick={() => switchForm(false)}
                                >
                                    Sign in
                                </button>
                            </p>

                        </div>
                    )}

                    {/* MESSAGE */}
                    <div
                        id="authMessage"
                        className="auth-message"
                        role="status"
                    >
                        {message}
                    </div>

                    <div className="card-footer">
                        <span>✦</span>
                        PIZZA PETE'S · MADE WITH PASSION
                        <span>✦</span>
                    </div>

                </section>

            </main>
        </div>
    );
}

export default Auth;
