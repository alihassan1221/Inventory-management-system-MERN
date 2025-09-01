import { useState, useEffect } from "react";
import { getProducts } from "../services/productServices";
import { getVariants } from "../services/variantServices";
import FullPageLoader from "../components/FullPageLoader";

export default function Reports() {
  const [products, setProducts] = useState([]);
  const [variants, setVariants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("sales");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [productsRes, variantsRes] = await Promise.all([
        getProducts(),
        getVariants()
      ]);
      setProducts(productsRes.data);
      setVariants(variantsRes.data);
    } catch (err) {
      console.error("Failed to load report data:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <FullPageLoader />;

  // Calculate some report data
  const lowStockCount = variants.filter(v => v.stock < 5).length;
  const outOfStockCount = variants.filter(v => v.stock === 0).length;

  return (
    <div className="w-full px-6">
      <h1 className="text-2xl font-bold mb-6">Reports & Analytics</h1>

      {/* Report Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-blue-600 text-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold">Total Products</h2>
          <p className="text-3xl">{products.length}</p>
        </div>
        <div className="bg-green-600 text-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold">Total Variants</h2>
          <p className="text-3xl">{variants.length}</p>
        </div>
        <div className="bg-yellow-600 text-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold">Low Stock</h2>
          <p className="text-3xl">{lowStockCount}</p>
        </div>
        <div className="bg-red-600 text-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold">Out of Stock</h2>
          <p className="text-3xl">{outOfStockCount}</p>
        </div>
      </div>

      {/* Report Tabs */}
      <div className="bg-white dark:bg-gray-700 shadow rounded-lg mb-6">
        <div className="border-b dark:border-gray-600">
          <nav className="flex -mb-px">
            <button
              onClick={() => setActiveTab("sales")}
              className={`py-4 px-6 font-medium ${
                activeTab === "sales"
                  ? "border-b-2 border-blue-500 text-blue-600 dark:text-blue-400"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              }`}
            >
              Sales Report
            </button>
            <button
              onClick={() => setActiveTab("inventory")}
              className={`py-4 px-6 font-medium ${
                activeTab === "inventory"
                  ? "border-b-2 border-blue-500 text-blue-600 dark:text-blue-400"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              }`}
            >
              Inventory Report
            </button>
            <button
              onClick={() => setActiveTab("performance")}
              className={`py-4 px-6 font-medium ${
                activeTab === "performance"
                  ? "border-b-2 border-blue-500 text-blue-600 dark:text-blue-400"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              }`}
            >
              Product Performance
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "sales" && (
            <div>
              <h2 className="text-xl font-bold mb-4">Sales Report</h2>
              <p className="text-gray-600 dark:text-gray-300">
                Sales data will be displayed here. This would typically include:
              </p>
              <ul className="list-disc list-inside mt-2 text-gray-600 dark:text-gray-300">
                <li>Revenue by period</li>
                <li>Best-selling products</li>
                <li>Sales trends</li>
                <li>Customer purchase patterns</li>
              </ul>
            </div>
          )}

          {activeTab === "inventory" && (
            <div>
              <h2 className="text-xl font-bold mb-4">Inventory Report</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="bg-gray-100 dark:bg-gray-600">
                      <th className="p-3 text-left">Product</th>
                      <th className="p-3 text-left">Variant</th>
                      <th className="p-3 text-left">Stock</th>
                      <th className="p-3 text-left">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {variants.slice(0, 10).map((v) => (
                      <tr key={v._id} className="border-t dark:border-gray-600">
                        <td className="p-3">{v.productId?.name || "Unknown"}</td>
                        <td className="p-3">{v.size} | {v.color}</td>
                        <td className="p-3">{v.stock}</td>
                        <td className="p-3">
                          <span className={`px-2 py-1 rounded text-xs ${
                            v.stock === 0 
                              ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200" 
                              : v.stock < 5 
                                ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                                : "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                          }`}>
                            {v.stock === 0 ? "Out of Stock" : v.stock < 5 ? "Low Stock" : "In Stock"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "performance" && (
            <div>
              <h2 className="text-xl font-bold mb-4">Product Performance</h2>
              <p className="text-gray-600 dark:text-gray-300">
                Product performance data will be displayed here. This would typically include:
              </p>
              <ul className="list-disc list-inside mt-2 text-gray-600 dark:text-gray-300">
                <li>Revenue per product</li>
                <li>Sales volume</li>
                <li>Profit margins</li>
                <li>Seasonal trends</li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Export Options */}
      <div className="bg-white dark:bg-gray-700 shadow rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4">Export Reports</h2>
        <div className="flex gap-4">
          <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded">
            Export to Excel
          </button>
          <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">
            Export to PDF
          </button>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
            Generate Summary
          </button>
        </div>
      </div>
    </div>
  );
}