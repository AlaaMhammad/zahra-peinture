import { useState } from 'react';
import { motion } from 'motion/react';
import logo from 'figma:asset/713e10d579f66f57491ba40e5f98bb31b50ee294.png';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      onBack();
    }, 3000);
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBjbGVhbmluZ3xlbnwxfHx8fDE3NzQ0Njg3MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="خلفية"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0E1A]/80 via-[#0A0E1A]/70 to-[#0A0E1A]"></div>
      </div>

      {/* Floating Steam Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="steam-particle absolute w-20 h-20 rounded-full bg-white/5 blur-xl"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: '-100px',
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Back Button */}
        <div className="absolute top-6 right-6">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>

        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Logo & Title */}
          <div className="text-center mb-12">
            <img 
              src={logo} 
              alt="ZAHRA PEINTURE" 
              className="h-20 w-auto mx-auto mb-4"
            />
            <p className="text-lg text-[#F5F5F0]/70">استعادة كلمة المرور</p>
          </div>

          {/* Forgot Password Form */}
          <div className="glass-card rounded-3xl p-8">
            {sent ? (
              <motion.div
                className="text-center py-8"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="w-20 h-20 rounded-full bg-[#06B6D4]/20 mx-auto mb-6 flex items-center justify-center">
                  <svg className="w-10 h-10 text-[#06B6D4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">تم إرسال رابط الاستعادة</h3>
                <p className="text-[#F5F5F0]/70">
                  تم إرسال رسالة إلى بريدك الإلكتروني
                  <br />
                  تحتوي على رابط لإعادة تعيين كلمة المرور
                </p>
              </motion.div>
            ) : (
              <>
                <h2 className="text-2xl font-bold mb-4 text-center" style={{ fontFamily: 'Tajawal' }}>
                  نسيت كلمة المرور؟
                </h2>
                <p className="text-center text-[#F5F5F0]/70 mb-8">
                  أدخل بريدك الإلكتروني وسنرسل لك رابط لإعادة تعيين كلمة المرور
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Email Input */}
                  <div>
                    <label className="block text-sm font-medium mb-3 text-[#F5F5F0]/80">
                      البريد الإلكتروني
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full glass-card px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-[#06B6D4] focus:outline-none transition-colors text-[#F5F5F0]"
                      placeholder="example@example.com"
                      required
                      dir="ltr"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full btn-primary text-white py-5 rounded-xl font-bold text-lg"
                  >
                    إرسال رابط الاستعادة
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Back to Login Link */}
          {!sent && (
            <div className="text-center mt-6">
              <button
                onClick={onBack}
                className="text-[#06B6D4] hover:text-[#06B6D4]/80 transition-colors font-medium"
              >
                العودة إلى تسجيل الدخول
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}