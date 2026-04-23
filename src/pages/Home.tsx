import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Activity, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HomePageProps {
  onStart: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ onStart }) => {
  return (
    <div className="py-6 flex flex-col gap-8">
      {/* Hero Section */}
      <section className="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden mb-6 shadow-xl shadow-blue-100"
        >
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/8628d428-0c44-4380-abca-33c751ca4792/hero-image-ed20ca27-1775657263849.webp" 
            alt="MediGuide AI" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold tracking-tight text-slate-900 mb-3"
        >
          Your Personal <span className="text-blue-600">Health Guide</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-600 leading-relaxed px-4"
        >
          Instant symptom guidance, document summaries, and safety advice powered by AI. 
          Always free, always private.
        </motion.p>
      </section>

      {/* Action Area */}
      <section className="px-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Button 
            onClick={onStart}
            className="w-full h-14 text-lg rounded-2xl bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-[0.98]"
          >
            Start Symptom Check <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 gap-4">
        {[
          {
            icon: Activity,
            title: "Symptom Checker",
            desc: "Get initial guidance on your health concerns in seconds.",
            color: "bg-green-50 text-green-600"
          },
          {
            icon: Shield,
            title: "Safety Alerts",
            desc: "Identifies emergency signs that require immediate medical care.",
            color: "bg-blue-50 text-blue-600"
          },
          {
            icon: Clock,
            title: "24/7 Availability",
            desc: "Available anytime you need basic health information.",
            color: "bg-purple-50 text-purple-600"
          }
        ].map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + (idx * 0.1) }}
            className="flex items-start gap-4 p-4 rounded-2xl border border-slate-100 hover:border-blue-100 transition-colors bg-white shadow-sm"
          >
            <div className={`p-3 rounded-xl ${feature.color}`}>
              <feature.icon size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">{feature.title}</h3>
              <p className="text-sm text-slate-500 leading-snug">{feature.desc}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Bottom Disclaimer */}
      <section className="mt-4 px-4 py-6 rounded-2xl bg-slate-50 border border-slate-100">
        <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2 mb-2 uppercase tracking-wide">
          <Shield className="w-4 h-4 text-slate-400" /> Medical Disclaimer
        </h4>
        <p className="text-xs text-slate-500 leading-relaxed">
          MediGuide AI is for informational purposes only. It is NOT a diagnostic tool. 
          Do not use it to replace professional medical advice, diagnosis, or treatment. 
          Always consult a qualified healthcare provider for any health-related questions.
        </p>
      </section>
    </div>
  );
};

export default HomePage;