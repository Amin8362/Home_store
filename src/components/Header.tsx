import { useState } from 'react';
import { ShoppingCart, Search, Menu, X, Heart, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  onSearch: (query: string) => void;
  onCategoryChange: (category: string) => void;
}

export default function Header({ onSearch, onCategoryChange }: HeaderProps) {
  const { totalItems, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
    setSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center" dir="rtl">
          <span>🚚 ارسال رایگان برای خریدهای بالای ۵ میلیون تومان</span>
          <span className="hidden sm:block">📞 پشتیبانی: ۰۲۱-۱۲۳۴۵۶۷۸</span>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between" dir="rtl">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
              خ
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-800">خانه‌مارکت</h1>
              <p className="text-[10px] text-gray-500">فروشگاه لوازم خانگی</p>
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="جستجو در محصولات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full py-2.5 px-4 pr-11 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-500">
                <Search size={18} />
              </button>
            </div>
          </form>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Search size={20} className="text-gray-600" />
            </button>
            <button className="hidden sm:flex p-2 rounded-lg hover:bg-gray-100 transition-colors relative">
              <Heart size={20} className="text-gray-600" />
            </button>
            <button className="hidden sm:flex p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <User size={20} className="text-gray-600" />
            </button>
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ShoppingCart size={20} className="text-gray-600" />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -left-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold"
                >
                  {totalItems}
                </motion.span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <AnimatePresence>
          {searchOpen && (
            <motion.form
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              onSubmit={handleSearch}
              className="md:hidden overflow-hidden mt-3"
              dir="rtl"
            >
              <div className="relative">
                <input
                  type="text"
                  placeholder="جستجو در محصولات..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full py-2.5 px-4 pr-11 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  autoFocus
                />
                <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <nav className="hidden md:block border-t border-gray-100 bg-gray-50/50" dir="rtl">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-1 py-2">
            {['همه محصولات', 'آشپزخانه', 'شستشو', 'سرمایشی', 'گرمایشی', 'جاروبرقی', 'لوازم کوچک'].map((cat, i) => (
              <button
                key={cat}
                onClick={() => onCategoryChange(['all', 'kitchen', 'laundry', 'cooling', 'heating', 'vacuum', 'small'][i])}
                className="px-4 py-1.5 text-sm text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-gray-100 bg-white overflow-hidden"
            dir="rtl"
          >
            <div className="p-4 space-y-2">
              {['همه محصولات', 'آشپزخانه', 'شستشو', 'سرمایشی', 'گرمایشی', 'جاروبرقی', 'لوازم کوچک'].map((cat, i) => (
                <button
                  key={cat}
                  onClick={() => {
                    onCategoryChange(['all', 'kitchen', 'laundry', 'cooling', 'heating', 'vacuum', 'small'][i]);
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-right px-4 py-2 text-sm text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
