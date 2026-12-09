import { ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: 'كيف يمكنني حجز موعد صيانة؟',
      answer: 'يمكنك حجز الموعد بسهولة عن طريق اختيار نوع الخدمة من الصفحة الرئيسية، ثم تعبئة معلومات الحجز واختيار الموعد المناسب. سيتم تأكيد الموعد فوراً.'
    },
    {
      question: 'ما هي مدة انتظار الخدمة؟',
      answer: 'تعتمد المدة على نوع الخدمة. الصيانة الدورية عادة خلال 1-2 أيام، بينما الإصلاح الطارئ يتم خلال 24 ساعة. التركيب الجديد قد يستغرق 2-3 أيام.'
    },
    {
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'نقبل الدفع نقداً أو بالبطاقة في الموقع. جميع الأسعار المعروضة شاملة ضريبة القيمة المضافة وقطع الغيار.'
    },
    {
      question: 'هل يمكنني إلغاء أو تعديل الموعد؟',
      answer: 'نعم، يمكنك إلغاء أو تعديل الموعد قبل 24 ساعة من الموعد المحدد دون أي رسوم إضافية. للتعديل يرجى التواصل معنا عبر الهاتف أو البريد الإلكتروني.'
    },
    {
      question: 'هل تقدمون ضمان على الإصلاحات؟',
      answer: 'نعم، نقدم ضمان على جميع الإصلاحات والقطع المستبدلة. مدة الضمان تختلف حسب نوع الخدمة والقطع المستخدمة.'
    },
    {
      question: 'ما الذي يجب تحضيره للموعد؟',
      answer: 'يرجى التأكد من سهولة الوصول للمضخات والأنظمة، وإحضار أي تقارير صيانة سابقة إن وجدت. فريقنا سيحضر جميع الأدوات والمعدات اللازمة.'
    }
  ];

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
            المساعدة والدعم
          </h1>
          <p className="text-[#666666] text-base font-medium">
            نحن هنا للمساعدة
          </p>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="px-5 pt-6">
        <div className="bg-white rounded-[24px] p-6 mb-6 animate-fade-in-up" style={{ boxShadow: '0 4px 24px rgba(249, 115, 22, 0.08)' }}>
          <h2 className="text-base font-bold text-[#1A1A1A] mb-4">
            تواصل معنا
          </h2>

          <div className="space-y-4">
            <a
              href="tel:+966501234567"
              className="flex items-start gap-3 p-4 rounded-[14px] bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] hover:from-[#FFEDD5] hover:to-[#FED7AA] transition-all"
              style={{ boxShadow: '0 2px 12px rgba(249, 115, 22, 0.1)' }}
            >
              <div className="flex-1">
                <p className="text-xs text-[#666666] font-medium mb-1">اتصل بنا</p>
                <p className="text-sm text-[#1A1A1A] font-bold" dir="ltr">+966 50 123 4567</p>
              </div>
            </a>

            <a
              href="mailto:info@centredhemodialyseelisraa.site"
              className="flex items-start gap-3 p-4 rounded-[14px] bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] hover:from-[#FFEDD5] hover:to-[#FED7AA] transition-all"
              style={{ boxShadow: '0 2px 12px rgba(249, 115, 22, 0.1)' }}
            >
              <div className="flex-1">
                <p className="text-xs text-[#666666] font-medium mb-1">البريد الإلكتروني</p>
                <p className="text-sm text-[#1A1A1A] font-bold" dir="ltr">info@centredhemodialyseelisraa.site</p>
              </div>
            </a>

            <a
              href="https://centredhemodialyseelisraa.site"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 p-4 rounded-[14px] bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] hover:from-[#FFEDD5] hover:to-[#FED7AA] transition-all"
              style={{ boxShadow: '0 2px 12px rgba(249, 115, 22, 0.1)' }}
            >
              <div className="flex-1">
                <p className="text-xs text-[#666666] font-medium mb-1">الموقع الإلكتروني</p>
                <p className="text-sm text-[#1A1A1A] font-bold" dir="ltr">centredhemodialyseelisraa.site</p>
              </div>
            </a>

            <div className="flex items-start gap-3 p-4 rounded-[14px] bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5]" style={{ boxShadow: '0 2px 12px rgba(249, 115, 22, 0.1)' }}>
              <div className="flex-1">
                <p className="text-xs text-[#666666] font-medium mb-1">ساعات العمل</p>
                <p className="text-sm text-[#1A1A1A] font-bold">السبت - الخميس: 8 ص - 8 م</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-[24px] p-6 mb-6 animate-fade-in-up" style={{ animationDelay: '0.05s', boxShadow: '0 4px 24px rgba(249, 115, 22, 0.08)' }}>
          <h2 className="text-base font-bold text-[#1A1A1A] mb-4">
            الأسئلة الشائعة
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-[#FFF7ED] rounded-[14px] overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-4 hover:bg-[#FAFAFA] transition-colors"
                >
                  <span className="text-right text-sm text-[#1A1A1A] font-bold">{faq.question}</span>
                  <ChevronRight 
                    className={`w-4 h-4 text-[#F97316] transform transition-transform flex-shrink-0 mr-2 ${
                      openFaq === index ? 'rotate-90' : ''
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
                {openFaq === index && (
                  <div className="p-4 pt-0 text-xs text-[#666666] leading-relaxed font-medium">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Service Info */}
        <div className="bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] rounded-[24px] p-6 mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s', boxShadow: '0 4px 24px rgba(249, 115, 22, 0.12)' }}>
          <h3 className="text-base font-bold text-[#1A1A1A] mb-3">CENTRE DHEMISRAA</h3>
          <p className="text-xs text-[#666666] leading-relaxed mb-3 font-medium">
            نحن متخصصون في تقديم خدمات صيانة وإصلاح مضخات المياه بأعلى معايير الجودة. فريقنا من الفنيين المحترفين جاهز لخدمتك.
          </p>
          <ul className="space-y-1.5 text-xs text-[#666666] font-medium">
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>خدمات صيانة احترافية عالية الجودة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>فنيون متخصصون ومعتمدون</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1 h-1 bg-[#F97316] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>أسعار تنافسية ومناسبة</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
