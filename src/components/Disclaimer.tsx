import React from "react";
import { AlertCircle } from "lucide-react";

const Disclaimer: React.FC = () => {
  return (
    <div className="bg-blue-50 border-b border-blue-100 py-2 px-4 sticky top-0 z-[60]">
      <div className="max-w-md mx-auto flex items-start gap-2">
        <AlertCircle size={14} className="text-blue-600 mt-0.5 shrink-0" />
        <p className="text-[11px] leading-tight text-blue-700 font-medium">
          MediGuide AI provides general guidance only. Not a medical diagnosis. 
          If you have a life-threatening emergency, call emergency services immediately.
        </p>
      </div>
    </div>
  );
};

export default Disclaimer;