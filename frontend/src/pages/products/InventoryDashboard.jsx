import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../redux/slices/productSlice";
import { fetchAllVariants } from "../../redux/slices/variantSlice";
import FullPageLoader from "../../components/FullPageLoader";
import {
  Package,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Download,
  Filter,
  Search,
  Minus,
  BarChart3,
} from "lucide-react";

// Utility functions
const getProductName = (item) => item.productId.name || "Unknown Product";
const getVariantInfo = (item) =>
  `${item.size || ""}${item.size && item.color ? " | " : ""}${item.color || ""}`.trim();
const getSKU = (item) => item.sku || "N/A";
const getPrice = (item) => item.price || 0;
const getStockStatus = (quantity, threshold) => {
  if (quantity === 0)
    return {
      text: "Out of Stock",
      color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
    };
  if (quantity <= threshold)
    return {
      text: "Low Stock",
      color:
        "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
    };
  return {
    text: "In Stock",
    color:
      "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  };
};

export default function InventoryDashboard() {
  const dispatch = useDispatch();
  const { list: products } = useSelector((state) => state.products);
  const {
    list: variants,
    loading,
    error,
  } = useSelector((state) => state.variants);

  const [searchTerm, setSearchTerm] = useState("");
  const [stockFilter, setStockFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("overview");
  const [threshold, setThreshold] = useState(5);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchAllVariants());
  }, [dispatch]);

  if (loading) return <FullPageLoader />;

  // Combine variant + product info
  const combinedItems = variants.map((v) => {
    const product = products.find((p) => p._id === v.productId) || {};
    return {
      ...v,
      productName: product.name,
      productCategory: product.category,
    };
  });

  // Filtered variants for search + stock filter
  const filteredItems = combinedItems.filter((item) => {
    const productName = getProductName(item).toLowerCase();
    const sku = getSKU(item).toLowerCase();
    const matchesSearch =
      productName.includes(searchTerm.toLowerCase()) ||
      sku.includes(searchTerm.toLowerCase());
    let matchesFilter = true;
    if (stockFilter === "lowStock")
      matchesFilter = item.stock <= threshold && item.stock > 0;
    else if (stockFilter === "outOfStock") matchesFilter = item.stock === 0;
    else if (stockFilter === "inStock") matchesFilter = item.stock > threshold;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Inventory Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Inventory management and stock monitoring
          </p>
        </div>
        <div className="flex gap-3">
          {/* <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl">
            <Download size={18} /> Export Report
          </button> */}
        </div>
      </div>

      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded-xl mb-6 dark:bg-red-900/20 dark:text-red-300">
          {error}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Items"
          value={variants.length}
          icon={<Package size={20} />}
          colorClass="bg-blue-100 dark:bg-blue-900/30 text-blue-600"
        />
        <StatCard
          title="Low Stock Alerts"
          value={
            combinedItems.filter((i) => i.stock <= threshold && i.stock > 0)
              .length
          }
          icon={<AlertTriangle size={20} />}
          colorClass="bg-amber-100 dark:bg-amber-900/30 text-amber-600"
        />
        <StatCard
          title="Out of Stock"
          value={combinedItems.filter((i) => i.stock === 0).length}
          icon={<Minus size={20} />}
          colorClass="bg-red-100 dark:bg-red-900/30 text-red-600"
        />
        <StatCard
          title="Total Value"
          value={`$${combinedItems.reduce((total, i) => total + i.stock * getPrice(i), 0).toLocaleString()}`}
          icon={<TrendingUp size={20} />}
          colorClass="bg-green-100 dark:bg-green-900/30 text-green-600"
        />
      </div>

      {/* Tabs + Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm mb-6 border border-gray-100 dark:border-gray-700">
        <div className="border-b dark:border-gray-700">
          <nav className="flex gap-4 border-b dark:border-gray-700">
            {["overview", "alerts"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative py-3 px-6 text-sm font-medium rounded-t-lg transition-colors duration-200
        ${
          activeTab === tab
            ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-500"
            : "text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
        }`}
              >
                {tab === "overview" ? "Inventory Overview" : "Low Stock Alerts"}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search by product or SKU"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border rounded-xl bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-700 px-4 rounded-xl border border-gray-200 dark:border-gray-600">
              <Filter size={18} className="text-gray-400" />
              <select
                value={stockFilter}
                onChange={(e) => setStockFilter(e.target.value)}
                className="bg-transparent border-none py-3 focus:ring-0"
              >
                <option value="all">All Stock Status</option>
                <option value="inStock">In Stock</option>
                <option value="lowStock">Low Stock</option>
                <option value="outOfStock">Out of Stock</option>
              </select>
            </div>
            {activeTab === "alerts" && (
              <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-700 px-4 rounded-xl border border-gray-200 dark:border-gray-600">
                <AlertTriangle size={18} className="text-amber-400" />
                <select
                  value={threshold}
                  onChange={(e) => setThreshold(Number(e.target.value))}
                  className="bg-transparent border-none py-3 focus:ring-0"
                >
                  <option value="3">Threshold: 3</option>
                  <option value="5">Threshold: 5</option>
                  <option value="10">Threshold: 10</option>
                </select>
              </div>
            )}
          </div>

          {/* Active Tab Content */}
          {activeTab === "overview" && (
            <InventoryOverview items={filteredItems} />
          )}
          {activeTab === "alerts" && (
            <LowStockAlerts
              alerts={filteredItems.filter(
                (i) => i.stock <= threshold && i.stock > 0
              )}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// ---------- Sub-components ----------
const StatCard = ({ title, value, icon, colorClass }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between">
    <div>
      <p className="text-sm text-gray-600 dark:text-gray-400">{title}</p>
      <p className="text-2xl font-bold text-gray-900 dark:text-white">
        {value}
      </p>
    </div>
    <div className={`p-3 rounded-lg ${colorClass}`}>{icon}</div>
  </div>
);

const InventoryOverview = ({ items }) => (
  <div className="overflow-x-auto">
    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
      <thead className="bg-gray-50 dark:bg-gray-700">
        <tr>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
            Product
          </th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
            Variant
          </th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
            SKU
          </th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
            Stock
          </th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
            Status
          </th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
            Value
          </th>
        </tr>
      </thead>
      <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
        {items.map((item) => {
          const stockStatus = getStockStatus(item.stock, 5);
          return (
            <tr
              key={item._id}
              className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                {getProductName(item)}
              </td>
              <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                {getVariantInfo(item)}
              </td>
              <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400 font-mono">
                {getSKU(item)}
              </td>
              <td className="px-6 py-4 text-sm font-medium">
                {item.stock} units
              </td>
              <td className="px-6 py-4">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${stockStatus.color}`}
                >
                  {stockStatus.text}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                ${(getPrice(item) * item.stock).toFixed(2)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);

const LowStockAlerts = ({ alerts }) => (
  <div>
    {alerts.length === 0 ? (
      <p className="text-center py-12 text-gray-500 dark:text-gray-400">
        No low stock alerts 🎉
      </p>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {alerts.map((alert) => (
          <div
            key={alert._id}
            className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-xl p-4"
          >
            <h4 className="font-medium text-amber-800 dark:text-amber-300">
              {getProductName(alert)}
            </h4>
            <p className="text-sm text-amber-600 dark:text-amber-400">
              {getVariantInfo(alert)} ({getSKU(alert)})
            </p>
            <p className="text-lg font-bold text-amber-700 dark:text-amber-200 mt-2">
              Only {alert.stock} units left
            </p>
          </div>
        ))}
      </div>
    )}
  </div>
);
