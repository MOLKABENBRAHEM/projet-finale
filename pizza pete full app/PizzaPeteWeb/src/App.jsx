
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Auth from "./pages/Auth";
import Account from "./pages/Account";
import Dashboard from "./pages/Dashboard";
import PizzaCraft from "./pages/PizzaCraft";
import AdminDashboard from "./pages/AdminDashboard";
import Driver from "./pages/Driver";
import Tracking from "./pages/Tracking";

import { LanguageProvider } from "./i18n/LanguageContext";
import { ThemeProvider } from "./i18n/ThemeContext";

import "./styles/language.css";

function App() {
    return (
        <LanguageProvider>
            <ThemeProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/menu" element={<Menu />} />
                        <Route path="/menu.html" element={<Menu />} />
                        <Route path="/pizza-craft" element={<PizzaCraft />} />
                        <Route path="/auth" element={<Auth />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/account" element={<Account />} />
                        <Route path="/admin" element={<AdminDashboard />} />

                        {/* Espace livreur */}
                        <Route path="/driver" element={<Driver />} />

                        {/* Suivi GPS client */}
                        <Route path="/track/:orderId" element={<Tracking />} />

                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </BrowserRouter>
            </ThemeProvider>
        </LanguageProvider>
    );
}

export default App;
