import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ShoppingCart, Heart, Shield, Truck, RotateCcw, Check } from 'lucide-react';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

interface ProductDetailProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductDetail({ product, onClose }: ProductDetailProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const formatPrice = (price: number) => price.toLocaleString('fa-IR');
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          dir="rtl"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 left-4 p-2 bg-white/80 backdrop-blur rounded-full shadow-md hover:bg-gray-100 transition-colors z-10"
          >
            <X size={20} />
          </button>

          <div className="grid md:grid-cols-2">
            {/* Image */}
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-64 md:h-full object-cover md:rounded-r-3xl"
              />
              {product.badge && (
                <span className="absolute top-4 right-4 bg-red-500 text-white text-xs px-3 py-1 rounded-lg font-medium">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <h2 className="text-xl font-bold text-gray-800">{product.name}</h2>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-500">({product.reviews} نظر)</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3">
                <span className="text-2xl font-extrabold text-emerald-600">
                  {formatPrice(product.price)}
                  <span className="text-sm font-normal text-gray-400 mr-1">تومان</span>
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-sm text-gray-400 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                    <span className="bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-md font-medium">
                      {discount}٪
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>

              {/* Features */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-gray-800">ویژگی‌ها:</h4>
                <div className="grid grid-cols-1 gap-1.5">
                  {product.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <Check size={14} className="text-emerald-500" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">تعداد:</span>
                <div className="flex items-center gap-1 bg-gray-50 rounded-lg border border-gray-200">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-gray-100 rounded-r-lg"
                  >
                    -
                  </button>
                  <span className="px-4 font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-gray-100 rounded-l-lg"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAdd}
                  className={`flex-1 py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all ${
                    added
                      ? 'bg-emerald-500 text-white'
                      : 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:shadow-lg'
                  }`}
                >
                  <ShoppingCart size={18} />
                  {added ? '✓ اضافه شد!' : 'افزودن به سبد خرید'}
                </motion.button>
                <button className="p-3 border border-gray-200 rounded-xl hover:bg-red-50 hover:border-red-200 hover:text-red-500 transition-all">
                  <Heart size={20} />
                </button>
              </div>

              {/* Guarantees */}
              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gray-100">
                <div className="text-center">
                  <Truck size={18} className="mx-auto text-emerald-500 mb-1" />
                  <span className="text-[10px] text-gray-500">ارسال سریع</span>
                </div>
                <div className="text-center">
                  <Shield size={18} className="mx-auto text-emerald-500 mb-1" />
                  <span className="text-[10px] text-gray-500">گارانتی اصالت</span>
                </div>
                <div className="text-center">
                  <RotateCcw size={18} className="mx-auto text-emerald-500 mb-1" />
                  <span className="text-[10px] text-gray-500">۷ روز بازگشت</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
