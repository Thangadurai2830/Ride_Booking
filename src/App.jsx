import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Context Providers
import { AuthProvider } from "./contexts/AuthContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { RideProvider } from "./contexts/RideContext";
import { NotificationProvider } from "./contexts/NotificationContext";

// Global Components (updated based on your folder structure)
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Notification from "./components/Notification.jsx";
import Loader from "./components/Loader.jsx";

// Pages
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import RiderDashboard from "./pages/RiderDashboard.jsx";
import DriverDashboard from "./pages/DriverDashboard.jsx";
import Profile from "./pages/Profile.jsx";
import RideBooking from "./pages/RideBooking.jsx";
import RideHistory from "./pages/RideHistory.jsx";
import DriverProfile from "./pages/DriverProfile.jsx";
import Payment from "./pages/Payment.jsx";
import Help from "./pages/Help.jsx";
import NotFound from "./pages/NotFound.jsx";
import CommonRegister from "./pages/CommonRegister.jsx";

// Optional Admin
import AdminPanel from "./components/AdminPanel.jsx";

// Additional: You have these components available to use in your app as needed
// import ActivityLog from "./components/ActivityLog.jsx";
// import HelpCenter from "./components/HelpCenter.jsx";
// import LanguageSelector from "./components/LanguageSelector.jsx";
// import LocationForm from "./components/LocationForm.jsx";
// import MapView from "./components/MapView.jsx";
// import OTPVerification from "./components/OTPVerification.jsx";
// import PaymentOptions from "./components/PaymentOptions.jsx";
// import RatingReview from "./components/RatingReview.jsx";
// import RideTypeSelector from "./components/RideTypeSelector.jsx";
// import SocialLogin from "./components/SocialLogin.jsx";
// import Wallet from "./components/Wallet.jsx";

function App() {
  return (
    <Router>
      <AuthProvider>
        <LanguageProvider>
          <RideProvider>
            <NotificationProvider>
              {/* Global UI */}
              <Navbar />
              <Notification />
              {/* Loader can be triggered via context or as needed */}
              {/* <Loader /> */}

              {/* Application Routes */}
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/rider" element={<RiderDashboard />} />
                <Route path="/driver" element={<DriverDashboard />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/ride-booking" element={<RideBooking />} />
                <Route path="/ride-history" element={<RideHistory />} />
                <Route path="/driver-profile" element={<DriverProfile />} />
                <Route path="/payment" element={<Payment />} />
                <Route path="/help" element={<Help />} />
                <Route path="/admin" element={<AdminPanel />} />
                <Route path="/dashboard" element={<CommonRegister />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
              <Footer />
            </NotificationProvider>
          </RideProvider>
        </LanguageProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;