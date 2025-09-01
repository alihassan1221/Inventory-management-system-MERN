import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import FullPageLoader from "../../components/FullPageLoader";
import { Edit2, Trash2, Package } from "lucide-react";
import { 
  fetchProducts, 
  removeProduct 
} from "../../redux/slices/productSlice";

export default function ProductList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  
  const { list: products, loading, error } = useSelector((state) => state.products);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  useEffect(() => {
    if (location.state?.message) {
      setSuccessMessage(location.state.message);
      window.history.replaceState({}, document.title);
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  }, [location.state]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await dispatch(removeProduct(id)).unwrap();
      // Products list will be updated automatically via Redux
    } catch (err) {
      console.error("Failed to delete product:", err);
      alert("Failed to delete the product. Try again.");
    }
  };

  if (loading) return <FullPageLoader />;

  return (
    <div className="p-6">
      {successMessage && (
        <div className="mb-4 p-4 bg-green-100 text-green-800 rounded-lg">
          {successMessage}
        </div>
      )}

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
          Products
        </h1>
        <Link
          to="/products/add"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
        >
          + Add Product
        </Link>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>
      )}

      {products.length === 0 && !error ? (
        <div className="p-4 bg-yellow-100 text-yellow-700 rounded">
          No products found. Please add some products.
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-200 dark:bg-gray-700">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-200">
                  NAME
                </th>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-200">
                  BRAND
                </th>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-200">
                  CATEGORY
                </th>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-200">
                  ACTION BUTTONS
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {products.map((p) => (
                <tr
                  key={p._id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                >
                  <td className="px-4 py-3 text-gray-800 dark:text-gray-100">
                    {p.name}
                  </td>
                  <td className="px-4 py-3 text-gray-800 dark:text-gray-100">
                    {p.brand}
                  </td>
                  <td className="px-4 py-3 text-gray-800 dark:text-gray-100">
                    {p.category}
                  </td>
                  <td className="px-4 py-3 flex gap-2 items-center">
                    {/* Manage Variants */}
                    <button
                      onClick={() =>
                        navigate(`/products/${p._id}/variants`, {
                          state: { productName: p.name, productId: p._id },
                        })
                      }
                      className="flex items-center px-2 py-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition text-sm"
                    >
                      <Package className="w-4 h-4 mr-1" /> Variants
                    </button>

                    {/* Edit Product */}
                    <button
                      onClick={() => navigate(`/products/edit/${p._id}`)}
                      className="p-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-full transition"
                      title="Edit Product"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>

                    {/* Delete Product */}
                    <button
                      onClick={() => handleDelete(p._id)}
                      className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-full transition"
                      title="Delete Product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}