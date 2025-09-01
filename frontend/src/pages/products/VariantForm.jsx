import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch } from "react-redux";
import { variantSchema } from "../../validations/variantValidation";
import { 
  addVariant, 
  editVariant 
} from "../../redux/slices/variantSlice";

export default function VariantForm({ productId, editingVariant, onSuccess, onCancel }) {
  const dispatch = useDispatch();
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm({
    resolver: yupResolver(variantSchema),
  });

  // Pre-fill form if editing
  useEffect(() => {
    if (editingVariant) {
      setValue("size", editingVariant.size);
      setValue("color", editingVariant.color);
      setValue("sku", editingVariant.sku);
      setValue("price", editingVariant.price);
      setValue("stock", editingVariant.stock);
    } else {
      reset();
    }
  }, [editingVariant, setValue, reset]);

  const onSubmit = async (data) => {
    setLoading(true);
    setServerError("");
    
    try {
      if (editingVariant) {
        await dispatch(editVariant({ id: editingVariant._id, data })).unwrap();
      } else {
        await dispatch(addVariant({ productId, data })).unwrap();
      }
      onSuccess();
    } catch (err) {
      setServerError(err.message || "Failed to save variant");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {serverError && (
        <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm dark:bg-red-900/20 dark:text-red-300">
          {serverError}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Size
        </label>
        <input
          type="text"
          {...register("size")}
          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          placeholder="e.g., Small, Medium, Large"
        />
        {errors.size && <p className="text-red-500 text-sm mt-1">{errors.size.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Color
        </label>
        <input
          type="text"
          {...register("color")}
          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          placeholder="e.g., Red, Blue, Black"
        />
        {errors.color && <p className="text-red-500 text-sm mt-1">{errors.color.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          SKU (Stock Keeping Unit)
        </label>
        <input
          type="text"
          {...register("sku")}
          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          placeholder="e.g., PROD-SM-RED-001"
        />
        {errors.sku && <p className="text-red-500 text-sm mt-1">{errors.sku.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Price ($)
        </label>
        <input
          type="number"
          step="0.01"
          {...register("price")}
          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          placeholder="0.00"
        />
        {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Stock Quantity
        </label>
        <input
          type="number"
          {...register("stock")}
          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          placeholder="0"
        />
        {errors.stock && <p className="text-red-500 text-sm mt-1">{errors.stock.message}</p>}
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          disabled={loading}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={loading}
        >
          {loading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {editingVariant ? "Updating..." : "Creating..."}
            </span>
          ) : (
            editingVariant ? "Update Variant" : "Create Variant"
          )}
        </button>
      </div>
    </form>
  );
}