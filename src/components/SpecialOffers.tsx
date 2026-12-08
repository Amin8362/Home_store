import { motion } from 'framer-motion';
import { Timer, Flame, TrendingUp } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import { Product } from '../data/products';

interface SpecialOffersProps {
  onViewDetail: (product: Product) => void;
}

export default function SpecialOffers({ onViewDetail }: SpecialOffersProps) {
  const discountedProducts = products.filter((p) => p.originalPrice);

  return (
    <section className="py-8" dir="rtl">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
              <Flame size={20} className="text-red-500" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800">پیشنهاد شگفت‌انگیز</h3>
              <p className="text-xs text-gray-500">تخفیف‌های ویژه امروز</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-red-50 text-red-600 px-3 py-1.5 rounded-lg">
            <Timer size={14} />
            <span className="text-sm font-medium">۱۲:۳۴:۵۶</span>
          </div>
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {discountedProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} onViewDetail={onViewDetail} />
          ))}
        </div>
      </div>
    </section>
  );
}
