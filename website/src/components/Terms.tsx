import { ChevronRight } from 'lucide-react';

interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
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
            الشروط والأحكام
          </h1>
          <p className="text-[#666666] text-base font-medium">
            شروط استخدام الخدمة
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="px-5 pt-6">
        <div className="bg-white rounded-[24px] p-6 mb-6 animate-fade-in-up" style={{ boxShadow: '0 4px 24px rgba(249, 115, 22, 0.08)' }}>
          <div className="mb-6">
            <h2 className="text-base font-bold text-[#1A1A1A] mb-3">
              مرحباً بك في CENTRE DHEMISRAA
            </h2>
            <p className="text-sm text-[#666666] leading-relaxed font-medium">
              باستخدامك لخدماتنا، فإنك توافق على الالتزام بالشروط والأحكام التالية. يرجى قراءتها بعناية.
            </p>
          </div>

          <div className="space-y-6">
            {/* Section 1 */}
            <div>
              <h3 className="text-sm font-bold text-[#1A1A1A] mb-3">الخدمات المقدمة</h3>
              <div className="text-xs text-[#666666] space-y-2 font-medium leading-relaxed">
                <p>نقدم خدمات صيانة وإصلاح مضخات المياه احترافية تشمل:</p>
                <ul className="space-y-1.5 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>صيانة دورية للمضخات والأنظمة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>إصلاح طارئ على مدار الساعة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تركيب مضخات جديدة بأحدث التقنيات</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>فحص وتشخيص دقيق للأعطال</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>توفير وتركيب قطع الغيار الأصلية</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-[#FFF7ED] to-transparent"></div>

            {/* Section 2 */}
            <div>
              <h3 className="text-sm font-bold text-[#1A1A1A] mb-3">الحجز والإلغاء</h3>
              <div className="text-xs text-[#666666] space-y-2 font-medium leading-relaxed">
                <ul className="space-y-1.5 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>يجب الحجز قبل 24 ساعة على الأقل من موعد الزيارة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>يمكن إلغاء أو تعديل الموعد قبل 24 ساعة دون رسوم</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الإلغاء المتأخر (أقل من 24 ساعة) قد يخضع لرسوم إلغاء</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>عدم الحضور في الموعد المحدد دون إشعار يُعتبر إلغاءً</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-[#FFF7ED] to-transparent"></div>

            {/* Section 3 */}
            <div>
              <h3 className="text-sm font-bold text-[#1A1A1A] mb-3">الأسعار والدفع</h3>
              <div className="text-xs text-[#666666] space-y-2 font-medium leading-relaxed">
                <ul className="space-y-1.5 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>جميع الأسعار شاملة ضريبة القيمة المضافة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الدفع نقداً أو بالبطاقة في الموقع</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>قد تختلف الأسعار بناءً على نوع الخدمة ونوع المضخة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>سيتم إبلاغك بالسعر النهائي قبل تأكيد الموعد</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-[#FFF7ED] to-transparent"></div>

            {/* Section 4 */}
            <div>
              <h3 className="text-sm font-bold text-[#1A1A1A] mb-3">ضمان الجودة</h3>
              <div className="text-xs text-[#666666] space-y-2 font-medium leading-relaxed">
                <ul className="space-y-1.5 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>نضمن جودة الخدمات والإصلاحات المقدمة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>جميع الفنيين معتمدون ومرخصون</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>نلتزم بمعايير السلامة والجودة المهنية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>ضمان على جميع الإصلاحات والقطع المستبدلة</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-[#FFF7ED] to-transparent"></div>

            {/* Section 5 */}
            <div>
              <h3 className="text-sm font-bold text-[#1A1A1A] mb-3">مسؤوليات العميل</h3>
              <div className="text-xs text-[#666666] space-y-2 font-medium leading-relaxed">
                <ul className="space-y-1.5 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>التواجد في الموعد المحدد</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>توفير الوصول الآمن للمضخات والأنظمة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>توفير معلومات دقيقة عن المشكلة والتاريخ الصيانة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>احترام فريق الصيانة والفنيين</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-[#FFF7ED] to-transparent"></div>

            {/* Section 6 */}
            <div>
              <h3 className="text-sm font-bold text-[#1A1A1A] mb-3">إخلاء المسؤولية</h3>
              <div className="text-xs text-[#666666] space-y-2 font-medium leading-relaxed">
                <ul className="space-y-1.5 pr-4">
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>قد نؤجل أو نلغي الموعد في حالات الطوارئ</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>غير مسؤولين عن التأخير بسبب ظروف قاهرة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>التشخيص والإصلاح يخضع للتقييم الفني المهني</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-[#FFF7ED] to-transparent"></div>

            {/* Section 7 */}
            <div>
              <h3 className="text-sm font-bold text-[#1A1A1A] mb-3">تعديل الشروط</h3>
              <div className="text-xs text-[#666666] space-y-2 font-medium leading-relaxed">
                <p>
                  نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. سيتم إشعارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال التطبيق.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] rounded-[24px] p-6 mb-6 animate-fade-in-up" style={{ animationDelay: '0.05s', boxShadow: '0 4px 24px rgba(249, 115, 22, 0.12)' }}>
          <h3 className="text-sm font-bold text-[#1A1A1A] mb-3">أسئلة حول الشروط؟</h3>
          <p className="text-xs text-[#666666] leading-relaxed mb-3 font-medium">
            إذا كان لديك أي استفسارات حول شروط الاستخدام، لا تتردد في التواصل معنا:
          </p>
          <div className="space-y-2 text-xs text-[#666666] font-medium">
            <p dir="ltr">info@centredhemodialyseelisraa.site</p>
            <p dir="ltr">+966 50 123 4567</p>
          </div>
        </div>

        {/* Last Updated */}
        <div className="text-center mb-6">
          <p className="text-xs text-[#999999] font-medium">آخر تحديث: 11 مارس 2026</p>
          <p className="text-xs text-[#999999] mt-1 font-medium">بقبولك لهذه الشروط، فإنك توافق على الالتزام بها</p>
        </div>
      </div>
    </div>
  );
}
