import { PrivacyPolicy } from './components/PrivacyPolicy';

if (typeof document !== 'undefined') {
  document.title = 'سياسة الخصوصية - ZAHRA PEINTURE';
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0E1A] text-[#F5F5F0]" dir="rtl">
      <div className="max-w-[470px] mx-auto relative min-h-screen">
        <PrivacyPolicy onBack={() => {}} />
      </div>
    </div>
  );
}
