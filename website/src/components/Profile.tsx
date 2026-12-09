import { useState } from 'react';
import { motion } from 'motion/react';
import { User, BookingData, Screen } from '../App';

interface ProfileProps {
  user: User;
  bookings: BookingData[];
  onBack: () => void;
  onUpdateUser: (user: User) => void;
  onLogout: () => void;
  onDeleteAccount: () => void;
  onNavigate: (screen: Screen) => void;
}

export function Profile({ user, bookings, onBack, onUpdateUser, onLogout, onDeleteAccount, onNavigate }: ProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email
  });

  const handleSave = () => {
    onUpdateUser({
      name: formData.name,
      email: formData.email
    });
    setIsEditing(false);
  };

  const handleDeleteConfirm = () => {
    setShowDeleteModal(false);
    onDeleteAccount();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'text-[#06B6D4]';
      case 'completed':
        return 'text-[#10B981]';
      case 'pending':
        return 'text-[#F59E0B]';
      default:
        return 'text-[#F5F5F0]/60';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'مؤكد';
      case 'completed':
        return 'مكتمل';
      case 'pending':
        return 'قيد الانتظار';
      default:
        return status;
    }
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
          <div className="flex-1">
            <h1 className="text-2xl font-bold" style={{ fontFamily: 'Tajawal' }}>حسابي</h1>
            <p className="text-sm text-[#F5F5F0]/60">معلوماتك وحجوزاتك</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-8 space-y-6">
        {/* User Info Card */}
        <motion.div
          className="glass-card rounded-3xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold" style={{ fontFamily: 'Tajawal' }}>
              المعلومات الشخصية
            </h2>
            <button
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              className="px-6 py-2 rounded-full bg-[#06B6D4]/20 hover:bg-[#06B6D4]/30 text-[#06B6D4] font-medium transition-colors"
            >
              {isEditing ? 'حفظ' : 'تعديل'}
            </button>
          </div>

          {isEditing ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-[#F5F5F0]/70 mb-2">الاسم</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full glass-card px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-[#06B6D4] focus:outline-none transition-colors text-[#F5F5F0]"
                />
              </div>
              <div>
                <label className="block text-sm text-[#F5F5F0]/70 mb-2">البريد الإلكتروني</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full glass-card px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-[#06B6D4] focus:outline-none transition-colors text-[#F5F5F0]"
                  dir="ltr"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#06B6D4]/20 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-[#06B6D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[#F5F5F0]/60">الاسم</p>
                  <p className="text-lg font-medium">{user.name}</p>
                </div>
              </div>

              {user.email && (
                <>
                  <div className="h-px bg-white/10"></div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#06B6D4]/20 flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[#06B6D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-[#F5F5F0]/60">البريد الإلكتروني</p>
                      <p className="text-lg font-medium" dir="ltr">{user.email}</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </motion.div>

        {/* Bookings History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h2 className="text-xl font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>
            حجوزاتي ({bookings.length})
          </h2>

          {bookings.length === 0 ? (
            <div className="glass-card rounded-3xl p-12 text-center">
              <div className="w-20 h-20 rounded-full bg-white/5 mx-auto mb-4 flex items-center justify-center">
                <svg className="w-10 h-10 text-[#F5F5F0]/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-[#F5F5F0]/60 mb-4">لا توجد حجوزات بعد</p>
              <p className="text-sm text-[#F5F5F0]/40">احجز خدمتك الأولى الآن</p>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking, index) => (
                <motion.div
                  key={booking.id}
                  className="glass-card rounded-2xl p-6"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-1">{booking.service}</h3>
                      <p className="text-sm text-[#F5F5F0]/60">{booking.location}</p>
                    </div>
                    <div className={`px-4 py-1 rounded-full glass-card text-sm font-medium ${getStatusColor(booking.status)}`}>
                      {getStatusText(booking.status)}
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-sm text-[#F5F5F0]/70">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span>{new Date(booking.date).toLocaleDateString('ar-SA')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{booking.time}</span>
                    </div>
                    <div className="flex items-center gap-2 mr-auto">
                      <span className="font-bold text-[#06B6D4]">{booking.price} ريال</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Stats */}
        <motion.div
          className="glass-card rounded-3xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="font-bold mb-4">إحصائيات</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-3xl font-bold text-[#06B6D4] mb-1">{bookings.length}</div>
              <div className="text-xs text-[#F5F5F0]/60">إجمالي الحجوزات</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#10B981] mb-1">
                {bookings.filter(b => b.status === 'completed').length}
              </div>
              <div className="text-xs text-[#F5F5F0]/60">مكتملة</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#F59E0B] mb-1">
                {bookings.filter(b => b.status === 'pending' || b.status === 'confirmed').length}
              </div>
              <div className="text-xs text-[#F5F5F0]/60">قادمة</div>
            </div>
          </div>
        </motion.div>

        {/* Settings & Actions */}
        <motion.div
          className="space-y-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="font-bold mb-4" style={{ fontFamily: 'Tajawal' }}>الإعدادات والمساعدة</h3>

          {/* Privacy Policy */}
          <button
            onClick={() => onNavigate('privacy-policy')}
            className="w-full glass-card rounded-2xl p-4 hover:border-[#06B6D4]/50 border border-white/10 transition-all flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#06B6D4]/20 flex items-center justify-center group-hover:bg-[#06B6D4]/30 transition-colors">
                <svg className="w-6 h-6 text-[#06B6D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="font-medium">سياسة الخصوصية</span>
            </div>
            <svg className="w-5 h-5 text-[#F5F5F0]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Terms & Conditions */}
          <button
            onClick={() => onNavigate('terms-conditions')}
            className="w-full glass-card rounded-2xl p-4 hover:border-[#06B6D4]/50 border border-white/10 transition-all flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#06B6D4]/20 flex items-center justify-center group-hover:bg-[#06B6D4]/30 transition-colors">
                <svg className="w-6 h-6 text-[#06B6D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <span className="font-medium">الشروط والأحكام</span>
            </div>
            <svg className="w-5 h-5 text-[#F5F5F0]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Support */}
          <button
            onClick={() => onNavigate('support')}
            className="w-full glass-card rounded-2xl p-4 hover:border-[#06B6D4]/50 border border-white/10 transition-all flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#06B6D4]/20 flex items-center justify-center group-hover:bg-[#06B6D4]/30 transition-colors">
                <svg className="w-6 h-6 text-[#06B6D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <span className="font-medium">المساعدة والدعم</span>
            </div>
            <svg className="w-5 h-5 text-[#F5F5F0]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </motion.div>

        {/* Logout & Delete Account */}
        <motion.div
          className="space-y-3 pt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          {/* Logout Button */}
          <button
            onClick={onLogout}
            className="w-full glass-card rounded-2xl px-6 py-4 border border-white/10 hover:border-[#06B6D4]/50 transition-all flex items-center justify-center gap-3 group"
          >
            <svg className="w-6 h-6 text-[#06B6D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span className="font-bold text-[#06B6D4]">تسجيل الخروج</span>
          </button>

          {/* Delete Account Button */}
          <button
            onClick={() => setShowDeleteModal(true)}
            className="w-full glass-card rounded-2xl px-6 py-4 border border-red-500/30 hover:border-red-500/50 hover:bg-red-500/10 transition-all flex items-center justify-center gap-3 group"
          >
            <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span className="font-bold text-red-400">حذف الحساب</span>
          </button>
        </motion.div>
      </div>

      {/* Delete Account Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowDeleteModal(false)}></div>
          <motion.div
            className="relative glass-card rounded-3xl p-8 max-w-md w-full"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-red-500/20 mx-auto mb-6 flex items-center justify-center">
                <svg className="w-10 h-10 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Tajawal' }}>تحذير</h3>
              <p className="text-[#F5F5F0]/70 mb-6 leading-relaxed">
                هل أنت متأكد من أنك تريد حذف حسابك؟
                <br />
                سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي.
                <br />
                <span className="text-red-400 font-medium">هذا الإجراء لا يمكن التراجع عنه</span>
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 glass-card px-6 py-4 rounded-xl border border-white/10 hover:border-[#06B6D4]/50 text-[#F5F5F0] font-medium transition-all"
                >
                  إلغاء
                </button>
                <button
                  onClick={handleDeleteConfirm}
                  className="flex-1 bg-red-500 hover:bg-red-600 px-6 py-4 rounded-xl text-white font-bold transition-colors"
                >
                  حذف الحساب
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}