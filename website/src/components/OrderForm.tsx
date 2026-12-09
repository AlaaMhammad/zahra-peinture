import { useState, useEffect } from 'react';
import { ServiceType, Order } from '../App';
import { Wrench, AlertTriangle, Settings, Search, Package, Minus, Plus, Calendar, Clock, FileText, Check, ChevronRight, MapPin } from 'lucide-react';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    pickupLocation: '',
    details: '',
    numberOfPeople: 1,
    duration: '',
    notes: '',
    price: 0
  });

  const serviceName = 
    serviceType === 'periodic-maintenance' ? 'صيانة دورية' : 
    serviceType === 'emergency-repair' ? 'إصلاح طارئ' : 
    serviceType === 'new-installation' ? 'تركيب مضخة جديدة' :
    serviceType === 'inspection-diagnosis' ? 'فحص وتشخيص' :
    'استبدال قطع الغيار';

  const getServiceIcon = () => {
    switch (serviceType) {
      case 'periodic-maintenance':
        return <Wrench className="w-8 h-8 text-[#F97316]" strokeWidth={1.5} />;
      case 'emergency-repair':
        return <AlertTriangle className="w-8 h-8 text-[#EF4444]" strokeWidth={1.5} />;
      case 'new-installation':
        return <Settings className="w-8 h-8 text-[#EA580C]" strokeWidth={1.5} />;
      case 'inspection-diagnosis':
        return <Search className="w-8 h-8 text-[#F59E0B]" strokeWidth={1.5} />;
      case 'parts-replacement':
        return <Package className="w-8 h-8 text-[#FCD34D]" strokeWidth={1.5} />;
    }
  };

  const durations = 
    serviceType === 'periodic-maintenance' ? ['ساعة', 'ساعة ونصف', 'ساعتان'] :
    serviceType === 'emergency-repair' ? ['ساعة', 'ساعتان', '3 ساعات'] :
    serviceType === 'new-installation' ? ['ساعتان', '3 ساعات', '4 ساعات'] :
    serviceType === 'inspection-diagnosis' ? ['30 دقيقة', '45 دقيقة', 'ساعة'] :
    ['ساعة', 'ساعة ونصف', 'ساعتان'];

  const basePrice = 
    serviceType === 'periodic-maintenance' ? 150 :
    serviceType === 'emergency-repair' ? 300 :
    serviceType === 'new-installation' ? 500 :
    serviceType === 'inspection-diagnosis' ? 100 :
    200;

  useEffect(() => {
    let price = basePrice;
    
    if (formData.numberOfPeople > 1) {
      price += (formData.numberOfPeople - 1) * 50;
    }
    
    const durationMultiplier = 
      formData.duration === durations[1] ? 1.3 : 
      formData.duration === durations[2] ? 1.6 : 
      1;
    
    price = price * durationMultiplier;
    
    const finalPrice = price * 1.15;
    
    setFormData(prev => ({ ...prev, price: Math.round(finalPrice) }));
  }, [formData.numberOfPeople, formData.duration, serviceType]);

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.duration !== '' && formData.numberOfPeople > 0;
      case 2:
        return formData.date !== '' && formData.time !== '';
      case 3:
        return formData.address !== '' && formData.pickupLocation !== '';
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (isStepValid(currentStep)) {
      if (currentStep < 4) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handleSubmit = () => {
    if (isStepValid(1) && isStepValid(2) && isStepValid(3)) {
      onSubmit({
        serviceType,
        date: formData.date,
        time: formData.time,
        address: formData.address,
        price: formData.price,
        details: formData.details || `${serviceName}`,
        numberOfPeople: formData.numberOfPeople,
        tourDuration: formData.duration,
        pickupLocation: formData.pickupLocation,
        specialRequests: formData.notes
      });
    }
  };

  return (
    <div className="min-h-screen bg-white pb-24" dir="rtl">
      {/* Header */}
      <div className="relative h-[200px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#F97316] to-[#EA580C]"></div>
        <div className="absolute inset-0" style={{ opacity: 0.1, backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        
        <div className="relative h-full max-w-md mx-auto px-5 flex flex-col justify-between py-6">
          <button
            onClick={onCancel}
            className="text-white/90 hover:text-white flex items-center gap-2 transition-colors"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
            <span className="text-sm font-bold">رجوع</span>
          </button>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/95 rounded-[20px] flex items-center justify-center" style={{ boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)' }}>
              {getServiceIcon()}
            </div>
            <div>
              <h1 className="text-white text-2xl font-bold mb-1">{serviceName}</h1>
              <p className="text-white/90 text-sm font-medium">حجز خدمة جديد</p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex-1">
                <div className={`h-1.5 rounded-full transition-all duration-300 ${
                  step <= currentStep ? 'bg-white' : 'bg-white/20'
                }`}></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-white/90 font-medium">
            <span>التفاصيل</span>
            <span>الموعد</span>
            <span>الموقع</span>
            <span>تأكيد</span>
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="max-w-md mx-auto px-5 -mt-6">
        <div className="corporate-card p-6 animate-scale-in">
          {/* Step 1: Details */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[#1A1A1A] mb-5 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-[12px] bg-[#F3F4F6] flex items-center justify-center">
                    <FileText className="w-5 h-5 text-[#6B7280]" strokeWidth={1.5} />
                  </div>
                  تفاصيل الخدمة
                </h2>

                {/* Duration Selection */}
                <div className="mb-5">
                  <label className="block text-sm font-bold text-[#1A1A1A] mb-3">المدة المتوقعة للخدمة</label>
                  <div className="grid grid-cols-3 gap-3">
                    {durations.map((duration) => (
                      <button
                        key={duration}
                        type="button"
                        onClick={() => setFormData({ ...formData, duration })}
                        className={`p-3 rounded-[14px] border-2 transition-all text-sm font-bold ${
                          formData.duration === duration
                            ? 'border-[#6B7280] bg-[#F3F4F6] text-[#6B7280]'
                            : 'border-[#E5E7EB] text-[#666666] hover:border-[#6B7280] hover:text-[#6B7280]'
                        }`}
                      >
                        {duration}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Number of Technicians */}
                <div className="mb-5">
                  <label className="block text-sm font-bold text-[#1A1A1A] mb-3">عدد الفنيين المطلوبين</label>
                  <div className="flex items-center gap-4 justify-center bg-[#F9FAFB] rounded-[16px] p-5">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, numberOfPeople: Math.max(1, formData.numberOfPeople - 1) })}
                      className="w-12 h-12 bg-white rounded-[14px] flex items-center justify-center hover:bg-[#F3F4F6] transition-colors border border-[#E5E7EB]"
                    >
                      <Minus className="w-5 h-5 text-[#6B7280]" strokeWidth={1.5} />
                    </button>
                    <div className="text-center">
                      <div className="text-4xl text-[#6B7280] font-bold">{formData.numberOfPeople}</div>
                      <div className="text-xs text-[#666666] font-medium mt-1">فني</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, numberOfPeople: Math.min(5, formData.numberOfPeople + 1) })}
                      className="w-12 h-12 bg-white rounded-[14px] flex items-center justify-center hover:bg-[#F3F4F6] transition-colors border border-[#E5E7EB]"
                    >
                      <Plus className="w-5 h-5 text-[#6B7280]" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>

                {/* Details */}
                <div>
                  <label className="block text-sm font-bold text-[#1A1A1A] mb-2">وصف المشكلة أو المتطلبات (اختياري)</label>
                  <textarea
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    className="w-full p-4 border-2 border-[#E5E7EB] rounded-[14px] focus:outline-none focus:border-[#6B7280] transition-colors resize-none text-[#1A1A1A] font-medium"
                    rows={3}
                    placeholder="وصف موجز للمشكلة أو المتطلبات..."
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-[#1A1A1A] mb-5 flex items-center gap-2">
                <div className="w-8 h-8 rounded-[12px] bg-[#F3F4F6] flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-[#6B7280]" strokeWidth={1.5} />
                </div>
                اختيار موعد الخدمة
              </h2>

              {/* Date Input */}
              <div>
                <label className="block text-sm font-bold text-[#1A1A1A] mb-2">التاريخ</label>
                <div className="relative">
                  <Calendar className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#9CA3AF] w-5 h-5" strokeWidth={1.5} />
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full pr-12 pl-4 py-3.5 border-2 border-[#E5E7EB] rounded-[14px] focus:outline-none focus:border-[#6B7280] transition-colors text-[#1A1A1A] font-medium"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              {/* Time Input */}
              <div>
                <label className="block text-sm font-bold text-[#1A1A1A] mb-2">الوقت</label>
                <div className="relative">
                  <Clock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#9CA3AF] w-5 h-5" strokeWidth={1.5} />
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full pr-12 pl-4 py-3.5 border-2 border-[#E5E7EB] rounded-[14px] focus:outline-none focus:border-[#6B7280] transition-colors text-[#1A1A1A] font-medium"
                  />
                </div>
              </div>

              <div className="bg-[#F3F4F6] rounded-[14px] p-4 border border-[#6B7280]/20">
                <p className="text-sm text-[#6B7280] text-center font-medium flex items-center justify-center gap-2">
                  <Clock className="w-4 h-4" strokeWidth={1.5} />
                  يُنصح بالحجز قبل 24 ساعة على الأقل
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Location */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-[#1A1A1A] mb-5 flex items-center gap-2">
                <div className="w-8 h-8 rounded-[12px] bg-[#F3F4F6] flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#6B7280]" strokeWidth={1.5} />
                </div>
                معلومات الموقع
              </h2>

              {/* Address Input */}
              <div>
                <label className="block text-sm font-bold text-[#1A1A1A] mb-2">العنوان الكامل</label>
                <div className="relative">
                  <MapPin className="absolute right-4 top-4 text-[#9CA3AF] w-5 h-5" strokeWidth={1.5} />
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full pr-12 pl-4 py-3.5 border-2 border-[#E5E7EB] rounded-[14px] focus:outline-none focus:border-[#6B7280] transition-colors resize-none text-[#1A1A1A] font-medium"
                    rows={3}
                    placeholder="المدينة، الحي، الشارع، رقم المبنى..."
                  />
                </div>
              </div>

              {/* Location Name */}
              <div>
                <label className="block text-sm font-bold text-[#1A1A1A] mb-2">نوع الموقع</label>
                <input
                  type="text"
                  value={formData.pickupLocation}
                  onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                  className="w-full px-4 py-3.5 border-2 border-[#E5E7EB] rounded-[14px] focus:outline-none focus:border-[#6B7280] transition-colors text-[#1A1A1A] font-medium"
                  placeholder="مثال: منزل، مزرعة، محل تجاري..."
                />
              </div>

              {/* Special Notes */}
              <div>
                <label className="block text-sm font-bold text-[#1A1A1A] mb-2">ملاحظات خاصة (اختياري)</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3.5 border-2 border-[#E5E7EB] rounded-[14px] focus:outline-none focus:border-[#6B7280] transition-colors resize-none text-[#1A1A1A] font-medium"
                  rows={3}
                  placeholder="أي معلومات إضافية تساعد الفني..."
                />
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-[#D1FAE5] rounded-full flex items-center justify-center mx-auto mb-4" style={{ boxShadow: '0 4px 16px rgba(16, 185, 129, 0.15)' }}>
                  <Check className="w-10 h-10 text-[#10B981]" strokeWidth={1.5} />
                </div>
                <h2 className="text-2xl font-bold text-[#1A1A1A] mb-2">تأكيد الحجز</h2>
                <p className="text-[#666666] text-sm font-medium">يرجى مراجعة التفاصيل قبل التأكيد</p>
              </div>

              <div className="space-y-0 bg-[#F9FAFB] rounded-[16px] p-5 border border-[#E5E7EB]">
                <div className="flex items-center justify-between py-3 border-b border-[#E5E7EB]">
                  <span className="text-[#666666] font-medium">نوع الخدمة:</span>
                  <span className="text-[#6B7280] font-bold">{serviceName}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-[#E5E7EB]">
                  <span className="text-[#666666] font-medium">التاريخ:</span>
                  <span className="text-[#1A1A1A] font-bold">{formData.date}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-[#E5E7EB]">
                  <span className="text-[#666666] font-medium">الوقت:</span>
                  <span className="text-[#1A1A1A] font-bold">{formData.time}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-[#E5E7EB]">
                  <span className="text-[#666666] font-medium">المدة:</span>
                  <span className="text-[#1A1A1A] font-bold">{formData.duration}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-[#E5E7EB]">
                  <span className="text-[#666666] font-medium">عدد الفنيين:</span>
                  <span className="text-[#1A1A1A] font-bold">{formData.numberOfPeople}</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-[#666666] font-medium">الموقع:</span>
                  <span className="text-[#1A1A1A] font-bold text-sm text-left">{formData.pickupLocation}</span>
                </div>
              </div>

              <div className="bg-[#D1FAE5] rounded-[16px] p-5 border border-[#10B981]/20">
                <div className="flex items-center justify-between">
                  <span className="text-[#10B981] font-bold">الإجمالي (شامل الضريبة):</span>
                  <span className="text-3xl text-[#10B981] font-bold">{formData.price} ر.س</span>
                </div>
              </div>

              <div className="bg-[#FEF3C7] border border-[#F59E0B]/20 rounded-[16px] p-4">
                <p className="text-sm text-[#92400E] text-center font-medium flex items-center justify-center gap-2">
                  <FileText className="w-4 h-4" strokeWidth={1.5} />
                  الدفع نقداً أو بطاقة عند الانتهاء من الخدمة
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-6">
            {currentStep > 1 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="flex-1 bg-[#F9FAFB] text-[#666666] py-3.5 rounded-[14px] hover:bg-[#F3F4F6] hover:text-[#6B7280] transition-all font-bold border border-[#E5E7EB]"
              >
                السابق
              </button>
            )}
            {currentStep < 4 ? (
              <button
                onClick={handleNext}
                disabled={!isStepValid(currentStep)}
                className={`flex-1 py-3.5 rounded-[14px] transition-all font-bold ${
                  isStepValid(currentStep)
                    ? 'bg-[#6B7280] text-white hover:bg-[#374151]'
                    : 'bg-[#F9FAFB] text-[#CCCCCC] cursor-not-allowed border border-[#E5E7EB]'
                }`}
                style={isStepValid(currentStep) ? { boxShadow: '0 4px 16px rgba(107, 114, 128, 0.2)' } : {}}
              >
                التالي
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex-1 bg-[#10B981] text-white py-3.5 rounded-[14px] hover:bg-[#059669] transition-all font-bold"
                style={{ boxShadow: '0 4px 16px rgba(16, 185, 129, 0.2)' }}
              >
                تأكيد الحجز
              </button>
            )}
          </div>
        </div>

        {/* Price Preview */}
        {currentStep < 4 && (
          <div className="mt-4 bg-[#D1FAE5] rounded-[16px] p-5 flex items-center justify-between border border-[#10B981]/20">
            <span className="text-[#10B981] font-bold">التكلفة المتوقعة:</span>
            <span className="text-3xl text-[#10B981] font-bold">{formData.price} ر.س</span>
          </div>
        )}
      </div>
    </div>
  );
}