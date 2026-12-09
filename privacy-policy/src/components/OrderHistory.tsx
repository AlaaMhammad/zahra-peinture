import { useState, useMemo } from 'react';
import { Calendar, Clock, ChevronRight, Filter, X, Wrench, AlertTriangle, Settings, Search, Package, MapPin, CheckCircle2, RotateCcw } from 'lucide-react';
import { Order } from '../App';
import logo from 'figma:asset/dfbdeeb87c34d065500a987abadec25d4f4d07d1.png';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showFilter, setShowFilter] = useState(false);

  const getServiceIcon = (serviceType: string) => {
    switch (serviceType) {
      case 'periodic-maintenance':
        return <Wrench className="w-6 h-6" strokeWidth={1.5} />;
      case 'emergency-repair':
        return <AlertTriangle className="w-6 h-6" strokeWidth={1.5} />;
      case 'new-installation':
        return <Settings className="w-6 h-6" strokeWidth={1.5} />;
      case 'inspection-diagnosis':
        return <Search className="w-6 h-6" strokeWidth={1.5} />;
      case 'parts-replacement':
        return <Package className="w-6 h-6" strokeWidth={1.5} />;
      default:
        return <Wrench className="w-6 h-6" strokeWidth={1.5} />;
    }
  };

  const getServiceName = (serviceType: string) => {
    switch (serviceType) {
      case 'periodic-maintenance':
        return 'صيانة دورية';
      case 'emergency-repair':
        return 'إصلاح طارئ';
      case 'new-installation':
        return 'تركيب مضخة جديدة';
      case 'inspection-diagnosis':
        return 'فحص وتشخيص';
      case 'parts-replacement':
        return 'استبدال قطع الغيار';
      default:
        return 'صيانة دورية';
    }
  };

  const getServiceBg = (serviceType: string) => {
    switch (serviceType) {
      case 'periodic-maintenance':
        return 'bg-[#F3F4F6]';
      case 'emergency-repair':
        return 'bg-[#FEE2E2]';
      case 'new-installation':
        return 'bg-[#D1FAE5]';
      case 'inspection-diagnosis':
        return 'bg-[#DBEAFE]';
      case 'parts-replacement':
        return 'bg-[#FEF3C7]';
      default:
        return 'bg-[#F3F4F6]';
    }
  };

  const getServiceColor = (serviceType: string) => {
    switch (serviceType) {
      case 'periodic-maintenance':
        return 'text-[#6B7280]';
      case 'emergency-repair':
        return 'text-[#DC2626]';
      case 'new-installation':
        return 'text-[#10B981]';
      case 'inspection-diagnosis':
        return 'text-[#3B82F6]';
      case 'parts-replacement':
        return 'text-[#F59E0B]';
      default:
        return 'text-[#6B7280]';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FEF3C7] border border-[#F59E0B]/20">
            <div className="w-2 h-2 rounded-full bg-[#F59E0B]"></div>
            <span className="text-xs font-bold text-[#92400E]">قيد الانتظار</span>
          </div>
        );
      case 'in-progress':
        return (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#DBEAFE] border border-[#3B82F6]/20">
            <div className="w-2 h-2 rounded-full bg-[#3B82F6]"></div>
            <span className="text-xs font-bold text-[#1E40AF]">قيد التنفيذ</span>
          </div>
        );
      case 'completed':
        return (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#D1FAE5] border border-[#10B981]/20">
            <div className="w-2 h-2 rounded-full bg-[#10B981]"></div>
            <span className="text-xs font-bold text-[#065F46]">مكتملة</span>
          </div>
        );
      case 'cancelled':
        return (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FEE2E2] border border-[#DC2626]/20">
            <div className="w-2 h-2 rounded-full bg-[#DC2626]"></div>
            <span className="text-xs font-bold text-[#991B1B]">ملغية</span>
          </div>
        );
    }
  };

  const filteredOrders = useMemo(() => {
    if (filterStatus === 'all') return orders;
    return orders.filter(order => order.status === filterStatus);
  }, [orders, filterStatus]);

  const sortedOrders = useMemo(() => {
    return [...filteredOrders].sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return dateB - dateA;
    });
  }, [filteredOrders]);

  return (
    <div className="min-h-screen bg-white pb-24" dir="rtl">
      {/* Header with Image Banner */}
      <div className="relative h-[280px] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1626136922706-ab815cd3c8dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMHB1bXAlMjBtYWludGVuYW5jZSUyMHNlcnZpY2UlMjBoaXN0b3J5fGVufDF8fHx8MTc3MzIzMjE3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="سجل الخدمات"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/70 via-[#1A1A1A]/60 to-[#1A1A1A]/80"></div>
        </div>
        
        <div className="relative h-full max-w-md mx-auto px-5 flex flex-col justify-between py-6">
          <div className="w-16 h-16 bg-white/95 rounded-[20px] flex items-center justify-center" style={{ boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)' }}>
            <img src={logo} alt="CENTRE DHEMISRAA" className="w-12 h-12 object-contain" />
          </div>

          <div>
            <h1 className="text-white text-3xl font-bold mb-2">سجل الخدمات</h1>
            <p className="text-white/90 text-base font-medium">
              جميع طلبات الصيانة والإصلاح
            </p>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="max-w-md mx-auto px-5 -mt-6 mb-6 relative z-10">
        <div className="corporate-card p-4">
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="w-full flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-[#6B7280]" strokeWidth={1.5} />
              <span className="text-base font-bold text-[#1A1A1A]">تصفية حسب الحالة</span>
            </div>
            <ChevronRight 
              className={`w-5 h-5 text-[#6B7280] transition-transform ${showFilter ? 'rotate-90' : ''}`}
              strokeWidth={1.5}
            />
          </button>

          {showFilter && (
            <div className="mt-4 pt-4 border-t border-[#E5E7EB]">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setFilterStatus('all')}
                  className={`p-3 rounded-[12px] border-2 transition-all text-sm font-bold ${
                    filterStatus === 'all'
                      ? 'border-[#6B7280] bg-[#F3F4F6] text-[#6B7280]'
                      : 'border-[#E5E7EB] text-[#666666]'
                  }`}
                >
                  الكل ({orders.length})
                </button>
                <button
                  onClick={() => setFilterStatus('pending')}
                  className={`p-3 rounded-[12px] border-2 transition-all text-sm font-bold ${
                    filterStatus === 'pending'
                      ? 'border-[#F59E0B] bg-[#FEF3C7] text-[#92400E]'
                      : 'border-[#E5E7EB] text-[#666666]'
                  }`}
                >
                  قيد الانتظار ({orders.filter(o => o.status === 'pending').length})
                </button>
                <button
                  onClick={() => setFilterStatus('in-progress')}
                  className={`p-3 rounded-[12px] border-2 transition-all text-sm font-bold ${
                    filterStatus === 'in-progress'
                      ? 'border-[#3B82F6] bg-[#DBEAFE] text-[#1E40AF]'
                      : 'border-[#E5E7EB] text-[#666666]'
                  }`}
                >
                  قيد التنفيذ ({orders.filter(o => o.status === 'in-progress').length})
                </button>
                <button
                  onClick={() => setFilterStatus('completed')}
                  className={`p-3 rounded-[12px] border-2 transition-all text-sm font-bold ${
                    filterStatus === 'completed'
                      ? 'border-[#10B981] bg-[#D1FAE5] text-[#065F46]'
                      : 'border-[#E5E7EB] text-[#666666]'
                  }`}
                >
                  مكتملة ({orders.filter(o => o.status === 'completed').length})
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Orders List */}
      <div className="max-w-md mx-auto px-5">
        {sortedOrders.length === 0 ? (
          <div className="corporate-card p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-[#F3F4F6] flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-10 h-10 text-[#9CA3AF]" strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">
              لا توجد طلبات
            </h3>
            <p className="text-[#666666] text-sm font-medium">
              {filterStatus === 'all' 
                ? 'لم تقم بحجز أي خدمات بعد'
                : 'لا توجد طلبات بهذه الحالة'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedOrders.map((order, index) => (
              <div
                key={order.id}
                className="corporate-card p-5 hover:border-[#6B7280] transition-all animate-scale-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3 flex-1">
                    <div 
                      className={`w-12 h-12 rounded-[14px] flex items-center justify-center ${getServiceBg(order.serviceType)}`}
                    >
                      <div className={getServiceColor(order.serviceType)}>
                        {getServiceIcon(order.serviceType)}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base font-bold text-[#1A1A1A] mb-1">
                        {getServiceName(order.serviceType)}
                      </h3>
                      <p className="text-sm text-[#666666] font-medium">
                        #{order.id.slice(-6)}
                      </p>
                    </div>
                  </div>
                  {getStatusBadge(order.status)}
                </div>

                {/* Details */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-[#9CA3AF]" strokeWidth={1.5} />
                    <span className="text-sm text-[#666666] font-medium">
                      {new Date(order.date).toLocaleDateString('ar-SA', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-[#9CA3AF]" strokeWidth={1.5} />
                    <span className="text-sm text-[#666666] font-medium">
                      {order.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-[#9CA3AF]" strokeWidth={1.5} />
                    <span className="text-sm text-[#666666] font-medium line-clamp-1">
                      {order.address}
                    </span>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
                  <div>
                    <p className="text-xs text-[#9CA3AF] font-medium mb-1">الإجمالي</p>
                    <p className="text-lg font-bold text-[#10B981]">{order.price} ر.س</p>
                  </div>
                  {order.status === 'completed' && (
                    <button
                      onClick={() => onReorder(order)}
                      className="flex items-center gap-2 px-4 py-2.5 bg-[#F3F4F6] hover:bg-[#E5E7EB] rounded-[12px] transition-all"
                    >
                      <RotateCcw className="w-4 h-4 text-[#6B7280]" strokeWidth={1.5} />
                      <span className="text-sm font-bold text-[#6B7280]">إعادة الطلب</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}