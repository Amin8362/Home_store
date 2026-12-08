import { Truck, Shield, RotateCcw, Headphones, CreditCard, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Truck,
    title: 'ارسال رایگان',
    description: 'برای خریدهای بالای ۵ میلیون تومان',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Shield,
    title: 'ضمانت اصالت',
    description: 'تمامی محصولات اورجینال هستند',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: RotateCcw,
    title: 'بازگشت ۷ روزه',
    description: 'امکان بازگشت تا ۷ روز',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: Headphones,
    title: 'پشتیبانی ۲۴/۷',
    description: 'پاسخگویی در هر ساعت',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: CreditCard,
    title: 'پرداخت امن',
    description: 'درگاه پرداخت معتبر',
    color: 'bg-rose-50 text-rose-600',
  },
  {
    icon: Award,
    title: 'بهترین قیمت',
    description: 'تضمین بهترین قیمت بازار',
    color: 'bg-teal-50 text-teal-600',
  },
];

export default function Features() {
  return (
    <section className="py-12 bg-gray-50" dir="rtl">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-4 text-center hover:shadow-md transition-shadow border border-gray-100"
            >
              <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                <feature.icon size={22} />
              </div>
              <h4 className="text-sm font-bold text-gray-800 mb-1">{feature.title}</h4>
              <p className="text-xs text-gray-500">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
