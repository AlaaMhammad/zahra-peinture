import { useState } from 'react';
import { motion } from 'motion/react';
import { User } from '../App';
import logo from 'figma:asset/713e10d579f66f57491ba40e5f98bb31b50ee294.png';

interface LoginProps {
  onLogin: (user: { name: string; email: string }) => void;
  onNavigateSignUp: () => void;
  onNavigateForgotPassword: () => void;
  onBackToWebsite?: () => void;
}

export function Login({ onLogin, onNavigateSignUp, onNavigateForgotPassword, onBackToWebsite }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({ name: 'امينة العواد', email: 'demo@zahrapeinture.shop' });
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjB3YXNoJTIwbHV4dXJ5fGVufDF8fHx8MTc3NDQ2ODcwMnww&ixlib=rb-4.1.0&q=80&w=1080"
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
        {/* Back to Website Button */}
        {onBackToWebsite && (
          <motion.div
            className="w-full max-w-md mb-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <button
              onClick={onBackToWebsite}
              className="flex items-center gap-2 text-[#F5F5F0]/70 hover:text-[#06B6D4] transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>العودة للموقع</span>
            </button>
          </motion.div>
        )}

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
            <p className="text-lg text-[#F5F5F0]/70">غسيل السيارات بالبخار المتنقل</p>
          </div>

          {/* Login Form */}
          <div className="glass-card rounded-3xl p-8 mb-6">
            <h2 className="text-2xl font-bold mb-6 text-center" style={{ fontFamily: 'Tajawal' }}>
              تسجيل الدخول
            </h2>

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
                />
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-sm font-medium mb-3 text-[#F5F5F0]/80">
                  كلمة المرور
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full glass-card px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-[#06B6D4] focus:outline-none transition-colors text-[#F5F5F0]"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#F5F5F0]/60 hover:text-[#06B6D4] transition-colors"
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Forgot Password Link */}
              <div className="text-left">
                <button
                  type="button"
                  onClick={onNavigateForgotPassword}
                  className="text-sm text-[#06B6D4] hover:text-[#06B6D4]/80 transition-colors"
                >
                  نسيت كلمة المرور؟
                </button>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="w-full btn-primary text-white py-5 rounded-xl font-bold text-lg"
              >
                تسجيل الدخول
              </button>
            </form>
          </div>

          {/* Sign Up Link */}
          <div className="text-center">
            <p className="text-[#F5F5F0]/70">
              ليس لديك حساب؟{' '}
              <button
                onClick={onNavigateSignUp}
                className="text-[#06B6D4] hover:text-[#06B6D4]/80 transition-colors font-bold"
              >
                إنشاء حساب جديد
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}