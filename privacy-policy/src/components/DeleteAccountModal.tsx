import { AlertTriangle, Trash2 } from 'lucide-react';

interface DeleteAccountModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteAccountModal({ isOpen, onConfirm, onCancel }: DeleteAccountModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" dir="rtl">
      <div className="bg-white rounded-[24px] max-w-sm w-full p-6 animate-scale-in" style={{ boxShadow: '0 8px 40px rgba(249, 115, 22, 0.2)' }}>
        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-gradient-to-br from-[#FEF2F2] to-[#FEE2E2] rounded-[18px] p-4" style={{ boxShadow: '0 4px 16px rgba(220, 38, 38, 0.15)' }}>
            <AlertTriangle className="w-12 h-12 text-[#DC2626]" strokeWidth={1.5} />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-[#1A1A1A] text-center mb-3 font-bold text-lg">تحذير: حذف الحساب</h2>

        {/* Message */}
        <p className="text-[#666666] text-center mb-6 leading-relaxed text-sm font-medium">
          هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء.
        </p>

        {/* Warning Box */}
        <div className="bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] rounded-[16px] p-4 mb-6" style={{ boxShadow: '0 2px 12px rgba(249, 115, 22, 0.1)' }}>
          <div className="flex items-center justify-center gap-2">
            <AlertTriangle className="w-5 h-5 text-[#F97316]" strokeWidth={1.5} />
            <p className="text-sm text-[#1A1A1A] font-bold">
              هذا الإجراء لا يمكن التراجع عنه
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 bg-[#FAFAFA] hover:bg-[#F5F5F5] text-[#1A1A1A] font-bold rounded-[14px] py-3 transition-all border-2 border-[#E5E5E5]"
          >
            إلغاء
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-gradient-to-r from-[#DC2626] to-[#B91C1C] hover:from-[#B91C1C] hover:to-[#991B1B] text-white font-bold rounded-[14px] py-3 transition-all flex items-center justify-center gap-2"
            style={{ boxShadow: '0 4px 16px rgba(220, 38, 38, 0.25)' }}
          >
            <Trash2 className="w-4 h-4" strokeWidth={1.5} />
            <span>حذف الحساب</span>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}
