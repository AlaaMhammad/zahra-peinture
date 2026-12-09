import { ServiceType } from '../App';
import { Wrench, AlertTriangle, Settings, Search, Package } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      type: 'periodic-maintenance' as ServiceType,
      name: 'صيانة دورية',
      description: 'فحص وصيانة منتظمة للمضخات',
      icon: Wrench,
      color: '#F97316',
      lightColor: '#FFF7ED',
      image: 'https://images.unsplash.com/photo-1622947650084-0343deb166e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMHB1bXAlMjBtYWludGVuYW5jZSUyMHRvb2xzfGVufDF8fHx8MTc3MzIyMzI1Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      price: 'من 150 ر.س'
    },
    {
      type: 'emergency-repair' as ServiceType,
      name: 'إصلاح طارئ',
      description: 'إصلاح الأعطال العاجلة على مدار الساعة',
      icon: AlertTriangle,
      color: '#EF4444',
      lightColor: '#FEE2E2',
      image: 'https://images.unsplash.com/photo-1599463698367-11cb72775b67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbHVtYmVyJTIwZml4aW5nJTIwd2F0ZXIlMjBwdW1wfGVufDF8fHx8MTc3MzIyMzI1Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      price: 'من 300 ر.س'
    },
    {
      type: 'new-installation' as ServiceType,
      name: 'تركيب مضخة جديدة',
      description: 'تركيب وتشغيل مضخات حديثة',
      icon: Settings,
      color: '#EA580C',
      lightColor: '#FFEDD5',
      image: 'https://images.unsplash.com/photo-1712640379137-6d2532f887a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwd2F0ZXIlMjBwdW1wJTIwaW5zdGFsbGF0aW9ufGVufDF8fHx8MTc3MzIyMzI1Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      price: 'من 500 ر.س'
    },
    {
      type: 'inspection-diagnosis' as ServiceType,
      name: 'فحص وتشخيص',
      description: 'فحص شامل وتحديد الأعطال',
      icon: Search,
      color: '#F59E0B',
      lightColor: '#FEF3C7',
      image: 'https://images.unsplash.com/photo-1635221798248-8a3452ad07cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwbHVtYmluZyUyMHNlcnZpY2V8ZW58MXx8fHwxNzczMjIzMjUzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      price: 'من 100 ر.س'
    },
    {
      type: 'parts-replacement' as ServiceType,
      name: 'استبدال قطع الغيار',
      description: 'تبديل القطع التالفة بأصلية جديدة',
      icon: Package,
      color: '#FCD34D',
      lightColor: '#FEF9C3',
      image: 'https://images.unsplash.com/photo-1759692072150-166d6387c616?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRلciUyMHB1bXAlMjByZXBhaXIlMjBzZXJ2aWNlfGVufDF8fHx8MTc3MzIyMzI1MXww&ixlib=rb-4.1.0&q=80&w=1080',
      price: 'من 200 ر.س'
    }
  ];

  return (
    <div className="min-h-screen bg-white pb-24" dir="rtl">
      {/* Header */}
      <div className="relative h-[220px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#F97316] to-[#EA580C]"></div>
        <div className="absolute inset-0" style={{ opacity: 0.1, backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        
        <div className="relative h-full max-w-md mx-auto px-5 flex flex-col justify-center">
          <h1 className="text-white text-3xl font-bold mb-2">خدماتنا</h1>
          <p className="text-white/90 text-base font-medium">
            اختر الخدمة التي تناسب احتياجاتك
          </p>
        </div>
      </div>

      {/* Services List */}
      <div className="max-w-md mx-auto px-5 -mt-6 relative z-10">
        <div className="space-y-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <button
                key={service.type}
                onClick={() => onSelectService(service.type)}
                className="w-full corporate-card p-0 overflow-hidden hover:border-[#F97316] transition-all animate-scale-in group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex">
                  {/* Image Section */}
                  <div className="w-32 h-32 flex-shrink-0 relative overflow-hidden">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>
                    <div
                      className="absolute top-3 right-3 w-10 h-10 rounded-[12px] flex items-center justify-center"
                      style={{ backgroundColor: service.lightColor }}
                    >
                      <Icon 
                        className="w-5 h-5" 
                        style={{ color: service.color }}
                        strokeWidth={1.5}
                      />
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="flex-1 p-4 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-[#1A1A1A] mb-1">
                        {service.name}
                      </h3>
                      <p className="text-sm text-[#666666] font-medium mb-2">
                        {service.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span 
                        className="text-sm font-bold"
                        style={{ color: service.color }}
                      >
                        {service.price}
                      </span>
                      <div 
                        className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: service.lightColor }}
                      >
                        <svg 
                          width="16" 
                          height="16" 
                          viewBox="0 0 24 24" 
                          fill="none" 
                          stroke={service.color}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Info Card */}
        <div className="mt-6 p-5 bg-[#D1FAE5] border border-[#10B981]/20 rounded-[16px]">
          <h3 className="text-base font-bold text-[#065F46] mb-2">
            لماذا CENTRE DHEMISRAA؟
          </h3>
          <ul className="space-y-2 text-sm text-[#065F46] font-medium">
            <li className="flex items-start gap-2">
              <span className="text-[#10B981] mt-0.5">✓</span>
              <span>فنيون معتمدون وذوو خبرة عالية</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#10B981] mt-0.5">✓</span>
              <span>خدمة طوارئ على مدار الساعة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#10B981] mt-0.5">✓</span>
              <span>قطع غيار أصلية ومضمونة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#10B981] mt-0.5">✓</span>
              <span>أسعار تنافسية وضمان على الخدمة</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}