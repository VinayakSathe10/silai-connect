import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import SplashScreen from "./components/SplashScreen";
import LandingPage from "./pages/LandingPage";
import JoinPage from "./pages/JoinPage";
import LoginPage from "./pages/LoginPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import CustomerDashboard from "./pages/CustomerDashboard";
import AIDesignerPage from "./pages/AIDesignerPage";
import BrowseDesignsPage from "./pages/BrowseDesignsPage";
import MyOrdersPage from "./pages/MyOrdersPage";
import ProfilePage from "./pages/ProfilePage";
import TrackOrderPage from "./pages/TrackOrderPage";
import NotificationsPage from "./pages/NotificationsPage";
import HelpSupportPage from "./pages/HelpSupportPage";
import TailorPage from "./pages/TailorPage";
import TrendingDesignsPage from "./pages/TrendingDesignsPage";
import DesignDetailPage from "./pages/DesignDetailPage";
import ReorderPage from "./pages/ReorderPage";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <Routes>
      {/* Auth Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/join" element={<JoinPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* Main Dashboard Routes */}
      <Route path="/dashboard" element={<CustomerDashboard />} />
      
      {/* Design Routes */}
      <Route path="/ai-designer" element={<AIDesignerPage />} />
      <Route path="/browse" element={<BrowseDesignsPage />} />
      <Route path="/trending-designs" element={<TrendingDesignsPage />} />
      <Route path="/design/:id" element={<DesignDetailPage />} />
      <Route path="/tailors" element={<TailorPage />} />
      
      {/* User Routes */}
      <Route path="/orders" element={<MyOrdersPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/track" element={<TrackOrderPage />} />
      <Route path="/notifications" element={<NotificationsPage />} />
      <Route path="/help" element={<HelpSupportPage />} />
      <Route path="/reorder" element={<ReorderPage />} />
    </Routes>
  );
}