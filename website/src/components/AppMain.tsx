import { useState } from 'react';
import { HomeScreen } from './HomeScreen';
import { Services } from './Services';
import { Booking } from './Booking';
import { BeforeAfter } from './BeforeAfter';
import { Profile } from './Profile';
import { Contact } from './Contact';
import { Login } from './Login';
import { SignUp } from './SignUp';
import { ForgotPassword } from './ForgotPassword';
import { PrivacyPolicy } from './PrivacyPolicy';
import { TermsConditions } from './TermsConditions';
import { Support } from './Support';
import { useNavigate } from 'react-router';

export type Screen = 'home' | 'services' | 'booking' | 'before-after' | 'profile' | 'contact' | 'login' | 'signup' | 'forgot-password' | 'privacy-policy' | 'terms-conditions' | 'support';

export interface User {
  name: string;
  email: string;
}

export interface BookingData {
  id: string;
  service: string;
  date: string;
  time: string;
  location: string;
  status: 'pending' | 'confirmed' | 'completed';
  price: number;
}

if (typeof document !== 'undefined') {
  document.title = 'ZAHRA PEINTURE - غسيل السيارات بالبخار';
}

export function AppMain() {
  const navigate = useNavigate();
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<BookingData[]>([
    {
      id: '1',
      service: 'غسيل خارجي بالبخار',
      date: '2026-03-28',
      time: '10:00',
      location: 'الرياض، حي النخيل',
      status: 'confirmed',
      price: 150
    },
    {
      id: '2',
      service: 'تلميع السيارة بالكامل',
      date: '2026-03-20',
      time: '14:00',
      location: 'الرياض، حي العليا',
      status: 'completed',
      price: 350
    }
  ]);

  const handleBooking = (bookingData: Omit<BookingData, 'id' | 'status'>) => {
    const newBooking: BookingData = {
      ...bookingData,
      id: Date.now().toString(),
      status: 'pending'
    };
    setBookings([newBooking, ...bookings]);
    setCurrentScreen('profile');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
    setCurrentScreen('home');
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentScreen('login');
  };

  const handleDeleteAccount = () => {
    setUser(null);
    setBookings([]);
    setCurrentScreen('login');
  };

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-[#F5F5F0]" dir="rtl">
      <div className="max-w-[470px] mx-auto relative min-h-screen">
        {currentScreen === 'login' && (
          <Login 
            onLogin={handleLogin}
            onNavigateSignUp={() => setCurrentScreen('signup')}
            onNavigateForgotPassword={() => setCurrentScreen('forgot-password')}
            onBackToWebsite={() => navigate('/')}
          />
        )}

        {currentScreen === 'signup' && (
          <SignUp 
            onSignUp={handleSignUp}
            onNavigateLogin={() => setCurrentScreen('login')}
          />
        )}

        {currentScreen === 'forgot-password' && (
          <ForgotPassword 
            onBack={() => setCurrentScreen('login')}
          />
        )}

        {currentScreen === 'privacy-policy' && (
          <PrivacyPolicy 
            onBack={() => setCurrentScreen('profile')}
          />
        )}

        {currentScreen === 'terms-conditions' && (
          <TermsConditions 
            onBack={() => setCurrentScreen('profile')}
          />
        )}

        {currentScreen === 'support' && (
          <Support 
            onBack={() => setCurrentScreen('profile')}
          />
        )}

        {currentScreen === 'home' && user && (
          <HomeScreen 
            onNavigate={setCurrentScreen}
          />
        )}
        
        {currentScreen === 'services' && user && (
          <Services 
            onBack={() => setCurrentScreen('home')}
            onBookNow={(service) => setCurrentScreen('booking')}
          />
        )}
        
        {currentScreen === 'booking' && user && (
          <Booking 
            onBack={() => setCurrentScreen('services')}
            onSubmit={handleBooking}
            user={user}
          />
        )}
        
        {currentScreen === 'before-after' && user && (
          <BeforeAfter 
            onBack={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile 
            user={user}
            bookings={bookings}
            onBack={() => setCurrentScreen('home')}
            onUpdateUser={handleUpdateUser}
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onNavigate={setCurrentScreen}
          />
        )}
        
        {currentScreen === 'contact' && user && (
          <Contact 
            onBack={() => setCurrentScreen('home')}
          />
        )}

        {/* Floating Book Now Button - shown on all screens except booking and auth screens */}
        {user && currentScreen !== 'booking' && currentScreen !== 'login' && currentScreen !== 'signup' && currentScreen !== 'forgot-password' && (
          <button
            onClick={() => setCurrentScreen('booking')}
            className="fixed bottom-24 left-1/2 transform -translate-x-1/2 z-50 btn-primary text-white px-8 py-4 rounded-full font-bold text-lg whitespace-nowrap"
            style={{ maxWidth: 'calc(470px - 3rem)' }}
          >
            احجز الآن
          </button>
        )}
      </div>

      {/* Bottom Navigation - Fixed on all screens except auth screens */}
      {user && currentScreen !== 'login' && currentScreen !== 'signup' && currentScreen !== 'forgot-password' && (
        <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-[470px] glass-card border-t border-white/10 py-4 z-50">
          <div className="flex justify-around items-center px-6">
            <button 
              onClick={() => setCurrentScreen('home')}
              className={`flex flex-col items-center gap-2 transition-colors ${
                currentScreen === 'home' ? 'text-[#06B6D4]' : 'text-[#F5F5F0]/60 hover:text-[#06B6D4]'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                currentScreen === 'home' ? 'bg-[#06B6D4]/20' : 'bg-white/5'
              }`}>
                <div className="w-2 h-2 rounded-full bg-current"></div>
              </div>
              <span className="text-xs font-medium">الرئيسية</span>
            </button>
            
            <button 
              onClick={() => setCurrentScreen('before-after')}
              className={`flex flex-col items-center gap-2 transition-colors ${
                currentScreen === 'before-after' ? 'text-[#06B6D4]' : 'text-[#F5F5F0]/60 hover:text-[#06B6D4]'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                currentScreen === 'before-after' ? 'bg-[#06B6D4]/20' : 'bg-white/5'
              }`}>
                <div className="w-2 h-2 rounded-full bg-current"></div>
              </div>
              <span className="text-xs font-medium">النتائج</span>
            </button>
            
            <button 
              onClick={() => setCurrentScreen('profile')}
              className={`flex flex-col items-center gap-2 transition-colors ${
                currentScreen === 'profile' ? 'text-[#06B6D4]' : 'text-[#F5F5F0]/60 hover:text-[#06B6D4]'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                currentScreen === 'profile' ? 'bg-[#06B6D4]/20' : 'bg-white/5'
              }`}>
                <div className="w-2 h-2 rounded-full bg-current"></div>
              </div>
              <span className="text-xs font-medium">حسابي</span>
            </button>
            
            <button 
              onClick={() => setCurrentScreen('contact')}
              className={`flex flex-col items-center gap-2 transition-colors ${
                currentScreen === 'contact' ? 'text-[#06B6D4]' : 'text-[#F5F5F0]/60 hover:text-[#06B6D4]'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                currentScreen === 'contact' ? 'bg-[#06B6D4]/20' : 'bg-white/5'
              }`}>
                <div className="w-2 h-2 rounded-full bg-current"></div>
              </div>
              <span className="text-xs font-medium">اتصل بنا</span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
