export default function StaffDashboard({ products, variants, lowStock }) {
  return (
    <div className="w-full px-6">
      <h1 className="text-2xl font-bold mb-6">Staff Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-indigo-600 text-white p-6 rounded-lg shadow w-full">
          <h2 className="text-lg font-semibold">Products</h2>
          <p className="text-3xl">{products.length}</p>
        </div>
        <div className="bg-green-600 text-white p-6 rounded-lg shadow w-full">
          <h2 className="text-lg font-semibold">Variants</h2>
          <p className="text-3xl">{variants.length}</p>
        </div>
        <div className="bg-red-600 text-white p-6 rounded-lg shadow w-full">
          <h2 className="text-lg font-semibold">Low Stock</h2>
          <p className="text-3xl">{lowStock.length}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-700 shadow rounded-lg p-6 mb-8">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
            View Products
          </button>
          <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded">
            Manage Inventory
          </button>
          <button className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded">
            Process Orders
          </button>
        </div>
      </div>

      {/* Low Stock Table */}
      <div className="bg-white dark:bg-gray-700 shadow rounded-lg p-4 w-full overflow-x-auto">
        <h2 className="text-xl font-bold mb-3">Low Stock Alerts</h2>
        {lowStock.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-300">No low stock items 🎉</p>
        ) : (
          <table className="min-w-full border text-sm">
            <thead className="bg-gray-100 dark:bg-gray-600">
              <tr>
                <th className="border p-2 text-left">Product</th>
                <th className="border p-2 text-left">Variant</th>
                <th className="border p-2 text-left">Stock</th>
                <th className="border p-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {lowStock.map((v) => (
                <tr key={v._id} className="bg-red-100 dark:bg-red-900">
                  <td className="border p-2">{v.productId?.name || "Unknown"}</td>
                  <td className="border p-2">{v.size} | {v.color} ({v.sku})</td>
                  <td className="border p-2">{v.stock ?? 0}</td>
                  <td className="border p-2">
                    <button className="text-blue-500 hover:text-blue-700">
                      Restock
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}   