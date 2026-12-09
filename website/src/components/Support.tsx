import { useState } from 'react';
import { motion } from 'motion/react';

interface SupportProps {
  onBack: () => void;
}

export function Support({ onBack }: SupportProps) {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: 'ما هي مدة الخدمة؟',
      answer: 'عادة ما يستغرق غسيل السيارة الخارجي 30-45 دقيقة، والغسيل الداخلي 45-60 دقيقة، والتلميع الكامل 2-3 ساعات حسب حجم السيارة وحالتها.'
    },
    {
      question: 'هل تستخدمون مواد آمنة؟',
      answer: 'نعم، نستخدم مواد تنظيف صديقة للبيئة ومعتمدة عالمياً، آمنة على السيارة والبيئة. جميع منتجاتنا خالية من المواد الكيميائية الضارة.'
    },
    {
      question: 'هل تحتاجون لكهرباء وماء؟',
      answer: 'نعم، نحتاج إلى مصدر كهربائي (220 فولت) ومصدر ماء. معداتنا محمولة ونحن نأتي إليك، لكن نحتاج هذه المتطلبات الأساسية.'
    },
    {
      question: 'ماذا لو كان الطقس سيئاً؟',
      answer: 'في حالة الطقس السيء (أمطار غزيرة، عواصف)، يمكننا إعادة جدولة موعدك مجاناً. سنتواصل معك لتحديد موعد بديل مناسب.'
    },
    {
      question: 'هل تقدمون خدمات للسيارات الكبيرة؟',
      answer: 'نعم، نقدم خدماتنا لجميع أنواع السيارات بما في ذلك الدفع الرباعي والشاحنات الصغيرة. قد تختلف الأسعار حسب حجم السيارة.'
    },
    {
      question: 'كيف يمكنني إلغاء الحجز؟',
      answer: 'يمكنك إلغاء الحجز من خلال التطبيق أو بالاتصال بنا مباشرة. الإلغاء المجاني متاح قبل 6 ساعات من الموعد المحدد.'
    }
  ];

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
            <h1 className="text-2xl font-bold" style={{ fontFamily: 'Tajawal' }}>المساعدة والدعم</h1>
            <p className="text-sm text-[#F5F5F0]/60">نحن هنا لمساعدتك</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-8">
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-4">
            <a
              href="tel:+966501234567"
              className="glass-card rounded-2xl p-6 hover:border-[#06B6D4]/50 border border-white/10 transition-all group"
            >
              <div className="w-14 h-14 rounded-full bg-[#06B6D4]/20 flex items-center justify-center mx-auto mb-3 group-hover:bg-[#06B6D4]/30 transition-colors">
                <svg className="w-7 h-7 text-[#06B6D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <p className="text-center font-medium">اتصل بنا</p>
              <p className="text-xs text-center text-[#F5F5F0]/60 mt-1">متاح 24/7</p>
            </a>

            <a
              href="https://wa.me/966501234567"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card rounded-2xl p-6 hover:border-[#06B6D4]/50 border border-white/10 transition-all group"
            >
              <div className="w-14 h-14 rounded-full bg-[#06B6D4]/20 flex items-center justify-center mx-auto mb-3 group-hover:bg-[#06B6D4]/30 transition-colors">
                <svg className="w-7 h-7 text-[#06B6D4]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <p className="text-center font-medium">واتساب</p>
              <p className="text-xs text-center text-[#F5F5F0]/60 mt-1">رد سريع</p>
            </a>
          </div>

          {/* FAQ Section */}
          <div className="glass-card rounded-3xl p-6">
            <h2 className="text-xl font-bold mb-6" style={{ fontFamily: 'Tajawal' }}>
              الأسئلة الشائعة
            </h2>

            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="border border-white/10 rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                    className="w-full px-5 py-4 flex items-center justify-between hover:bg-white/5 transition-colors"
                  >
                    <span className="font-medium text-right">{faq.question}</span>
                    <svg
                      className={`w-5 h-5 text-[#06B6D4] transition-transform flex-shrink-0 mr-3 ${
                        openFAQ === index ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {openFAQ === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-5 pb-4"
                    >
                      <p className="text-[#F5F5F0]/70 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Help Topics */}
          <div>
            <h3 className="text-lg font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>
              مواضيع المساعدة
            </h3>
            <div className="space-y-3">
              <div className="glass-card rounded-2xl p-5 hover:border-[#06B6D4]/50 border border-white/10 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#06B6D4]/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[#06B6D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold mb-1">كيفية الحجز</h4>
                    <p className="text-sm text-[#F5F5F0]/60 leading-relaxed">
                      اختر الخدمة المطلوبة، حدد التاريخ والوقت والموقع، ثم أكمل الحجز. سنرسل لك تأكيداً فورياً.
                    </p>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5 hover:border-[#06B6D4]/50 border border-white/10 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#06B6D4]/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[#06B6D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold mb-1">طرق الدفع</h4>
                    <p className="text-sm text-[#F5F5F0]/60 leading-relaxed">
                      نقبل الدفع نقداً أو عبر البطاقات الائتمانية (فيزا، ماستركارد، مدى). الدفع يتم بعد إتمام الخدمة.
                    </p>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5 hover:border-[#06B6D4]/50 border border-white/10 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#06B6D4]/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[#06B6D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold mb-1">ضمان الجودة</h4>
                    <p className="text-sm text-[#F5F5F0]/60 leading-relaxed">
                      نضمن جودة خدماتنا 100%. إذا لم تكن راضياً، اتصل بنا خلال 24 ساعة وسنعيد الخدمة مجاناً.
                    </p>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5 hover:border-[#06B6D4]/50 border border-white/10 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#06B6D4]/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[#06B6D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold mb-1">مناطق الخدمة</h4>
                    <p className="text-sm text-[#F5F5F0]/60 leading-relaxed">
                      نقدم خدماتنا في جميع أنحاء مدينة الرياض. للمناطق البعيدة، قد تطبق رسوم نقل إضافية.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Support */}
          <div className="glass-card rounded-3xl p-6 bg-[#06B6D4]/10 border-[#06B6D4]/30">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full bg-[#06B6D4]/20 flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-[#06B6D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'Tajawal' }}>
                  لم تجد إجابتك؟
                </h3>
                <p className="text-[#F5F5F0]/80 mb-4 leading-relaxed">
                  فريق الدعم لدينا متاح دائماً لمساعدتك. تواصل معنا الآن!
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-[#06B6D4]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span dir="ltr">+966 50 123 4567</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#06B6D4]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span dir="ltr">support@zahrapeinture.com</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#06B6D4]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>متاح من السبت إلى الخميس: 8 ص - 10 م</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
