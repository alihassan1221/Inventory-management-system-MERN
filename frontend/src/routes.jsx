import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import AuthLayout from "./layouts/AuthLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import ProtectedRoute from "./utils/ProtectedRoute";
import PublicRoute from "./utils/PublicRoute";
import ProductForm from "./pages/products/ProductForm";
import ProductList from "./pages/products/ProductList";
import InventoryDashboard from "./pages/products/InventoryDashboard";
import VariantList from "./pages/products/variantList";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import Reports from "./pages/Reports";
import ProductDetails from "./pages/ProductDetails";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Unauthorized from "./pages/Unauthorized";
import NotFound from "./pages/NotFound";

const AppRoutes = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Public Routes */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <AuthLayout showNavbar={false}>
              <Login />
            </AuthLayout>
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicRoute>
            <AuthLayout showNavbar={false}>
              <Register />
            </AuthLayout>
          </PublicRoute>
        }
      />

      {/* Protected Routes - Role-based */}

      {/* Dashboard - All roles */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      {/* Admin-only routes */}
      <Route
        path="/users"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <DashboardLayout>
              <Users />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/reports"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <DashboardLayout>
              <Reports />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      {/* Admin and Staff routes */}
      <Route
        path="/products"
        element={
          <ProtectedRoute allowedRoles={["admin", "staff"]}>
            <DashboardLayout>
              <ProductList />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/products/:id"
        element={
          <ProtectedRoute allowedRoles={["client"]}>
            <DashboardLayout>
              <ProductDetails />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/cart"
        element={
          <ProtectedRoute allowedRoles={["client"]}>
            <DashboardLayout>
              <Cart />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/client-products"
        element={
          <ProtectedRoute allowedRoles={["client"]}>
            <DashboardLayout>
              <Products />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/products/:productId/variants"
        element={
          <ProtectedRoute allowedRoles={["admin", "staff"]}>
            <DashboardLayout>
              <VariantList />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/products/edit/:id"
        element={
          <ProtectedRoute allowedRoles={["admin", "staff"]}>
            <DashboardLayout>
              <ProductForm onSave={(data) => console.log("Saving", data)} />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/products/add"
        element={
          <ProtectedRoute allowedRoles={["admin", "staff"]}>
            <DashboardLayout>
              <ProductForm onSave={(data) => console.log("Saving", data)} />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/inventory"
        element={
          <ProtectedRoute allowedRoles={["admin", "staff"]}>
            <DashboardLayout>
              <InventoryDashboard products={[]} />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      {/* Client-only routes */}
      <Route
        path="/orders"
        element={
          <ProtectedRoute allowedRoles={["client"]}>
            <DashboardLayout>
              <Orders />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      {/* Shared routes */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <Profile />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="/notfound" element={<NotFound />} />
    </Routes>
  </Router>
);

export default AppRoutes;
