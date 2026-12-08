import { Phone, Mail, MapPin, Instagram, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6" dir="rtl">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-gray-800">
          {/* About */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                خ
              </div>
              <div>
                <h4 className="text-white font-bold">خانه‌مارکت</h4>
                <p className="text-xs text-gray-500">فروشگاه لوازم خانگی</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              خانه‌مارکت، مرجع خرید آنلاین لوازم خانگی با بیش از ۵۰۰ محصول از معتبرترین برندهای ایرانی و خارجی.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <MessageCircle size={16} />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Phone size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">دسترسی سریع</h4>
            <ul className="space-y-2">
              {['صفحه اصلی', 'محصولات', 'تخفیف‌ها', 'درباره ما', 'تماس با ما', 'بلاگ'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white font-bold mb-4">خدمات مشتریان</h4>
            <ul className="space-y-2">
              {['راهنمای خرید', 'شرایط بازگشت', 'حریم خصوصی', 'سوالات متداول', 'پیگیری سفارش', 'گارانتی محصولات'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4">ارتباط با ما</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Phone size={14} className="text-emerald-500" />
                <span>۰۲۱-۱۲۳۴۵۶۷۸</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Mail size={14} className="text-emerald-500" />
                <span>info@khanehmarket.ir</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <MapPin size={14} className="text-emerald-500 mt-0.5" />
                <span>تهران، خیابان ولیعصر، پلاک ۱۲۳</span>
              </li>
            </ul>
            {/* Trust badges */}
            <div className="flex gap-2 mt-4">
              <div className="w-16 h-16 bg-gray-800 rounded-lg flex items-center justify-center text-xs text-gray-500 border border-gray-700">
                <div className="text-center">
                  <div className="text-lg">🛡️</div>
                  <div className="text-[8px] mt-1">نماد اعتماد</div>
                </div>
              </div>
              <div className="w-16 h-16 bg-gray-800 rounded-lg flex items-center justify-center text-xs text-gray-500 border border-gray-700">
                <div className="text-center">
                  <div className="text-lg">✅</div>
                  <div className="text-[8px] mt-1">ساماندهی</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © ۱۴۰۳ خانه‌مارکت. تمامی حقوق محفوظ است.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-500">پرداخت امن:</span>
            <div className="flex gap-2">
              {['Visa', 'Master', 'Shaparak'].map((method) => (
                <div key={method} className="px-3 py-1 bg-gray-800 rounded text-xs text-gray-400 border border-gray-700">
                  {method}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
