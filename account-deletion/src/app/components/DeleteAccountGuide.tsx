import { User, FileText, CheckCircle, AlertTriangle, Phone, Mail, ArrowDown } from "lucide-react";
import step1Image from "../../imports/WhatsApp_Image_2026-06-08_at_19.24.01.jpeg";
import step2Image from "../../imports/WhatsApp_Image_2026-06-08_at_19.24.00.jpeg";
import step3Image from "../../imports/WhatsApp_Image_2026-06-08_at_19.23.59.jpeg";
import logoImage from "../../imports/ZAHRA_PEINTURE-logo_1.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على أيقونة حسابي",
      description: "في أسفل التطبيق، اضغط على أيقونة \"حسابي\" (أيقونة المستخدم في شريط التنقل السفلي).",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "اضغط على حذف الحساب",
      description: 'في صفحة حسابي، قم بالتمرير للأسفل حتى النهاية واضغط على زر "حذف الحساب" الموجود أسفل الصفحة.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد حذف الحساب",
      description: 'ستظهر نافذة "تأكيد حذف الحساب" مع رسالة "هل أنت متأكد من حذف حسابك سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي" — اضغط على زر "نعم احذف الحساب" الأحمر.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0b1a2e] via-[#0d2137] to-[#0b1a2e] text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <img
            src={logoImage}
            alt="ZAHRA PEINTURE Logo"
            className="w-40 h-40 mx-auto mb-6 object-contain rounded-2xl shadow-2xl bg-white p-4"
          />
          <h1 className="text-4xl mb-2">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl">ZAHRA PEINTURE</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="bg-red-50 border-r-4 border-red-500 p-6 rounded-lg mb-12 flex gap-4">
          <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-lg text-red-900 mb-2">تحذير هام</h3>
            <p className="text-red-800">
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك وطلباتك ومعلوماتك بشكل دائم من ZAHRA PEINTURE ولا يمكن استرجاعها.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 bg-[#1ab3d4] text-white rounded-full flex items-center justify-center text-2xl flex-shrink-0 shadow-lg">
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10 text-[#1ab3d4]" />
                    </div>
                    <h3 className="text-3xl text-gray-800 mb-4">{step.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-4 shadow-inner">
                        <img 
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 text-[#1ab3d4] animate-bounce" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}