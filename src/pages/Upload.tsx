import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, CheckCircle2, Loader2, X, FileSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";

const UploadPage: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setSummary(null);
    }
  };

  const handleUpload = () => {
    if (!file) return;

    setIsUploading(true);
    // Simulate AI processing
    setTimeout(() => {
      setIsUploading(false);
      setSummary(
        "Based on the document provided, this appears to be a standard prescription for a mild respiratory infection. Key instructions include completing the full course as directed by your physician. There are no immediate red flags identified, but you should discuss side effects like drowsiness with your pharmacist."
      );
      toast.success("Analysis complete");
    }, 2500);
  };

  const clear = () => {
    setFile(null);
    setSummary(null);
  };

  return (
    <div className="py-6 flex flex-col gap-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-slate-900">Upload Document</h2>
        <p className="text-slate-500 text-sm leading-relaxed">
          Upload your prescription or lab results for a simplified AI-powered summary.
        </p>
      </div>

      {!file ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative"
        >
          <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50/50 hover:bg-blue-50/30 hover:border-blue-200 transition-all cursor-pointer group">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <div className="p-4 bg-white rounded-2xl shadow-sm mb-4 group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-blue-500" />
              </div>
              <p className="mb-2 text-sm text-slate-700 font-semibold">Click to upload file</p>
              <p className="text-xs text-slate-400">PDF, JPG or PNG (max. 10MB)</p>
            </div>
            <input 
              type="file" 
              className="hidden" 
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
            />
          </label>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Card className="p-4 border-slate-100 shadow-md">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 rounded-xl">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-semibold text-slate-900 truncate">{file.name}</p>
                <p className="text-xs text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              {!isUploading && !summary && (
                <button onClick={clear} className="text-slate-400 hover:text-red-500">
                  <X size={20} />
                </button>
              )}
            </div>
            
            {!summary && (
              <Button 
                onClick={handleUpload}
                disabled={isUploading}
                className="w-full mt-4 rounded-xl bg-blue-600 hover:bg-blue-700"
              >
                {isUploading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...
                  </>
                ) : (
                  <>Analyze Document</>
                )}
              </Button>
            )}
          </Card>
        </motion.div>
      )}

      <AnimatePresence>
        {summary && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <Card className="p-6 border-green-100 bg-green-50/30 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <FileSearch size={80} className="text-green-600" />
              </div>
              <div className="flex items-center gap-2 mb-3 text-green-700">
                <CheckCircle2 size={20} />
                <h3 className="font-bold">Simple Summary</h3>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed relative z-10">
                {summary}
              </p>
            </Card>

            <div className="bg-amber-50 border border-amber-100 p-4 rounded-2xl">
              <p className="text-xs text-amber-800 font-medium">
                Note: This summary is generated by AI and may miss critical details. 
                Never adjust your medication dosage based solely on this summary. 
                Always follow the exact instructions provided by your doctor or pharmacist.
              </p>
            </div>

            <Button 
              variant="outline" 
              onClick={clear}
              className="w-full rounded-xl border-slate-200"
            >
              Upload Another
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Placeholder image for visual balance if nothing is uploaded */}
      {!file && (
        <div className="opacity-40 grayscale flex justify-center mt-4">
           <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/8628d428-0c44-4380-abca-33c751ca4792/document-summary-icon-d43fa94c-1775657266086.webp" 
            alt="Upload illustration" 
            className="w-32 h-32 object-contain"
          />
        </div>
      )}
    </div>
  );
};

export default UploadPage;