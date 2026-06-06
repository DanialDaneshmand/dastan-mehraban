import { useRef } from "react";
import SignatureCanvas from "react-signature-canvas";


interface SignatureFieldProps {
  title: string;
  role: string;
  savedSignature?: string |null; // آدرس عکس از سرور یا Base64
  canSign: boolean; // آیا کاربر فعلی اجازه امضا دارد؟
  onSave?: (signature: string) => void;
  colorClass: string; // برای رنگ‌بندی (آبی، نارنجی، سبز)
}

const SignatureField = ({
  title,
  role,
  savedSignature,
  canSign,
  colorClass,
}: SignatureFieldProps) => {
  const sigCanvas = useRef<any>(null);

  return (
    <div className={`border ${colorClass} rounded-lg p-3 shadow-sm`}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-bold text-slate-600">{title}</span>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg h-24 relative overflow-hidden flex items-center justify-center">
        {/* اگر امضا از قبل وجود داشت، فقط عکس را نشان بده */}
        {savedSignature ? (
          <img
            src="data:image/png;base64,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"
            alt={`امضای ${title}`}
            className="h-full object-contain"
          />
        ) : canSign ? (
          <SignatureCanvas
            ref={sigCanvas}
            penColor="black"
            canvasProps={{ className: "w-full h-full" }}
            onEnd={() => {
              // اینجا می‌توانی در لحظه امضا را در استیت فرم ذخیره کنی
              const dataUrl = sigCanvas.current.toDataURL();
              
            }}
          />
        ) : (
          <div className="text-gray-300 text-[10px] flex flex-col items-center">
            <span>در انتظار تایید...</span>
          </div>
        )}
      </div>

      <div className="flex justify-between items-center mt-2 px-1">
        <span className="text-[10px] text-gray-400">{role}</span>
        {/* نمایش تاریخ در صورت وجود */}
        <span className="text-[10px] text-gray-400 italic">1402/xx/xx</span>
      </div>
    </div>
  );
};

export default SignatureField;
