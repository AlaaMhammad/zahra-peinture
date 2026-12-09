import { useState } from 'react';
import { motion } from 'motion/react';

interface BeforeAfterProps {
  onBack: () => void;
}

const comparisons = [
  {
    id: 1,
    before: 'https://images.unsplash.com/photo-1761934658038-d0e6792378b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjYXIlMjBkZXRhaWxpbmd8ZW58MXx8fHwxNzc0NDQwODUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    after: 'https://images.unsplash.com/photo-1763291894075-33c686e1a72c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHNoaW55JTIwY2FyfGVufDF8fHx8MTc3NDQyMDgyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'غسيل خارجي بالبخار',
    description: 'إزالة الأوساخ والغبار مع استعادة اللمعان الأصلي للطلاء'
  },
  {
    id: 2,
    before: 'https://images.unsplash.com/photo-1656077885491-3922185f3932?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBpbnRlcmlvciUyMGNsZWFuaW5nfGVufDF8fHx8MTc3NDQ2ODcwM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    after: 'https://images.unsplash.com/photo-1763291894075-33c686e1a72c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHNoaW55JTIwY2FyfGVufDF8fHx8MTc3NDQyMDgyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'تنظيف داخلي شامل',
    description: 'تعقيم المقاعد والسجاد مع إزالة البقع والروائح'
  },
  {
    id: 3,
    before: 'https://images.unsplash.com/photo-1771491237067-5d108e956e73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBwb2xpc2glMjBkZXRhaWxpbmd8ZW58MXx8fHwxNzc0NDY4NzAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    after: 'https://images.unsplash.com/photo-1761312834150-4beefff097a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjB3YXNoJTIwc2hpbmV8ZW58MXx8fHwxNzc0NDY4NzAyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'تلميع وتشميع',
    description: 'حماية الطلاء وإضافة لمعان فاخر يدوم طويلاً'
  }
];

export function BeforeAfter({ onBack }: BeforeAfterProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [activeComparison, setActiveComparison] = useState(0);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  const currentComparison = comparisons[activeComparison];

  return (
    <div className="min-h-screen pb-32">
      {/* Header */}
      <div className="sticky top-0 z-20 glass-card border-b border-white/10">
        <div className="px-6 py-6 flex items-center gap-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 className="text-2xl font-bold" style={{ fontFamily: 'Tajawal' }}>النتائج</h1>
            <p className="text-sm text-[#F5F5F0]/60">قبل وبعد الخدمة</p>
          </div>
        </div>
      </div>

      {/* Main Comparison */}
      <motion.div
        className="px-6 py-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="glass-card rounded-3xl overflow-hidden mb-6">
          {/* Slider Comparison */}
          <div className="relative h-96 overflow-hidden">
            {/* Before Image */}
            <div className="absolute inset-0">
              <img 
                src={currentComparison.before}
                alt="قبل"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 glass-card px-4 py-2 rounded-full">
                <span className="text-sm font-bold text-[#F5F5F0]">قبل</span>
              </div>
            </div>

            {/* After Image with clip-path */}
            <div 
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img 
                src={currentComparison.after}
                alt="بعد"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 glass-card px-4 py-2 rounded-full bg-[#06B6D4]/20 border border-[#06B6D4]">
                <span className="text-sm font-bold text-[#06B6D4]">بعد</span>
              </div>
            </div>

            {/* Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white/50 cursor-ew-resize"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-[#0A0E1A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                </svg>
              </div>
            </div>

            {/* Invisible Slider Input */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={handleSliderChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
            />
          </div>

          {/* Description */}
          <div className="p-6">
            <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Tajawal' }}>
              {currentComparison.title}
            </h3>
            <p className="text-[#F5F5F0]/70">
              {currentComparison.description}
            </p>
          </div>
        </div>

        {/* Thumbnails */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {comparisons.map((comparison, index) => (
            <button
              key={comparison.id}
              onClick={() => setActiveComparison(index)}
              className={`glass-card rounded-2xl overflow-hidden transition-all ${
                activeComparison === index
                  ? 'ring-2 ring-[#06B6D4] scale-105'
                  : 'opacity-60 hover:opacity-100'
              }`}
            >
              <div className="aspect-video relative">
                <img 
                  src={comparison.after}
                  alt={comparison.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E1A] to-transparent"></div>
                <div className="absolute bottom-2 right-2 left-2">
                  <p className="text-xs font-bold truncate">{comparison.title}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Statistics */}
        <motion.div
          className="glass-card rounded-3xl p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold mb-6 text-center" style={{ fontFamily: 'Tajawal' }}>
            أرقام <span className="text-[#06B6D4]">تتحدث عن نفسها</span>
          </h2>
          
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-4xl font-bold text-[#06B6D4] mb-2">2500+</div>
              <div className="text-sm text-[#F5F5F0]/70">سيارة تم غسلها</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#06B6D4] mb-2">98%</div>
              <div className="text-sm text-[#F5F5F0]/70">رضا العملاء</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#06B6D4] mb-2">30</div>
              <div className="text-sm text-[#F5F5F0]/70">دقيقة فقط</div>
            </div>
          </div>
        </motion.div>

        {/* Testimonials */}
        <div className="mt-8 space-y-4">
          <motion.div
            className="glass-card rounded-2xl p-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#06B6D4]/20 flex items-center justify-center flex-shrink-0">
                <div className="w-6 h-6 rounded-full bg-[#06B6D4]"></div>
              </div>
              <div className="flex-1">
                <p className="text-[#F5F5F0]/90 mb-2 leading-relaxed">
                  "خدمة رائعة جداً، السيارة أصبحت نظيفة من الداخل والخارج بشكل لم أتوقعه. الفريق محترف جداً."
                </p>
                <p className="text-sm text-[#F5F5F0]/60">محمد العتيبي - الرياض</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="glass-card rounded-2xl p-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#06B6D4]/20 flex items-center justify-center flex-shrink-0">
                <div className="w-6 h-6 rounded-full bg-[#06B6D4]"></div>
              </div>
              <div className="flex-1">
                <p className="text-[#F5F5F0]/90 mb-2 leading-relaxed">
                  "أفضل خدمة غسيل جربتها، البخار ينظف بعمق بدون أي كيماويات. سأكرر التجربة بالتأكيد."
                </p>
                <p className="text-sm text-[#F5F5F0]/60">سارة أحمد - جدة</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}