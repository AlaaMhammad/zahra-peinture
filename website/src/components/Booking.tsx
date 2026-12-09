import { useState } from 'react';
import { motion } from 'motion/react';
import { User, BookingData } from '../App';

interface BookingProps {
  onBack: () => void;
  onSubmit: (booking: Omit<BookingData, 'id' | 'status'>) => void;
  user: User | null;
}

export function Booking({ onBack, onSubmit, user }: BookingProps) {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    service: 'غسيل خارجي بالبخار',
    date: '',
    time: '10:00',
    location: '',
    notes: ''
  });

  const services = [
    { value: 'غسيل خارجي بالبخار', price: 150 },
    { value: 'غسيل داخلي بالبخار', price: 200 },
    { value: 'تلميع السيارة بالكامل', price: 350 }
  ];

  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '12:00', 
    '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'
  ];

  const selectedService = services.find(s => s.value === formData.service);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      service: formData.service,
      date: formData.date,
      time: formData.time,
      location: formData.location,
      price: selectedService?.price || 0
    });
  };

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
            <h1 className="text-2xl font-bold" style={{ fontFamily: 'Tajawal' }}>احجز خدمتك</h1>
            <p className="text-sm text-[#F5F5F0]/60">املأ البيانات للحجز</p>
          </div>
        </div>
      </div>

      {/* Booking Form */}
      <motion.div
        className="px-6 py-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-3 text-[#F5F5F0]/80">الاسم الكامل</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full glass-card px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-[#06B6D4] focus:outline-none transition-colors text-[#F5F5F0]"
              placeholder="أدخل اسمك"
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium mb-3 text-[#F5F5F0]/80">رقم الهاتف</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full glass-card px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-[#06B6D4] focus:outline-none transition-colors text-[#F5F5F0]"
              placeholder="+966 50 123 4567"
              required
              dir="ltr"
            />
          </div>

          {/* Service Selection */}
          <div>
            <label className="block text-sm font-medium mb-3 text-[#F5F5F0]/80">نوع الخدمة</label>
            <div className="space-y-3">
              {services.map((service) => (
                <label
                  key={service.value}
                  className={`block glass-card p-4 rounded-xl cursor-pointer transition-all ${
                    formData.service === service.value
                      ? 'border-2 border-[#06B6D4] bg-[#06B6D4]/10'
                      : 'border border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="service"
                        value={service.value}
                        checked={formData.service === service.value}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-5 h-5"
                      />
                      <span className="font-medium">{service.value}</span>
                    </div>
                    <span className="text-[#06B6D4] font-bold">{service.price} ريال</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium mb-3 text-[#F5F5F0]/80">التاريخ</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              min={new Date().toISOString().split('T')[0]}
              className="w-full glass-card px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-[#06B6D4] focus:outline-none transition-colors text-[#F5F5F0]"
              required
            />
          </div>

          {/* Time */}
          <div>
            <label className="block text-sm font-medium mb-3 text-[#F5F5F0]/80">الوقت المفضل</label>
            <select
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full glass-card px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-[#06B6D4] focus:outline-none transition-colors text-[#F5F5F0]"
              required
            >
              {timeSlots.map((time) => (
                <option key={time} value={time} className="bg-[#0A0E1A]">
                  {time}
                </option>
              ))}
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium mb-3 text-[#F5F5F0]/80">الموقع</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full glass-card px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-[#06B6D4] focus:outline-none transition-colors text-[#F5F5F0]"
              placeholder="الرياض، حي العليا، شارع..."
              required
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium mb-3 text-[#F5F5F0]/80">ملاحظات إضافية (اختياري)</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={4}
              className="w-full glass-card px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-[#06B6D4] focus:outline-none transition-colors text-[#F5F5F0] resize-none"
              placeholder="أي تفاصيل إضافية تود إضافتها..."
            />
          </div>

          {/* Price Summary */}
          {selectedService && (
            <div className="glass-card p-6 rounded-xl border-2 border-[#06B6D4]/30 bg-[#06B6D4]/5">
              <div className="flex items-center justify-between">
                <span className="text-lg font-medium">إجمالي المبلغ</span>
                <span className="text-3xl font-bold text-[#06B6D4]">{selectedService.price} ريال</span>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full btn-primary text-white py-5 rounded-xl font-bold text-lg"
          >
            تأكيد الحجز
          </button>
        </form>
      </motion.div>
    </div>
  );
}