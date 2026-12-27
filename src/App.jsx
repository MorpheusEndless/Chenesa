import { Routes, Route } from "react-router-dom";
import PublicLayout from "./components/layout/PublicLayout";
import AuthLayout from "./components/layout/AuthLayout";
import DashboardLayout from "./components/layout/DashboardLayout";
import ChenesaStarLayout from "./components/layout/ChenesaStarLayout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import SignupRole from "./pages/SignupRole";
import SignupDetails from "./pages/SignupDetails";
import CustomerSignup from "./pages/CustomerSignup";
import ChenesaStarSignup from "./pages/ChenesaStarSignup";
import Placeholder from "./pages/Placeholder";

import CustomerDashboard from "./pages/Dashboards/CustomerDashboard";
import Profile from "./pages/Dashboards/Profile";
import Bookings from "./pages/Dashboards/Bookings";
import ChenesaStars from "./pages/Dashboards/ChenesaStars";
import Location from "./pages/Dashboards/Location";
import Payments from "./pages/Dashboards/Payments";
import Vouchers from "./pages/Dashboards/Vouchers";
import Messaging from "./pages/Dashboards/Messaging";
import ChenesaStarDashboard from "./pages/Dashboards/ChenesaStarDashboard";

export default function App() {
  return (
    <Routes>
      {/* ── Split-frame auth pages ── */}
      <Route path="login" element={<Login />} />
      <Route path="signup" element={<Signup />} />
      <Route path="signup/role" element={<SignupRole />} />
      <Route path="signup/role/customer" element={<CustomerSignup />} />
      <Route path="signup/role/chesastar" element={<ChenesaStarSignup />} />

      {/* ── Remaining onboarding step — centered card layout ── */}
      <Route element={<AuthLayout />}>
        <Route path="signup/role/:role" element={<SignupDetails />} />
      </Route>

      {/* ── Public — with navbar ── */}
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Placeholder />} />
        <Route path="services/:slug" element={<Placeholder />} />
        <Route path="permanent-help/:slug" element={<Placeholder />} />
        <Route path="resources/:slug" element={<Placeholder />} />
        <Route path="become-a-chesastar" element={<Placeholder />} />
        <Route path="*" element={<Placeholder />} />
      </Route>

      {/* ── Customer Dashboard ── */}
      <Route path="dashboard" element={<DashboardLayout />}>
        <Route index element={<CustomerDashboard />} />
        <Route path="profile" element={<Profile />} />
        <Route path="bookings" element={<Bookings />} />
        <Route path="chesenastars" element={<ChenesaStars />} />
        <Route path="location" element={<Location />} />
        <Route path="payments" element={<Payments />} />
        <Route path="vouchers" element={<Vouchers />} />
        <Route path="messaging" element={<Messaging />} />
        <Route path="*" element={<Placeholder />} />
      </Route>

      {/* ── ChenesaStar Dashboard ── */}
      <Route path="chesastar-dashboard" element={<ChenesaStarLayout />}>
        <Route index element={<ChenesaStarDashboard />} />
        <Route path="profile" element={<Profile isStar />} />
        <Route path="bookings" element={<Bookings />} />
        <Route path="location" element={<Location />} />
        <Route path="payments" element={<Payments />} />
        <Route path="vouchers" element={<Vouchers />} />
        <Route path="messaging" element={<Messaging />} />
        <Route path="*" element={<Placeholder />} />
      </Route>
    </Routes>
  );
}