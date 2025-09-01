import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { removeFromCart, updateQuantity, clearCart } from "../redux/slices/cartSlice";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  Truck,
  CreditCard,
  Shield,
  ArrowLeft,
} from "lucide-react";
import { createOrders } from "../redux/slices/orderSlice";
import { toast } from "react-toastify";

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items } = useSelector((state) => state.cart);
  const { loading } = useSelector((state) => state.orders);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const shipping = subtotal > 50 ? 0 : 10;
  const total = subtotal + shipping;

const handleCreateOrder = async () => {
  if (items.length === 0) return toast.info("Your cart is empty!");

  const orderData = {
    items: items.map((item) => ({
      variant: item.variantId,
      qty: item.quantity,
      price: item.price,
    })),
    totalAmount: total,
  };

  try {
    await dispatch(createOrders(orderData)).unwrap();
    dispatch(clearCart());
    toast.success("Order placed successfully!");
    navigate("/orders");
  } catch (error) {
   
    const message = error?.response?.data?.message ||
      error?.message  || "Failed to place order. Please try again.";
    toast.error(message);
  }
};

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-gray-500 dark:text-gray-400">
        <ShoppingBag size={64} className="mb-4" />
        <h2 className="text-2xl font-semibold mb-2">Your cart is empty</h2>
        <p className="text-center mb-4">
          Add items to your cart to see them here.
        </p>
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <ArrowLeft size={16} /> Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen max-w-6xl mx-auto p-6">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mb-6 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
        Shopping Cart
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="md:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.variantId}
              className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-4 border rounded-xl bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-28 h-28 object-cover rounded-lg"
              />
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {item.size}
                    {item.color && ` • ${item.color}`}
                  </p>
                  <p className="text-green-600 font-bold mt-1">
                    ${item.price.toFixed(2)}
                  </p>
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center border rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
                    <button
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            variantId: item.variantId,
                            quantity: Math.max(1, item.quantity - 1),
                          })
                        )
                      }
                      className="px-3 py-1 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
                      disabled={item.quantity <= 1}
                    >
                      <Minus size={16} />
                    </button>
                    <span className="px-4 font-medium text-gray-900 dark:text-white">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            variantId: item.variantId,
                            quantity: item.quantity + 1,
                          })
                        )
                      }
                      className="px-3 py-1 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <button
                    onClick={() => dispatch(removeFromCart(item.variantId))}
                    className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-700 transition-colors text-red-600 dark:text-red-400"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
              Order Summary
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between text-gray-700 dark:text-gray-300">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-700 dark:text-gray-300">
                <span>Shipping</span>
                <span className="flex items-center gap-1">
                  <Truck size={16} />{" "}
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="border-t border-gray-200 dark:border-gray-700 pt-2 flex justify-between font-bold text-gray-900 dark:text-white">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <button
              onClick={handleCreateOrder}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-3 rounded-xl font-semibold disabled:opacity-50"
            >
              <CreditCard size={20} /> {loading ? "Processing..." : "Checkout"}
            </button>
            <button
              onClick={() => dispatch(clearCart())}
              className="w-full flex items-center justify-center gap-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white py-2 rounded-xl font-semibold"
            >
              <Shield size={20} /> Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
