/* eslint-disable no-unused-vars */
import { useEffect, useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import FullPageLoader from "../components/FullPageLoader";
import ClientDashboard from "./ClientDashboard";
import StaffDashboard from "./StaffDashboard";
import { getItem } from "../utils/auth";
import { fetchProducts } from "../redux/slices/productSlice";
import { fetchAllVariants } from "../redux/slices/variantSlice";
import { getUserCount } from "../services/userServices";

export default function Dashboard() {
  const role = getItem("role");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [usersCount, setUsersCount] = useState(0);

  const { list: products, loading: productsLoading } = useSelector(
    (state) => state.products
  );
  const { list: variants, loading: variantsLoading } = useSelector(
    (state) => state.variants
  );

  const loading = productsLoading || variantsLoading;

  // Calculate low stock dynamically
  const lowStock = useMemo(
    () => variants.filter((v) => v.stock <= 5),
    [variants]
  );

useEffect(() => {
  if (role === "admin" || role === "staff") {
    if (!products || products.length === 0) {
      dispatch(fetchProducts());
    }
    if (!variants || variants.length === 0) {
      dispatch(fetchAllVariants());
    }

    if (usersCount === 0) {
      getUserCount()
        .then((count) => setUsersCount(count))
        .catch((err) => console.error(err));
    }
  }
}, [dispatch, role, products, variants, usersCount]);


  if (loading) return <FullPageLoader />;

  switch (role) {
    case "client":
      return <ClientDashboard />;
    case "staff":
      return (
        <StaffDashboard
          products={products}
          variants={variants}
          lowStock={lowStock}
        />
      );
    case "admin":
    default:
      return (
        <AdminDashboard
          products={products}
          variants={variants}
          lowStock={lowStock}
          usersCount={usersCount}
          navigate={navigate}
        />
      );
  }
}

import { 
  Package, 
  Box, 
  AlertTriangle, 
  Users, 
  Plus, 
  Settings,
  BarChart3,
  ArrowRight,
  TrendingUp,
  Activity,
  ShoppingCart
} from "lucide-react";

const AdminDashboard = ({ products, variants, lowStock, usersCount, orders = [] }) => {
  const navigate = useNavigate();

  const handleAddProduct = () => {
    navigate("/products/add");
  };

  const handleManageUsers = () => {
    navigate("/users");
  };

  // const handleViewReports = () => {
  //   navigate("/reports");
  // };

  const handleViewVariants = () => {
    navigate("/variants");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Admin Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Manage your store and track performance
            </p>
          </div>
          
          {/* <div className="flex items-center gap-3 mt-4 lg:mt-0">
            <button 
              onClick={() => navigate("/orders")}
              className="relative bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-2.5 rounded-xl font-medium transition-all duration-200 shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <ShoppingCart size={18} />
              Orders
              {orders.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                  {orders.length}
                </span>
              )}
            </button>
          </div> */}
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 text-center">
            <div className="bg-blue-100 dark:bg-blue-900/30 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <Package className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{products.length}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Total Products</div>
            <button 
              onClick={() => navigate("/products")}
              className="mt-3 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium transition-colors"
            >
              View Products
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 text-center">
            <div className="bg-green-100 dark:bg-green-900/30 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <Box className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{variants.length}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Total Variants</div>
            <button 
              onClick={handleViewVariants}
              className="mt-3 text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 text-sm font-medium transition-colors"
            >
              Manage Variants
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 text-center">
            <div className="bg-amber-100 dark:bg-amber-900/30 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <AlertTriangle className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{lowStock.length}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Low Stock Items</div>
            <button 
              onClick={() => navigate("/inventory")}
              className="mt-3 text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300 text-sm font-medium transition-colors"
            >
              View Inventory
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 text-center">
            <div className="bg-purple-100 dark:bg-purple-900/30 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{usersCount}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Total Users</div>
            <button 
              onClick={handleManageUsers}
              className="mt-3 text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 text-sm font-medium transition-colors"
            >
              Manage Users
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Quick Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Settings size={20} className="text-blue-500" />
                Quick Actions
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3">
              <button
                onClick={handleAddProduct}
                className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-700 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-all duration-200 group"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 dark:bg-blue-800 p-2 rounded-lg">
                    <Plus className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-900 dark:text-white">Add New Product</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Create a new product listing</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
              </button>

              <button
                onClick={handleManageUsers}
                className="flex items-center justify-between p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl border border-purple-200 dark:border-purple-700 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-all duration-200 group"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-purple-100 dark:bg-purple-800 p-2 rounded-lg">
                    <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-900 dark:text-white">Manage Users</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">View and manage user accounts</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" />
              </button>

              {/* <button
                onClick={handleViewReports}
                className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-700 hover:bg-green-100 dark:hover:bg-green-900/30 transition-all duration-200 group"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 dark:bg-green-800 p-2 rounded-lg">
                    <BarChart3 className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-900 dark:text-white">View Reports</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Sales and analytics reports</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors" />
              </button> */}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Activity size={20} className="text-green-500" />
                Recent Activity
              </h2>
              <button 
                onClick={() => navigate("/activity")}
                className="text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 text-sm font-medium transition-colors"
              >
                View All
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg">
                  <TrendingUp className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">New orders received</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">5 new orders in the last hour</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-lg">
                  <Package className="w-4 h-4 text-green-600 dark:text-green-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Product stock updated</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Inventory levels adjusted</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                <div className="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-lg">
                  <Users className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">New user registered</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Customer signed up recently</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <AlertTriangle size={20} className="text-amber-500" />
              Low Stock Alerts
            </h2>
            {lowStock.length > 0 && (
              <button 
                onClick={() => navigate("/inventory")}
                className="text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300 text-sm font-medium transition-colors"
              >
                Manage Inventory
              </button>
            )}
          </div>

          {lowStock.length === 0 ? (
            <div className="text-center py-8">
              <div className="bg-green-100 dark:bg-green-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <p className="text-gray-500 dark:text-gray-400 mb-2">All products are well stocked! 🎉</p>
              <p className="text-sm text-gray-400 dark:text-gray-500">No low stock items at the moment</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-700/50">
                    <th className="p-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Product</th>
                    <th className="p-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Variant</th>
                    <th className="p-3 text-left text-sm font-semibold text-gray-900 dark:text-white">SKU</th>
                    <th className="p-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Stock</th>
                    <th className="p-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {lowStock.map((v) => (
                    <tr key={v._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                      <td className="p-3 text-sm text-gray-900 dark:text-white">
                        {v.productId?.name || "Unknown Product"}
                      </td>
                      <td className="p-3 text-sm text-gray-600 dark:text-gray-400">
                        {v.size} | {v.color}
                      </td>
                      <td className="p-3 text-sm text-gray-600 dark:text-gray-400 font-mono">
                        {v.sku}
                      </td>
                      <td className="p-3 text-sm font-semibold text-red-600 dark:text-red-400">
                        {v.stock ?? 0}
                      </td>
                      <td className="p-3">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300">
                          Low Stock
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

