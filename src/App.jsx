import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/common/ProtectedRoute";
import { ROLES } from "./config/constants";
import { getUser } from "./utils/token";

// Auth
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// Farmer
import FarmerDashboard from "./pages/farmer/FarmerDashboard";
import Profile from "./pages/farmer/Profile";
import LandManagement from "./pages/farmer/LandManagement";
import CropLifecycle from "./pages/farmer/CropLifecycle";
import MarketPrices from "./pages/farmer/MarketPrices";
import MyOrders from "./pages/farmer/MyOrders";
import Contractors from "./pages/farmer/Contractors";

// Trader
import TraderDashboard from "./pages/trader/TraderDashboard";
import BuyCrop from "./pages/trader/BuyCrop";
import TradeHistory from "./pages/trader/TradeHistory";

// Store
import StoreDashboard from "./pages/store/StoreDashboard";
import ProductList from "./pages/store/ProductList";
import AddProduct from "./pages/store/AddProduct";
import Orders from "./pages/store/Orders";
import Inventory from "./pages/store/Inventory";

// Cart
import Cart from "./pages/cart/Cart";
import Checkout from "./pages/cart/Checkout";

// Admin
import AdminDashboard from "./pages/admin/AdminDashboard";
import UserManagement from "./pages/admin/UserManagement";
import ProductApproval from "./pages/admin/ProductApproval";
// import ContractorApproval from "./pages/admin/ContractorApproval";
import Schemes from "./pages/admin/Schemes";
import Analytics from "./pages/admin/Analytics";

// Govt
import GovtDashboard from "./pages/govt/GovtDashboard";
import SchemeManagement from "./pages/govt/SchemeManagement";

const NotFound = () => (
  <div className="h-screen flex items-center justify-center text-xl font-semibold">
    404 | Page Not Found
  </div>
);

function App() {
  const user = getUser();

  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route
          path="/"
          element={
            user ? <Navigate to="/dashboard" /> : <Login />
          }
        />
        <Route
          path="/register"
          element={
            user ? <Navigate to="/dashboard" /> : <Register />
          }
        />

        {/* Universal Role Redirect */}
        <Route
          path="/dashboard"
          element={
            !user ? (
              <Navigate to="/" />
            ) : user.role === ROLES.FARMER ? (
              <Navigate to="/farmer" />
            ) : user.role === ROLES.TRADER ? (
              <Navigate to="/trader" />
            ) : user.role === ROLES.STORE_OWNER ? (
              <Navigate to="/store" />
            ) : user.role === ROLES.ADMIN ? (
              <Navigate to="/admin" />
            ) : user.role === ROLES.GOVT ? (
              <Navigate to="/govt" />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* Farmer */}
        <Route path="/farmer" element={<ProtectedRoute roles={[ROLES.FARMER]}><FarmerDashboard /></ProtectedRoute>} />
        <Route path="/farmer/profile" element={<ProtectedRoute roles={[ROLES.FARMER]}><Profile /></ProtectedRoute>} />
        <Route path="/farmer/lands" element={<ProtectedRoute roles={[ROLES.FARMER]}><LandManagement /></ProtectedRoute>} />
        <Route path="/farmer/crops" element={<ProtectedRoute roles={[ROLES.FARMER]}><CropLifecycle /></ProtectedRoute>} />
        <Route path="/farmer/market" element={<ProtectedRoute roles={[ROLES.FARMER]}><MarketPrices /></ProtectedRoute>} />
        <Route path="/farmer/orders" element={<ProtectedRoute roles={[ROLES.FARMER]}><MyOrders /></ProtectedRoute>} />
        <Route path="/farmer/contractors" element={<ProtectedRoute roles={[ROLES.FARMER]}><Contractors /></ProtectedRoute>} />

        {/* Trader */}
        <Route path="/trader" element={<ProtectedRoute roles={[ROLES.TRADER]}><TraderDashboard /></ProtectedRoute>} />
        <Route path="/trader/buy" element={<ProtectedRoute roles={[ROLES.TRADER]}><BuyCrop /></ProtectedRoute>} />
        <Route path="/trader/history" element={<ProtectedRoute roles={[ROLES.TRADER]}><TradeHistory /></ProtectedRoute>} />

        {/* Store */}
        <Route path="/store" element={<ProtectedRoute roles={[ROLES.STORE_OWNER]}><StoreDashboard /></ProtectedRoute>} />
        <Route path="/store/products" element={<ProtectedRoute roles={[ROLES.STORE_OWNER]}><ProductList /></ProtectedRoute>} />
        <Route path="/store/add" element={<ProtectedRoute roles={[ROLES.STORE_OWNER]}><AddProduct /></ProtectedRoute>} />
        <Route path="/store/orders" element={<ProtectedRoute roles={[ROLES.STORE_OWNER]}><Orders /></ProtectedRoute>} />
        <Route path="/store/inventory" element={<ProtectedRoute roles={[ROLES.STORE_OWNER]}><Inventory /></ProtectedRoute>} />

        {/* Cart */}
        <Route path="/cart" element={<ProtectedRoute roles={[ROLES.FARMER]}><Cart /></ProtectedRoute>} />
        <Route path="/checkout" element={<ProtectedRoute roles={[ROLES.FARMER]}><Checkout /></ProtectedRoute>} />

        {/* Admin */}
        <Route path="/admin" element={<ProtectedRoute roles={[ROLES.ADMIN]}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute roles={[ROLES.ADMIN]}><UserManagement /></ProtectedRoute>} />
        <Route path="/admin/products" element={<ProtectedRoute roles={[ROLES.ADMIN]}><ProductApproval /></ProtectedRoute>} />
        <Route path="/admin/contractors" element={<ProtectedRoute roles={[ROLES.ADMIN]}><ContractorApproval /></ProtectedRoute>} />
        <Route path="/admin/schemes" element={<ProtectedRoute roles={[ROLES.ADMIN]}><Schemes /></ProtectedRoute>} />
        <Route path="/admin/analytics" element={<ProtectedRoute roles={[ROLES.ADMIN]}><Analytics /></ProtectedRoute>} />

        {/* Govt */}
        <Route path="/govt" element={<ProtectedRoute roles={[ROLES.GOVT]}><GovtDashboard /></ProtectedRoute>} />
        <Route path="/govt/schemes" element={<ProtectedRoute roles={[ROLES.GOVT]}><SchemeManagement /></ProtectedRoute>} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
