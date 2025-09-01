import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useParams } from "react-router-dom";
import VariantForm from "./variantForm";
import FullPageLoader from "../../components/FullPageLoader";
import {
  Edit2,
  Trash2,
  Tag,
  X,
  Plus,
  Package,
  Filter,
  Search,
} from "lucide-react";
import {
  fetchVariants,
  removeVariant,
  clearVariants,
} from "../../redux/slices/variantSlice";

export default function VariantList() {
  const { productId } = useParams();
  const location = useLocation();
  const dispatch = useDispatch();

  const {
    list: variants,
    loading,
    error,
  } = useSelector((state) => state.variants);

  const [editingVariant, setEditingVariant] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [stockFilter, setStockFilter] = useState("all");
  // eslint-disable-next-line no-unused-vars
  const [productName, setProductName] = useState(
    location.state?.productName || "Product"
  );

  useEffect(() => {
    if (productId) {
      dispatch(fetchVariants(productId));
    }

    return () => {
      dispatch(clearVariants());
    };
  }, [productId, dispatch]);

  // Compute filtered variants dynamically
  const filteredVariants = useMemo(() => {
    let result = [...variants];

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (variant) =>
          variant.sku.toLowerCase().includes(term) ||
          variant.color.toLowerCase().includes(term) ||
          variant.size.toLowerCase().includes(term)
      );
    }

    // Stock filter
    if (stockFilter !== "all") {
      switch (stockFilter) {
        case "inStock":
          result = result.filter((variant) => variant.stock > 0);
          break;
        case "lowStock":
          result = result.filter(
            (variant) => variant.stock > 0 && variant.stock <= 5
          );
          break;
        case "outOfStock":
          result = result.filter((variant) => variant.stock === 0);
          break;
        default:
          break;
      }
    }

    return result;
  }, [variants, searchTerm, stockFilter]);

  const handleEdit = (variant) => {
    setEditingVariant(variant);
    setShowForm(true);
  };

  const handleDelete = async (variantId, variantName) => {
    if (
      !window.confirm(
        `Are you sure you want to delete variant "${variantName}"? This action cannot be undone.`
      )
    )
      return;
    try {
      await dispatch(removeVariant(variantId)).unwrap();
    } catch (err) {
      console.error("Failed to delete variant:", err);
      alert("Failed to delete variant. Please try again.");
    }
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingVariant(null);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingVariant(null);
  };

  const getStockStatus = (stock) => {
    if (stock === 0)
      return {
        text: "Out of Stock",
        color:
          "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 border border-red-200 dark:border-red-700",
      };
    if (stock <= 5)
      return {
        text: "Low Stock",
        color:
          "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 border border-amber-200 dark:border-amber-700",
      };
    return {
      text: "In Stock",
      color:
        "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 border border-green-200 dark:border-green-700",
    };
  };

  if (loading) return <FullPageLoader />;

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            {productName} Variants
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage product variants, inventory, and pricing
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition flex items-center"
        >
          <Plus size={20} /> Add New Variant
        </button>
      </div>

      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6">
          {error}
        </div>
      )}

      {/* Filters and Search */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search variants by SKU, color, or size..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
        </div>
      </div>

      {/* Variants Grid */}
      {filteredVariants.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <Package
            size={64}
            className="mx-auto text-gray-300 dark:text-gray-600 mb-4"
          />
          <h3 className="text-xl font-semibold text-gray-500 dark:text-gray-400 mb-2">
            {variants.length === 0
              ? "No variants yet"
              : "No variants match your search"}
          </h3>
          <p className="text-gray-400 dark:text-gray-500 mb-6">
            {variants.length === 0
              ? "Get started by adding your first variant"
              : "Try adjusting your search or filters"}
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <Plus size={20} /> Add New Variant
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVariants.map((variant, index) => {
            const stockStatus = getStockStatus(variant.stock);
            return (
              <div
                key={variant._id || index}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100 dark:border-gray-700 overflow-hidden group"
              >
                <div className="p-6">
                  {/* Header with SKU and Actions */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <span className="text-sm text-gray-500 dark:text-gray-400 font-mono bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                        {variant.sku}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(variant)}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                        title="Edit Variant"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() =>
                          handleDelete(
                            variant._id,
                            `${variant.size} | ${variant.color}`
                          )
                        }
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                        title="Delete Variant"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Variant Details */}
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white text-lg">
                        {variant.size} | {variant.color}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Tag size={16} className="text-gray-400" />
                        <span className="font-bold text-xl text-gray-900 dark:text-white">
                          ${variant.price}
                        </span>
                      </div>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${stockStatus.color}`}
                      >
                        {stockStatus.text}
                      </span>
                    </div>

                    <div className="pt-3 border-t border-gray-100 dark:border-gray-700">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          Current Stock:
                        </span>
                        <span
                          className={`font-semibold ${
                            variant.stock === 0
                              ? "text-red-600"
                              : variant.stock <= 5
                                ? "text-amber-600"
                                : "text-green-600"
                          }`}
                        >
                          {variant.stock} units
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Variant Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-hidden flex flex-col relative animate-scale-in">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <Package
                    size={20}
                    className="text-blue-600 dark:text-blue-400"
                  />
                </div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {editingVariant ? "Edit Variant" : "Add New Variant"}
                </h2>
              </div>
              <button
                onClick={handleCancel}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Scrollable Form Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <VariantForm
                productId={productId}
                editingVariant={editingVariant}
                onSuccess={handleFormSuccess}
                onCancel={handleCancel}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
