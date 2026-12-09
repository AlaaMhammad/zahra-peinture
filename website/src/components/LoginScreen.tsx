import { useState } from 'react';
import { User } from '../App';
import { Mail, Lock, Eye, EyeOff, ChevronLeft } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import profileImage from 'figma:asset/89e0f2c80d30da48af9394efc6ec95205993d790.png';
import logo from 'figma:asset/dfbdeeb87c34d065500a987abadec25d4f4d07d1.png';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if email ends with .shop
    if (!email.toLowerCase().endsWith('.shop')) {
      setError('البريد الإلكتروني يجب أن ينتهي بـ .shop');
      return;
    }
    
    setError('');
    const user: User = {
      name: 'عبد الله احمد',
      email: email,
      photoURL: profileImage
    };
    onLogin(user);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA]" dir="rtl">
      {/* Simple Header with Logo */}
      <div className="py-8 px-5 bg-white">
        <div className="max-w-md mx-auto text-center">
          {/* Logo */}
          <div className="inline-flex w-20 h-20 rounded-[20px] bg-white items-center justify-center mb-4"
            style={{ boxShadow: '0 4px 16px rgba(249, 115, 22, 0.15)' }}
          >
            <img src={logo} alt="CENTRE DHEMISRAA" className="w-14 h-14 object-contain" />
          </div>
          
          {/* App Name */}
          <h1 className="text-[#1A1A1A] text-2xl font-bold" style={{ letterSpacing: '-0.02em' }}>
            CENTRE DHEMISRAA
          </h1>
        </div>
      </div>

      {/* Login Form */}
      <div className="flex justify-center px-5 py-8">
        <div className="w-full max-w-[440px]">
          <form onSubmit={handleSubmit} className="bg-white rounded-[28px] p-7 animate-scale-in" style={{ boxShadow: '0 8px 32px rgba(249, 115, 22, 0.12)' }}>
            <div className="text-center mb-7">
              <h2 className="text-[1.75rem] font-bold text-[#1A1A1A] mb-2">تسجيل الدخول</h2>
              <p className="text-sm text-[#666666] font-medium">
                مرحباً بك في خدمات صيانة المضخات
              </p>
            </div>

            <div className="space-y-5">
              {/* Email Input */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-[#1A1A1A]">البريد الإلكتروني</label>
                <div className="relative">
                  <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#F97316] w-5 h-5" strokeWidth={1.5} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-14 pr-12 pl-4 text-sm text-[#1A1A1A] font-medium rounded-[16px] border-2 border-[#FFF7ED] bg-[#FAFAFA] focus:outline-none focus:border-[#F97316] focus:bg-white transition-all"
                    placeholder="demo@centredhemisraa.shop"
                    dir="ltr"
                    required
                  />
                </div>
                {error && <p className="text-sm text-[#DC2626] font-medium">{error}</p>}
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-bold text-[#1A1A1A] mb-2">
                  كلمة المرور
                </label>
                <div className="relative">
                  <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#F97316] w-5 h-5" strokeWidth={1.5} />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pr-12 pl-12 py-4 border-2 border-[#FFF7ED] rounded-[16px] focus:outline-none focus:border-[#F97316] transition-all text-[#1A1A1A] font-medium bg-[#FAFAFA] focus:bg-white"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#666666] hover:text-[#F97316] transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" strokeWidth={1.5} />
                    ) : (
                      <Eye className="w-5 h-5" strokeWidth={1.5} />
                    )}
                  </button>
                </div>
              </div>

              {/* Forgot Password Link */}
              <div className="text-left">
                <button
                  type="button"
                  onClick={onForgotPassword}
                  className="text-sm font-bold text-[#F97316] hover:text-[#EA580C] transition-colors"
                >
                  نسيت كلمة المرور؟
                </button>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white py-4 rounded-[16px] font-bold hover:from-[#EA580C] hover:to-[#DC2626] transition-all"
                style={{ boxShadow: '0 6px 20px rgba(249, 115, 22, 0.35)' }}
              >
                دخول
              </button>

              {/* OR Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#FFF7ED]"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-[#999999] font-bold">أو</span>
                </div>
              </div>

              {/* Sign Up Button */}
              <button
                type="button"
                onClick={onSignUp}
                className="w-full bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] border-2 border-[#FFF7ED] text-[#F97316] py-4 rounded-[16px] font-bold hover:border-[#F97316] hover:from-[#FFEDD5] hover:to-[#FED7AA] transition-all flex items-center justify-center gap-2"
              >
                <span>إنشاء حساب جديد</span>
                <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
              </button>

              {/* Privacy & Terms Links */}
              <div className="flex items-center justify-center gap-4 mt-6 text-sm">
                <button
                  type="button"
                  onClick={onPrivacy}
                  className="text-[#999999] hover:text-[#F97316] transition-colors font-medium"
                >
                  سياسة الخصوصية
                </button>
                <span className="text-[#E5E5E5]">|</span>
                <button
                  type="button"
                  onClick={onTerms}
                  className="text-[#999999] hover:text-[#F97316] transition-colors font-medium"
                >
                  الشروط والأحكام
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}