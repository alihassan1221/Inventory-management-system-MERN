import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import FormInput from "../../components/FormInput";
import { productValidations } from "../../validations/productValidations";
import { 
  fetchProductById, 
  addProduct, 
  editProduct 
} from "../../redux/slices/productSlice";

export default function ProductForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id: productId } = useParams();
  const [serverError, setServerError] = useState("");
  
  const { current: product, loading, error } = useSelector((state) => state.products);
  
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(productValidations),
  });

  // Fetch product details if editing
  useEffect(() => {
    if (productId) {
      dispatch(fetchProductById(productId));
    }
  }, [productId, dispatch]);

  // Populate form when product data is available
  useEffect(() => {
    if (product && productId) {
      reset(product);
    }
  }, [product, productId, reset]);

  // Handle errors from Redux
  useEffect(() => {
    if (error) {
      setServerError(error);
    }
  }, [error]);

  const onSubmit = async (data) => {
    setServerError("");
    try {
      if (productId) {
        await dispatch(editProduct({ id: productId, data })).unwrap();
        navigate("/products", { state: { message: "Product updated successfully!" } });
      } else {
        await dispatch(addProduct(data)).unwrap();
        navigate("/products", { state: { message: "Product added successfully!" } });
      }
    } catch (err) {
      setServerError(err.message || "Failed to save product");
    }
  };

  if (loading && productId) return <div className="p-6">Loading...</div>;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-3xl p-6 rounded-lg bg-white dark:bg-gray-800"
    >
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">
        {productId ? "Edit Product" : "Add Product"}
      </h1>

      {serverError && <p className="text-red-500 mb-3">{serverError}</p>}

      <FormInput
        label="Name"
        placeholder="Enter product name"
        error={errors.name?.message}
        disabled={isSubmitting}
        {...register("name")}
      />

      <FormInput
        label="Brand"
        placeholder="Enter brand"
        error={errors.brand?.message}
        disabled={isSubmitting}
        {...register("brand")}
      />

      <FormInput
        label="Category"
        placeholder="Enter category"
        error={errors.category?.message}
        disabled={isSubmitting}
        {...register("category")}
      />

      <FormInput
        label="Description"
        placeholder="Enter description"
        error={errors.description?.message}
        disabled={isSubmitting}
        textarea
        {...register("description")}
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-full mt-4 px-4 py-3 font-semibold rounded-lg text-white transition ${
          isSubmitting ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {isSubmitting ? "Saving..." : productId ? "Update Product" : "Save Product"}
      </button>
    </form>
  );
}