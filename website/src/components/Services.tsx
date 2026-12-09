import { motion } from 'motion/react';

interface ServicesProps {
  onBack: () => void;
  onBookNow: (service: string) => void;
}

const services = [
  {
    id: 'exterior',
    title: 'غسيل خارجي بالبخار',
    description: 'تنظيف شامل للهيكل الخارجي بالبخار الساخن عالي الضغط، يزيل الأوساخ والشحوم بعمق دون خدش الطلاء',
    price: 150,
    duration: '30 دقيقة',
    image: 'https://images.unsplash.com/photo-1761312834150-4beefff097a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjB3YXNoJTIwc2hpbmV8ZW58MXx8fHwxNzc0NDY4NzAyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: 'interior',
    title: 'غسيل داخلي بالبخار',
    description: 'تعقيم وتنظيف المقاعد والسجاد والأسطح الداخلية بالبخار، يقضي على البكتيريا والروائح بشكل طبيعي',
    price: 200,
    duration: '45 دقيقة',
    image: 'https://images.unsplash.com/photo-1656077885491-3922185f3932?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBpbnRlcmlvciUyMGNsZWFuaW5nfGVufDF8fHx8MTc3NDQ2ODcwM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: 'complete',
    title: 'تلميع السيارة بالكامل',
    description: 'خدمة متكاملة تشمل الغسيل الخارجي والداخلي بالبخار مع التلميع والتشميع للحصول على لمعان احترافي',
    price: 350,
    duration: '90 دقيقة',
    image: 'https://images.unsplash.com/photo-1771491237067-5d108e956e73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBwb2xpc2glMjBkZXRhaWxpbmd8ZW58MXx8fHwxNzc0NDY4NzAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  }
];

export function Services({ onBack, onBookNow }: ServicesProps) {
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
            <h1 className="text-2xl font-bold" style={{ fontFamily: 'Tajawal' }}>خدماتنا</h1>
            <p className="text-sm text-[#F5F5F0]/60">اختر الخدمة المناسبة لك</p>
          </div>
        </div>
      </div>

      {/* Services List */}
      <div className="px-6 py-8 space-y-6">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            className="glass-card rounded-3xl overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            {/* Service Image */}
            <div className="relative h-64 overflow-hidden">
              <img 
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E1A] via-[#0A0E1A]/50 to-transparent"></div>
              
              {/* Price Badge */}
              <div className="absolute top-4 left-4 glass-card px-4 py-2 rounded-full">
                <span className="text-2xl font-bold text-[#06B6D4]">{service.price}</span>
                <span className="text-sm text-[#F5F5F0]/70 mr-1">ريال</span>
              </div>

              {/* Duration Badge */}
              <div className="absolute top-4 right-4 glass-card px-4 py-2 rounded-full">
                <span className="text-sm text-[#F5F5F0]/90">{service.duration}</span>
              </div>
            </div>

            {/* Service Details */}
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Tajawal' }}>
                {service.title}
              </h3>
              <p className="text-[#F5F5F0]/70 leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Action Button */}
              <button
                onClick={() => onBookNow(service.title)}
                className="w-full btn-primary text-white py-4 rounded-xl font-bold text-lg"
              >
                احجز الآن
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Why Choose Us Section */}
      <div className="px-6 py-8">
        <motion.div
          className="glass-card rounded-3xl p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold mb-6 text-center" style={{ fontFamily: 'Tajawal' }}>
            لماذا تختار <span className="text-[#06B6D4]">ZAHRA PEINTURE</span>
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 rounded-full bg-[#06B6D4] mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="font-bold mb-1">بخار نقي وآمن</h4>
                <p className="text-[#F5F5F0]/70 text-sm">تنظيف بيئي بدون كيماويات ضارة</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 rounded-full bg-[#06B6D4] mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="font-bold mb-1">خدمة متنقلة</h4>
                <p className="text-[#F5F5F0]/70 text-sm">نأتي إليك في منزلك أو مكتبك</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 rounded-full bg-[#06B6D4] mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="font-bold mb-1">فريق محترف</h4>
                <p className="text-[#F5F5F0]/70 text-sm">خبرة عالية في تنظيف جميع أنواع السيارات</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 rounded-full bg-[#06B6D4] mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="font-bold mb-1">نتائج فورية</h4>
                <p className="text-[#F5F5F0]/70 text-sm">سيارتك نظيفة ولامعة في دقائق</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}