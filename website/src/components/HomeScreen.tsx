import { motion } from 'motion/react';
import { Screen } from '../App';
import logo from 'figma:asset/713e10d579f66f57491ba40e5f98bb31b50ee294.png';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Hero Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1657071790452-be73e1a82421?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBzdGVhbSUyMGNsZWFuaW5nJTIwdmFwb3J8ZW58MXx8fHwxNzc0NDY4NzAyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="غسيل السيارات بالبخار"
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0E1A]/70 via-[#0A0E1A]/50 to-[#0A0E1A]"></div>
      </div>

      {/* Floating Steam Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="steam-particle absolute w-20 h-20 rounded-full bg-white/5 blur-xl"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: '-100px',
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col pb-24">
        {/* Header */}
        <motion.header 
          className="px-6 pt-12 pb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="glass-card px-6 py-4 rounded-2xl inline-block">
            <img 
              src={logo} 
              alt="ZAHRA PEINTURE" 
              className="h-16 w-auto"
            />
            <p className="text-sm text-[#F5F5F0]/70 mt-2">غسيل السيارات بالبخار المتنقل</p>
          </div>
        </motion.header>

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 pb-32">
          <motion.div
            className="text-center max-w-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Main Headline */}
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Tajawal' }}>
              نظافة تلمع
              <br />
              <span className="text-[#06B6D4]">من العمق</span>
            </h2>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-[#F5F5F0]/80 mb-12 leading-relaxed">
              خدمة غسيل احترافية بالبخار الساخن
              <br />
              نأتي إليك أينما كنت
            </p>

            {/* CTA Button */}
            <motion.button
              onClick={() => onNavigate('services')}
              className="btn-primary text-white px-12 py-5 rounded-full text-xl font-bold inline-block mb-8"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              استكشف خدماتنا
            </motion.button>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 mt-12">
              <motion.div 
                className="glass-card p-4 rounded-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="text-3xl font-bold text-[#06B6D4] mb-2">100%</div>
                <div className="text-sm text-[#F5F5F0]/70">بخار نقي</div>
              </motion.div>
              
              <motion.div 
                className="glass-card p-4 rounded-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="text-3xl font-bold text-[#06B6D4] mb-2">30</div>
                <div className="text-sm text-[#F5F5F0]/70">دقيقة</div>
              </motion.div>
              
              <motion.div 
                className="glass-card p-4 rounded-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <div className="text-3xl font-bold text-[#06B6D4] mb-2">24/7</div>
                <div className="text-sm text-[#F5F5F0]/70">متاح دائماً</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}