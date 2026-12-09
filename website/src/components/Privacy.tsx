import { ChevronRight } from 'lucide-react';

interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
  return (
    <div className="min-h-screen bg-[#FAFAFA] pb-32" dir="rtl">
      {/* Header */}
      <div className="px-5 pt-8 pb-6 bg-white border-b border-[#FFF7ED]">
        <button
          onClick={onBack}
          className="mb-4 flex items-center gap-2 text-[#F97316] hover:text-[#EA580C] transition-colors"
        >
          <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
          <span className="text-sm font-bold">رجوع</span>
        </button>

        <div className="animate-fade-in-up">
          <h1 className="text-[2rem] font-bold text-[#1A1A1A] mb-2" style={{ letterSpacing: '-0.02em' }}>
            سياسة الخصوصية
          </h1>
          <p className="text-[#666666] text-base font-medium">
            كيف نحمي بياناتك
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="px-5 pt-6">
        <div className="bg-white rounded-[24px] p-6 mb-6 animate-fade-in-up" style={{ boxShadow: '0 4px 24px rgba(249, 115, 22, 0.08)' }}>
          <div className="mb-6">
            <h2 className="text-base font-bold text-[#1A1A1A] mb-3">
              التزامنا بخصوصيتك
            </h2>
            <p className="text-sm text-[#666666] leading-relaxed font-medium">
              في CENTRE DHEMISRAA، نحن ملتزمون بحماية خصوصيتك وأمان بياناتك الشخصية. توضح هذه السياسة كيفية جمعنا واستخدامنا وحماية معلوماتك.
            </p>
          </div>

          <div className="space-y-6">
            {/* Section 1 */}
            <div>
              <h3 className="text-sm font-bold text-[#1A1A1A] mb-3">المعلومات التي نجمعها</h3>
              <div className="text-xs text-[#666666] space-y-2 font-medium leading-relaxed">
                <p>نقوم بجمع المعلومات التالية:</p>
                <ul className="space-y-1.5 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>المعلومات الشخصية: الاسم، البريد الإلكتروني، رقم الهاتف</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>معلومات الحجز: تفاصيل المواعيد، نوع الخدمة، العناوين</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>معلومات الاستخدام: كيفية استخدامك للتطبيق</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-[#FFF7ED] to-transparent"></div>

            {/* Section 2 */}
            <div>
              <h3 className="text-sm font-bold text-[#1A1A1A] mb-3">كيف نستخدم معلوماتك</h3>
              <div className="text-xs text-[#666666] space-y-2 font-medium leading-relaxed">
                <p>نستخدم معلوماتك للأغراض التالية:</p>
                <ul className="space-y-1.5 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تقديم خدمات الصيانة والإصلاح</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>إدارة وتأكيد المواعيد</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>التواصل معك بخصوص خدماتنا</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تحسين جودة خدماتنا</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-[#FFF7ED] to-transparent"></div>

            {/* Section 3 */}
            <div>
              <h3 className="text-sm font-bold text-[#1A1A1A] mb-3">حماية معلوماتك</h3>
              <div className="text-xs text-[#666666] space-y-2 font-medium leading-relaxed">
                <p>نتخذ تدابير أمنية صارمة لحماية بياناتك:</p>
                <ul className="space-y-1.5 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تشفير البيانات أثناء النقل والتخزين</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>خوادم آمنة محمية بجدران نارية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الوصول المحدود للبيانات للموظفين المصرح لهم فقط</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>مراجعة وتحديث إجراءات الأمان بشكل منتظم</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-[#FFF7ED] to-transparent"></div>

            {/* Section 4 */}
            <div>
              <h3 className="text-sm font-bold text-[#1A1A1A] mb-3">حقوقك</h3>
              <div className="text-xs text-[#666666] space-y-2 font-medium leading-relaxed">
                <p>لديك الحق في:</p>
                <ul className="space-y-1.5 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الوصول إلى بياناتك الشخصية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تصحيح أو تحديث معلوماتك</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>طلب حذف حسابك وبياناتك</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الاعتراض على معالجة بياناتك</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-[#FFF7ED] to-transparent"></div>

            {/* Section 5 */}
            <div>
              <h3 className="text-sm font-bold text-[#1A1A1A] mb-3">مشاركة المعلومات</h3>
              <div className="text-xs text-[#666666] space-y-2 font-medium leading-relaxed">
                <p>نحن لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك فقط في الحالات التالية:</p>
                <ul className="space-y-1.5 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>مع موافقتك الصريحة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>لتلبية متطلبات قانونية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>لحماية حقوقنا وممتلكاتنا</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] rounded-[24px] p-6 mb-6 animate-fade-in-up" style={{ animationDelay: '0.05s', boxShadow: '0 4px 24px rgba(249, 115, 22, 0.12)' }}>
          <h3 className="text-sm font-bold text-[#1A1A1A] mb-3">اتصل بنا</h3>
          <p className="text-xs text-[#666666] leading-relaxed mb-3 font-medium">
            إذا كان لديك أي أسئلة حول سياسة الخصوصية، يرجى التواصل معنا:
          </p>
          <div className="space-y-2 text-xs text-[#666666] font-medium">
            <p dir="ltr">info@centredhemodialyseelisraa.site</p>
            <p dir="ltr">https://centredhemodialyseelisraa.site</p>
          </div>
        </div>

        {/* Last Updated */}
        <div className="text-center mb-6">
          <p className="text-xs text-[#999999] font-medium">آخر تحديث: 11 مارس 2026</p>
        </div>
      </div>
    </div>
  );
}
