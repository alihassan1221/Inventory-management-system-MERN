/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById } from "../redux/slices/productSlice";
import { fetchVariants, clearVariants } from "../redux/slices/variantSlice";
import { addToCart } from "../redux/slices/cartSlice";
import { addToWishlist, removeFromWishlist } from "../redux/slices/wishlistSlice";
import FullPageLoader from "../components/FullPageLoader";
import {
  ArrowLeft, ShoppingCart, Star, Package, Tag, Info,
  Plus, Minus, Heart, Share, Truck, Shield, RotateCcw,
  CreditCard, Check, ShoppingBag
} from "lucide-react";
import { toast } from "react-toastify";
import { createOrders } from "../redux/slices/orderSlice";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const { current: product, loading: productLoading } = useSelector(state => state.products);
  const { list: variants, loading: variantsLoading } = useSelector(state => state.variants);
  const { items: wishlistItems } = useSelector(state => state.wishlist);
  const { items: cartItems } = useSelector(state => state.cart);

  const isInWishlist = wishlistItems.some(item => item.productId === id);
  const isInCart = cartItems.some(item => item.variantId === selectedVariant?._id);

  // Fetch product & variants
  useEffect(() => {
    dispatch(fetchProductById(id));
    dispatch(fetchVariants(id));
    return () => dispatch(clearVariants());
  }, [dispatch, id]);
  console.log("variant", variants)

  // Set default selected variant
  useEffect(() => {
    if (variants.length > 0 && !selectedVariant) {
      setSelectedVariant(variants[0]);
    }
  }, [variants]);

  const handleQuantityChange = (change) => {
    setQuantity(prev => Math.max(1, Math.min(selectedVariant?.stock || 10, prev + change)));
  };

  const handleAddToCart = () => {
    if (!selectedVariant) return toast.error("Please select a variant");

    dispatch(addToCart({
      productId: id,
      variantId: selectedVariant._id,
      name: product.name,
      price: selectedVariant.price,
      image: product.image,
      size: selectedVariant.size,
      color: selectedVariant.color,
      sku: selectedVariant.sku,
      quantity,
      stock: selectedVariant.stock
    }));
    toast.success("Added to cart!");
  };

  const handleBuyNow = () => {
    if (!selectedVariant) return toast.error("Please select a variant");
    setShowConfirmModal(true);
  };

  const placeOrder = async () => {
    try {
      const orderData = {
        items: [
          {
            variant: selectedVariant._id,
            qty: quantity,
            price: selectedVariant.price
          }
        ],
        totalAmount: selectedVariant.price * quantity
      };
      await dispatch(createOrders(orderData)).unwrap();
      toast.success("Order placed successfully!");
      setShowConfirmModal(false);
      navigate("/orders");
    } catch (err) {
      toast.error("Failed to place order");
    }
  };

  const handleWishlistToggle = () => {
    if (isInWishlist) {
      dispatch(removeFromWishlist(id));
      toast.success("Removed from wishlist");
    } else {
      dispatch(addToWishlist({
        productId: id,
        name: product.name,
        price: variants[0]?.price,
        image: product.image,
        brand: product.brand
      }));
      toast.success("Added to wishlist!");
    }
  };

  const productImages = product?.images || [product?.image].filter(Boolean);

  if (productLoading || variantsLoading) return <FullPageLoader />;
  if (!product) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-500">Product not found.</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <div className="border-b border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm bg-white/80 dark:bg-gray-900/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link to="/products" className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
            <ArrowLeft size={16}/> Back to Products
          </Link>
          <button
            onClick={() => navigate("/cart")}
            className="relative bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-lg"
          >
            <ShoppingCart size={18}/> Cart
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                {cartItems.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Images & Variants */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 aspect-square flex items-center justify-center shadow-xl border border-gray-100 dark:border-gray-700">
            {productImages.length > 0 ? (
              <img
                src={productImages[activeImage]}
                alt={product.name}
                className="w-full h-full object-contain rounded-2xl hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="text-center text-gray-400">
                <Package size={64} className="mx-auto mb-3 opacity-60" />
                <p className="text-sm">No image available</p>
              </div>
            )}
          </div>

          {productImages.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {productImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-xl border-2 transition-all duration-200 ${
                    activeImage === index
                      ? "border-blue-500 ring-2 ring-blue-100 dark:ring-blue-900/30 shadow-md"
                      : "border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-gray-600"
                  }`}
                >
                  <img src={img} alt={`${product.name} ${index+1}`} className="w-full h-full object-cover rounded-lg" />
                </button>
              ))}
            </div>
          )}

          {/* Variants */}
          <div className="space-y-4 pt-6 border-t border-gray-100 dark:border-gray-800">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Tag size={20} className="text-blue-600"/> Select Options
            </h3>
            {variants.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 py-4">No variants available.</p>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {variants.map(variant => (
                  <button
                    key={variant._id}
                    onClick={() => setSelectedVariant(variant)}
                    className={`p-4 rounded-2xl border-2 transition-all duration-200 text-left group backdrop-blur-sm ${
                      selectedVariant?._id === variant._id
                        ? "border-green-500 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 ring-2 ring-green-100 dark:ring-green-900/20 shadow-md"
                        : "border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 hover:border-green-400 dark:hover:border-green-500 hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                          {variant.size} {variant.color && `• ${variant.color}`}
                        </h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">SKU: {variant.sku}</p>
                      </div>
                      {selectedVariant?._id === variant._id && (
                        <div className="bg-green-500 rounded-full p-1">
                          <Check size={14} className="text-white"/>
                        </div>
                      )}
                    </div>
                    <div className="flex justify-between items-center mt-3">
                      <span className="text-sm font-bold text-green-600 dark:text-green-400">
                        ${variant.price?.toFixed(2)}
                      </span>
                      <span className={`text-xs px-2 py-1.5 rounded-full font-medium ${
                        variant.stock > 10
                          ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                          : variant.stock > 0
                          ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300"
                          : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                      }`}>
                        {variant.stock > 0 ? `${variant.stock} left` : "Out of stock"}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Product Info & Actions */}
        <div className="space-y-6">
          <div>
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                  {product.name}
                </h1>
                {product.brand && <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">by <span className="font-semibold text-blue-600 dark:text-blue-400">{product.brand}</span></p>}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleWishlistToggle}
                  className={`p-3 rounded-xl transition-all duration-200 backdrop-blur-sm ${
                    isInWishlist
                      ? "bg-red-500/10 text-red-600 dark:text-red-400 ring-1 ring-red-200 dark:ring-red-800 shadow-sm"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400"
                  }`}
                >
                  <Heart size={20} fill={isInWishlist ? "currentColor" : "none"} />
                </button>
                <button className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 backdrop-blur-sm">
                  <Share size={20}/>
                </button>
              </div>
            </div>

            {/* Description */}
            <div className="prose prose-lg dark:prose-invert max-w-none mb-8">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{product.description || "Premium product description here."}</p>
            </div>
          </div>

          {/* Add to Cart & Buy Now */}
          {selectedVariant && (
            <div className="sticky bottom-6 bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-2xl border border-gray-100 dark:border-gray-700 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-gray-900 dark:text-white text-lg">
                  {selectedVariant.size} {selectedVariant.color && `• ${selectedVariant.color}`}
                </h4>
                <span className="text-xl font-bold text-green-600 dark:text-green-400">
                  ${selectedVariant.price?.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-xl p-2 border border-gray-200 dark:border-gray-600">
                  <button onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1} className="p-2 rounded-lg hover:bg-white dark:hover:bg-gray-600 transition-colors disabled:opacity-40"><Minus size={16}/></button>
                  <span className="w-8 text-center font-medium text-gray-900 dark:text-white text-lg">{quantity}</span>
                  <button onClick={() => handleQuantityChange(1)} disabled={quantity >= selectedVariant.stock} className="p-2 rounded-lg hover:bg-white dark:hover:bg-gray-600 transition-colors"><Plus size={16}/></button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button onClick={handleAddToCart} disabled={selectedVariant.stock === 0 || isInCart} className="bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white disabled:bg-gray-200 disabled:text-gray-500 disabled:border-gray-300 py-4 px-6 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg">
                  <ShoppingCart size={20}/> {isInCart ? "In Cart" : "Add to Cart"}
                </button>
                <button onClick={handleBuyNow} disabled={selectedVariant.stock === 0} className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 disabled:from-gray-400 disabled:to-gray-500 text-white py-4 px-6 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg">
                  <ShoppingBag size={20}/> Buy Now
                </button>
              </div>

              {selectedVariant.stock === 0 ? (
                <p className="text-red-600 dark:text-red-400 text-sm flex items-center gap-2 mt-3"><Info size={16}/> Out of stock</p>
              ) : selectedVariant.stock < 5 && (
                <p className="text-amber-600 dark:text-amber-400 text-sm flex items-center gap-2 mt-3"><Info size={16}/> Only {selectedVariant.stock} left in stock!</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Buy Now Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl w-96 max-w-full border border-gray-200 dark:border-gray-700 shadow-2xl">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <ShoppingBag size={20}/> Confirm Your Order
            </h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded-lg"/>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{product.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{selectedVariant.size}{selectedVariant.color && ` • ${selectedVariant.color}`}</p>
                </div>
              </div>
              <div className="flex justify-between text-sm"><span>Quantity:</span><span className="font-medium">{quantity}</span></div>
              <div className="flex justify-between text-sm"><span>Price:</span><span className="font-medium">${selectedVariant.price?.toFixed(2)}</span></div>
              <div className="border-t pt-2">
                <div className="flex justify-between font-semibold text-green-600 dark:text-green-400">
                  <span>Total:</span>
                  <span>${(selectedVariant.price * quantity).toFixed(2)}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowConfirmModal(false)} className="flex-1 px-4 py-2.5 rounded-xl bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">Cancel</button>
              <button onClick={placeOrder} className="flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800 transition-all shadow-md">Confirm Order</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
