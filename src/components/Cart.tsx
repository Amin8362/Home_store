import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function Cart() {
  const { items, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, totalPrice, totalItems, clearCart } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);

  const formatPrice = (price: number) => price.toLocaleString('fa-IR');

  const shipping = totalPrice > 5000000 ? 0 : 150000;
  const finalTotal = totalPrice + shipping;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          />

          {/* Cart Panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col"
            dir="rtl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-emerald-600" />
                <h2 className="font-bold text-gray-800">سبد خرید</h2>
                <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-0.5 rounded-full font-medium">
                  {totalItems} کالا
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-8">
                <ShoppingBag size={64} className="mb-4 opacity-30" />
                <p className="text-lg font-medium">سبد خرید خالی است</p>
                <p className="text-sm mt-1">محصولات مورد نظر خود را اضافه کنید</p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-6 bg-emerald-50 text-emerald-700 px-6 py-2 rounded-xl text-sm font-medium hover:bg-emerald-100 transition-colors"
                >
                  ادامه خرید
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        key={item.product.id}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20, height: 0 }}
                        className="flex gap-3 bg-gray-50 rounded-xl p-3 border border-gray-100"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium text-gray-800 line-clamp-1">
                            {item.product.name}
                          </h4>
                          <p className="text-sm font-bold text-emerald-600 mt-1">
                            {formatPrice(item.product.price)} تومان
                          </p>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-1 bg-white rounded-lg border border-gray-200">
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                className="p-1.5 hover:bg-gray-50 rounded-r-lg transition-colors"
                              >
                                <Plus size={14} />
                              </button>
                              <span className="px-3 text-sm font-medium">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                className="p-1.5 hover:bg-gray-50 rounded-l-lg transition-colors"
                              >
                                <Minus size={14} />
                              </button>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Footer */}
                {!showCheckout ? (
                  <div className="border-t border-gray-100 p-4 space-y-3">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>مجموع کالاها</span>
                      <span>{formatPrice(totalPrice)} تومان</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>هزینه ارسال</span>
                      <span className={shipping === 0 ? 'text-emerald-600 font-medium' : ''}>
                        {shipping === 0 ? 'رایگان' : `${formatPrice(shipping)} تومان`}
                      </span>
                    </div>
                    <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-gray-800">
                      <span>مبلغ قابل پرداخت</span>
                      <span className="text-emerald-600">{formatPrice(finalTotal)} تومان</span>
                    </div>
                    <button
                      onClick={() => setShowCheckout(true)}
                      className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3 rounded-xl font-medium hover:shadow-lg hover:shadow-emerald-200 transition-all flex items-center justify-center gap-2"
                    >
                      ادامه و پرداخت
                      <ArrowLeft size={18} />
                    </button>
                    <button
                      onClick={clearCart}
                      className="w-full text-sm text-red-500 hover:text-red-600 py-2 transition-colors"
                    >
                      حذف همه محصولات
                    </button>
                  </div>
                ) : (
                  <CheckoutForm onBack={() => setShowCheckout(false)} total={finalTotal} />
                )}
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function CheckoutForm({ onBack, total }: { onBack: () => void; total: number }) {
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState(false);

  const formatPrice = (price: number) => price.toLocaleString('fa-IR');

  if (success) {
    return (
      <div className="p-6 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-4"
        >
          <span className="text-4xl">✓</span>
        </motion.div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">سفارش شما ثبت شد!</h3>
        <p className="text-sm text-gray-500 mb-4">کد پیگیری: {Math.random().toString(36).substr(2, 8).toUpperCase()}</p>
        <p className="text-xs text-gray-400">پیامک تأیید برای شما ارسال خواهد شد</p>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="text-sm text-gray-500 hover:text-gray-700">
          ← بازگشت
        </button>
        <div className="flex items-center gap-2">
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 1 ? 'bg-emerald-500 text-white' : 'bg-gray-200'}`}>۱</div>
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 2 ? 'bg-emerald-500 text-white' : 'bg-gray-200'}`}>۲</div>
        </div>
      </div>

      {step === 1 ? (
        <div className="space-y-3">
          <h4 className="font-medium text-gray-800">اطلاعات ارسال</h4>
          <input placeholder="نام و نام خانوادگی" className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          <input placeholder="شماره موبایل" className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          <input placeholder="آدرس کامل" className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          <input placeholder="کد پستی" className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          <button
            onClick={() => setStep(2)}
            className="w-full bg-emerald-600 text-white py-3 rounded-xl font-medium hover:bg-emerald-700 transition-colors"
          >
            ادامه
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <h4 className="font-medium text-gray-800">پرداخت</h4>
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">مبلغ قابل پرداخت</span>
              <span className="font-bold text-emerald-600">{formatPrice(total)} تومان</span>
            </div>
          </div>
          <input placeholder="شماره کارت" className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" dir="ltr" />
          <div className="grid grid-cols-2 gap-3">
            <input placeholder="MM/YY" className="p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" dir="ltr" />
            <input placeholder="CVV2" className="p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" dir="ltr" />
          </div>
          <button
            onClick={() => setSuccess(true)}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all"
          >
            پرداخت {formatPrice(total)} تومان
          </button>
        </div>
      )}
    </div>
  );
}
