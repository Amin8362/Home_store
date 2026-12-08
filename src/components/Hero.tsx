import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-medium">
              <Sparkles size={14} />
              <span>جشنواره فروش ویژه تابستانه</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              لوازم خانگی
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-emerald-600 to-teal-500">
                با کیفیت برتر
              </span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed max-w-md">
              بهترین برندهای دنیا با گارانتی اصالت و ضمانت بازگشت ۷ روزه. ارسال سریع به سراسر کشور.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-3 rounded-xl font-medium hover:shadow-lg hover:shadow-emerald-200 transition-all flex items-center gap-2 group">
                مشاهده محصولات
                <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-emerald-200 text-emerald-700 px-8 py-3 rounded-xl font-medium hover:bg-emerald-50 transition-all">
                تخفیف‌های ویژه
              </button>
            </div>
            {/* Stats */}
            <div className="flex gap-8 pt-4">
              <div>
                <div className="text-2xl font-bold text-gray-900">+۵۰۰</div>
                <div className="text-sm text-gray-500">محصول متنوع</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">+۱۲K</div>
                <div className="text-sm text-gray-500">مشتری راضی</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">۲۴/۷</div>
                <div className="text-sm text-gray-500">پشتیبانی</div>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=500&fit=crop"
                alt="لوازم خانگی مدرن"
                className="rounded-3xl shadow-2xl w-full object-cover h-[300px] md:h-[400px]"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-emerald-200 rounded-full opacity-50 blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-teal-200 rounded-full opacity-50 blur-xl"></div>
            
            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-4 right-4 md:right-8 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3"
            >
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-2xl">🏷️</div>
              <div>
                <div className="text-sm font-bold text-gray-800">تا ۴۰٪ تخفیف</div>
                <div className="text-xs text-gray-500">روی محصولات منتخب</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
