import { motion } from 'motion/react';

interface TermsConditionsProps {
  onBack: () => void;
}

export function TermsConditions({ onBack }: TermsConditionsProps) {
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
            <h1 className="text-2xl font-bold" style={{ fontFamily: 'Tajawal' }}>الشروط والأحكام</h1>
            <p className="text-sm text-[#F5F5F0]/60">اتفاقية الاستخدام</p>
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
          {/* Introduction */}
          <div className="glass-card rounded-3xl p-6">
            <div className="w-16 h-16 rounded-full bg-[#06B6D4]/20 flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-[#06B6D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>مرحباً بك</h2>
            <p className="text-[#F5F5F0]/80 leading-relaxed">
              باستخدامك لتطبيق وخدمات ZAHRA PEINTURE، فإنك توافق على الالتزام بهذه الشروط والأحكام. يرجى قراءتها بعناية قبل استخدام خدماتنا.
            </p>
          </div>

          {/* Service Terms */}
          <div className="glass-card rounded-3xl p-6">
            <h3 className="text-lg font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>الخدمات المقدمة</h3>
            <div className="space-y-4 text-[#F5F5F0]/80">
              <p className="leading-relaxed">
                نقدم خدمات غسيل السيارات بالبخار المتنقل في منطقة الرياض. تشمل خدماتنا:
              </p>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#06B6D4] mt-2 flex-shrink-0"></div>
                  <div>
                    <p className="font-medium">غسيل خارجي بالبخار</p>
                    <p className="text-sm text-[#F5F5F0]/60">تنظيف شامل للهيكل الخارجي</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#06B6D4] mt-2 flex-shrink-0"></div>
                  <div>
                    <p className="font-medium">غسيل داخلي بالبخار</p>
                    <p className="text-sm text-[#F5F5F0]/60">تعقيم وتنظيف عميق للمقصورة</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#06B6D4] mt-2 flex-shrink-0"></div>
                  <div>
                    <p className="font-medium">تلميع السيارة بالكامل</p>
                    <p className="text-sm text-[#F5F5F0]/60">تلميع احترافي ولمعان دائم</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Terms */}
          <div className="glass-card rounded-3xl p-6">
            <h3 className="text-lg font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>شروط الحجز</h3>
            <div className="space-y-4 text-[#F5F5F0]/80">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <p className="font-medium mb-2 text-[#06B6D4]">1. تأكيد الحجز</p>
                <p className="text-sm leading-relaxed">
                  يجب تأكيد الحجز قبل 24 ساعة على الأقل من الموعد المطلوب. سنرسل لك رسالة تأكيد عبر الهاتف أو البريد الإلكتروني.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <p className="font-medium mb-2 text-[#06B6D4]">2. الإلغاء والتعديل</p>
                <p className="text-sm leading-relaxed">
                  يمكن إلغاء أو تعديل الحجز مجاناً قبل 6 ساعات من الموعد المحدد. الإلغاء المتأخر قد يخضع لرسوم.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <p className="font-medium mb-2 text-[#06B6D4]">3. الموقع</p>
                <p className="text-sm leading-relaxed">
                  يجب توفير موقع مناسب للخدمة مع توفر مصدر كهربائي وماء. قد تطبق رسوم إضافية للمواقع خارج نطاق الخدمة.
                </p>
              </div>
            </div>
          </div>

          {/* Payment Terms */}
          <div className="glass-card rounded-3xl p-6">
            <h3 className="text-lg font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>الدفع والأسعار</h3>
            <div className="space-y-3 text-[#F5F5F0]/80">
              <div className="flex gap-3">
                <svg className="w-5 h-5 text-[#06B6D4] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p>الدفع يكون بعد إتمام الخدمة</p>
              </div>
              <div className="flex gap-3">
                <svg className="w-5 h-5 text-[#06B6D4] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p>نقبل الدفع نقداً أو عبر البطاقات الائتمانية</p>
              </div>
              <div className="flex gap-3">
                <svg className="w-5 h-5 text-[#06B6D4] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p>الأسعار شاملة لضريبة القيمة المضافة</p>
              </div>
              <div className="flex gap-3">
                <svg className="w-5 h-5 text-[#06B6D4] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p>نحتفظ بالحق في تعديل الأسعار مع إشعار مسبق</p>
              </div>
            </div>
          </div>

          {/* Liability */}
          <div className="glass-card rounded-3xl p-6">
            <h3 className="text-lg font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>المسؤولية</h3>
            <div className="space-y-4 text-[#F5F5F0]/80">
              <p className="leading-relaxed">
                نلتزم بتقديم خدمات عالية الجودة باستخدام أفضل المعدات والمواد. ومع ذلك:
              </p>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#F59E0B] mt-2 flex-shrink-0"></div>
                  <p>لسنا مسؤولين عن أي أضرار موجودة مسبقاً في السيارة</p>
                </div>
                <div className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#F59E0B] mt-2 flex-shrink-0"></div>
                  <p>يجب إبلاغنا بأي أضرار أو مشاكل قبل بدء الخدمة</p>
                </div>
                <div className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#F59E0B] mt-2 flex-shrink-0"></div>
                  <p>نحن غير مسؤولين عن الأشياء الثمينة المتروكة في السيارة</p>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Responsibilities */}
          <div className="glass-card rounded-3xl p-6">
            <h3 className="text-lg font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>مسؤوليات العميل</h3>
            <div className="space-y-3 text-[#F5F5F0]/80">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#06B6D4]/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#06B6D4] font-bold">1</span>
                  </div>
                  <div>
                    <p className="font-medium mb-1">التواجد</p>
                    <p className="text-sm text-[#F5F5F0]/60">التواجد أو توفير شخص مسؤول أثناء الخدمة</p>
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#06B6D4]/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#06B6D4] font-bold">2</span>
                  </div>
                  <div>
                    <p className="font-medium mb-1">إزالة الأشياء</p>
                    <p className="text-sm text-[#F5F5F0]/60">إخراج جميع الأشياء الثمينة والشخصية من السيارة</p>
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#06B6D4]/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#06B6D4] font-bold">3</span>
                  </div>
                  <div>
                    <p className="font-medium mb-1">التوفير</p>
                    <p className="text-sm text-[#F5F5F0]/60">توفير الموقع المناسب والمتطلبات الأساسية</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Warranty */}
          <div className="glass-card rounded-3xl p-6 bg-[#06B6D4]/10 border-[#06B6D4]/30">
            <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Tajawal' }}>ضمان الجودة</h3>
            <div className="space-y-3 text-[#F5F5F0]/80">
              <p className="leading-relaxed">
                نضمن جودة خدماتنا. إذا لم تكن راضياً عن النتيجة:
              </p>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5">
                <svg className="w-6 h-6 text-[#06B6D4] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="font-medium">اتصل بنا خلال 24 ساعة وسنعيد الخدمة مجاناً</p>
              </div>
            </div>
          </div>

          {/* Changes to Terms */}
          <div className="glass-card rounded-3xl p-6">
            <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Tajawal' }}>تعديل الشروط</h3>
            <p className="text-[#F5F5F0]/80 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. سيتم إخطارك بأي تغييرات جوهرية عبر التطبيق أو البريد الإلكتروني.
            </p>
          </div>

          {/* Contact */}
          <div className="glass-card rounded-3xl p-6 bg-[#06B6D4]/10 border-[#06B6D4]/30">
            <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Tajawal' }}>استفسارات</h3>
            <p className="text-[#F5F5F0]/80 leading-relaxed mb-4">
              لأي استفسارات حول الشروط والأحكام:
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
                <span dir="ltr">info@zahrapeinture.com</span>
              </div>
            </div>
          </div>

          {/* Last Updated */}
          <div className="text-center text-sm text-[#F5F5F0]/40 pt-4">
            آخر تحديث: 27 مارس 2026
          </div>
        </motion.div>
      </div>
    </div>
  );
}
