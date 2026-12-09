import { motion } from 'motion/react';

interface PrivacyPolicyProps {
  onBack: () => void;
}

export function PrivacyPolicy({ onBack }: PrivacyPolicyProps) {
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
            <h1 className="text-2xl font-bold" style={{ fontFamily: 'Tajawal' }}>سياسة الخصوصية</h1>
            <p className="text-sm text-[#F5F5F0]/60">حماية بياناتك أولويتنا</p>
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>مقدمة</h2>
            <p className="text-[#F5F5F0]/80 leading-relaxed">
              نحن في ZAHRA PEINTURE نلتزم بحماية خصوصيتك وأمان معلوماتك الشخصية. توضح هذه السياسة كيفية جمع واستخدام وحماية بياناتك عند استخدامك لخدماتنا.
            </p>
          </div>

          {/* Data Collection */}
          <div className="glass-card rounded-3xl p-6">
            <h3 className="text-lg font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>المعلومات التي نجمعها</h3>
            <div className="space-y-4 text-[#F5F5F0]/80">
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-[#06B6D4] mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-medium mb-1">المعلومات الشخصية</p>
                  <p className="text-sm text-[#F5F5F0]/60">الاسم، رقم الهاتف، البريد الإلكتروني، والعنوان</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-[#06B6D4] mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-medium mb-1">معلومات الحجز</p>
                  <p className="text-sm text-[#F5F5F0]/60">تفاصيل الخدمة، التاريخ، الوقت، والموقع</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-[#06B6D4] mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-medium mb-1">معلومات الاستخدام</p>
                  <p className="text-sm text-[#F5F5F0]/60">كيفية تفاعلك مع التطبيق والخدمات</p>
                </div>
              </div>
            </div>
          </div>

          {/* Data Usage */}
          <div className="glass-card rounded-3xl p-6">
            <h3 className="text-lg font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>كيف نستخدم معلوماتك</h3>
            <div className="space-y-3 text-[#F5F5F0]/80">
              <div className="flex gap-3">
                <svg className="w-5 h-5 text-[#06B6D4] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p>تقديم وتحسين خدماتنا</p>
              </div>
              <div className="flex gap-3">
                <svg className="w-5 h-5 text-[#06B6D4] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p>التواصل معك بخصوص حجوزاتك</p>
              </div>
              <div className="flex gap-3">
                <svg className="w-5 h-5 text-[#06B6D4] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p>إرسال تحديثات وعروض خاصة</p>
              </div>
              <div className="flex gap-3">
                <svg className="w-5 h-5 text-[#06B6D4] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p>تحليل وتحسين تجربة المستخدم</p>
              </div>
            </div>
          </div>

          {/* Data Protection */}
          <div className="glass-card rounded-3xl p-6">
            <h3 className="text-lg font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>حماية البيانات</h3>
            <p className="text-[#F5F5F0]/80 leading-relaxed mb-4">
              نستخدم تقنيات أمان متقدمة لحماية معلوماتك الشخصية من الوصول غير المصرح به أو الاستخدام غير القانوني:
            </p>
            <div className="space-y-3 text-[#F5F5F0]/80">
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-[#10B981] mt-2 flex-shrink-0"></div>
                <p>تشفير البيانات أثناء النقل والتخزين</p>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-[#10B981] mt-2 flex-shrink-0"></div>
                <p>وصول محدود للموظفين المصرح لهم فقط</p>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-[#10B981] mt-2 flex-shrink-0"></div>
                <p>مراجعة دورية لإجراءات الأمان</p>
              </div>
            </div>
          </div>

          {/* Data Sharing */}
          <div className="glass-card rounded-3xl p-6">
            <h3 className="text-lg font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>مشاركة المعلومات</h3>
            <p className="text-[#F5F5F0]/80 leading-relaxed">
              نحن <span className="text-[#06B6D4] font-medium">لا نبيع أو نشارك</span> معلوماتك الشخصية مع أطراف ثالثة للأغراض التسويقية. قد نشارك معلوماتك فقط مع:
            </p>
            <div className="mt-4 space-y-3 text-[#F5F5F0]/80">
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-[#F59E0B] mt-2 flex-shrink-0"></div>
                <p>مقدمي الخدمة الذين يساعدوننا في تشغيل التطبيق</p>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-[#F59E0B] mt-2 flex-shrink-0"></div>
                <p>الجهات القانونية عند الضرورة القانونية</p>
              </div>
            </div>
          </div>

          {/* Your Rights */}
          <div className="glass-card rounded-3xl p-6">
            <h3 className="text-lg font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>حقوقك</h3>
            <div className="space-y-4 text-[#F5F5F0]/80">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <p className="font-medium mb-2">الوصول والتحديث</p>
                <p className="text-sm text-[#F5F5F0]/60">يمكنك الوصول إلى معلوماتك وتحديثها في أي وقت</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <p className="font-medium mb-2">الحذف</p>
                <p className="text-sm text-[#F5F5F0]/60">يمكنك طلب حذف حسابك وجميع بياناتك</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <p className="font-medium mb-2">إلغاء الاشتراك</p>
                <p className="text-sm text-[#F5F5F0]/60">يمكنك إلغاء الاشتراك في الرسائل التسويقية</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="glass-card rounded-3xl p-6 bg-[#06B6D4]/10 border-[#06B6D4]/30">
            <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Tajawal' }}>تواصل معنا</h3>
            <p className="text-[#F5F5F0]/80 leading-relaxed mb-4">
              إذا كان لديك أي أسئلة أو استفسارات حول سياسة الخصوصية، لا تتردد في التواصل معنا:
            </p>
            <div className="flex items-center gap-3 text-[#06B6D4]">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span dir="ltr">privacy@zahrapeinture.com</span>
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
