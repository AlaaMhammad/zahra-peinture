import { useState } from 'react';
import { motion } from 'motion/react';
import { User } from '../App';
import logo from 'figma:asset/713e10d579f66f57491ba40e5f98bb31b50ee294.png';

interface SignUpProps {
  onSignUp: (user: User) => void;
  onNavigateLogin: () => void;
}

export function SignUp({ onSignUp, onNavigateLogin }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('كلمة المرور غير متطابقة');
      return;
    }

    if (formData.password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    // Mock sign up
    onSignUp({
      name: formData.name || 'امينة العواد',
      email: formData.email || 'demo@zahrapeinture.shop'
    });
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBkZXRhaWxpbmd8ZW58MXx8fHwxNzc0NDY4NzAyfDA&ixlib=rb-4.1.0&q=80&w=1080"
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
        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Logo & Title */}
          <div className="text-center mb-8">
            <img 
              src={logo} 
              alt="ZAHRA PEINTURE" 
              className="h-20 w-auto mx-auto mb-4"
            />
            <p className="text-lg text-[#F5F5F0]/70">إنشاء حساب جديد</p>
          </div>

          {/* Sign Up Form */}
          <div className="glass-card rounded-3xl p-8 mb-6">
            <h2 className="text-2xl font-bold mb-6 text-center" style={{ fontFamily: 'Tajawal' }}>
              التسجيل
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name Input */}
              <div>
                <label className="block text-sm font-medium mb-2 text-[#F5F5F0]/80">
                  الاسم الكامل
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full glass-card px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-[#06B6D4] focus:outline-none transition-colors text-[#F5F5F0]"
                  placeholder="أدخل اسمك الكامل"
                  required
                />
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-sm font-medium mb-2 text-[#F5F5F0]/80">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full glass-card px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-[#06B6D4] focus:outline-none transition-colors text-[#F5F5F0]"
                  placeholder="example@example.com"
                  dir="ltr"
                  required
                />
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-sm font-medium mb-2 text-[#F5F5F0]/80">
                  كلمة المرور
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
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

              {/* Confirm Password Input */}
              <div>
                <label className="block text-sm font-medium mb-2 text-[#F5F5F0]/80">
                  تأكيد كلمة المرور
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="w-full glass-card px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-[#06B6D4] focus:outline-none transition-colors text-[#F5F5F0]"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#F5F5F0]/60 hover:text-[#06B6D4] transition-colors"
                  >
                    {showConfirmPassword ? (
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

              {/* Error Message */}
              {error && (
                <div className="bg-red-500/20 border border-red-500/50 rounded-xl px-4 py-3 text-sm text-red-300">
                  {error}
                </div>
              )}

              {/* Sign Up Button */}
              <button
                type="submit"
                className="w-full btn-primary text-white py-5 rounded-xl font-bold text-lg mt-6"
              >
                إنشاء حساب
              </button>
            </form>
          </div>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-[#F5F5F0]/70">
              لديك حساب بالفعل؟{' '}
              <button
                onClick={onNavigateLogin}
                className="text-[#06B6D4] hover:text-[#06B6D4]/80 transition-colors font-bold"
              >
                تسجيل الدخول
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}