import React from "react";
import { ShieldCheck, Eye, Lock, FileText } from "lucide-react";

const PrivacyPage: React.FC = () => {
  return (
    <div className="py-6 flex flex-col gap-6">
      <header className="text-center space-y-2">
        <div className="inline-flex p-4 bg-green-50 rounded-full mb-2">
          <ShieldCheck className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Privacy & Consent</h2>
        <p className="text-slate-500 text-sm">How we protect your health data</p>
      </header>

      <div className="space-y-6">
        <section className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Lock size={18} className="text-blue-600" />
            </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-wider">Data Encryption</h3>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Your chat history and uploaded documents are encrypted and never shared with third parties for marketing purposes.
          </p>
        </section>

        <section className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-50 rounded-lg">
              <Eye size={18} className="text-purple-600" />
            </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-wider">Anonymization</h3>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            We use anonymized data to improve our AI guidance models, ensuring your personal identity is never attached to health queries.
          </p>
        </section>

        <section className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-amber-50 rounded-lg">
              <FileText size={18} className="text-amber-600" />
            </div>
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-wider">User Rights</h3>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            You can delete your chat history and profile data at any time from the Profile page. Once deleted, it cannot be recovered.
          </p>
        </section>

        <div className="px-4 py-6 bg-slate-50 rounded-3xl">
          <h4 className="font-bold text-slate-800 mb-2">Consent Notice</h4>
          <p className="text-[12px] text-slate-500 leading-relaxed">
            By using MediGuide AI, you acknowledge that you understand this platform does not provide medical diagnoses or prescriptions. You agree that the information provided is for educational purposes and that you will seek professional medical care for any serious symptoms or health concerns.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;