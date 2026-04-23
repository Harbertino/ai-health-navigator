import React, { useState } from "react";
import { motion } from "framer-motion";
import { User, Globe, MapPin, Calendar, Heart, Save, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

const ProfilePage: React.FC = () => {
  const [formData, setFormData] = useState({
    age: "25-34",
    gender: "Other",
    language: "English",
    location: ""
  });

  const handleSave = () => {
    toast.success("Profile updated successfully");
  };

  return (
    <div className="py-6 flex flex-col gap-8 pb-10">
      <header className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-3xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-100">
          <User size={32} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Your Profile</h2>
          <p className="text-slate-500 text-sm">Manage your health preferences</p>
        </div>
      </header>

      <section className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-slate-700">
              <Calendar size={16} className="text-slate-400" /> Age Bracket
            </Label>
            <Select value={formData.age} onValueChange={(v) => setFormData({...formData, age: v})}>
              <SelectTrigger className="rounded-xl border-slate-200">
                <SelectValue placeholder="Select age bracket" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="under-18">Under 18</SelectItem>
                <SelectItem value="18-24">18-24</SelectItem>
                <SelectItem value="25-34">25-34</SelectItem>
                <SelectItem value="35-44">35-44</SelectItem>
                <SelectItem value="45-54">45-54</SelectItem>
                <SelectItem value="55-plus">55+</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-slate-700">
              <Heart size={16} className="text-slate-400" /> Gender
            </Label>
            <Select value={formData.gender} onValueChange={(v) => setFormData({...formData, gender: v})}>
              <SelectTrigger className="rounded-xl border-slate-200">
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
                <SelectItem value="Non-binary">Non-binary</SelectItem>
                <SelectItem value="Other">Other / Prefer not to say</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-slate-700">
              <Globe size={16} className="text-slate-400" /> Preferred Language
            </Label>
            <Select value={formData.language} onValueChange={(v) => setFormData({...formData, language: v})}>
              <SelectTrigger className="rounded-xl border-slate-200">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="English">English</SelectItem>
                <SelectItem value="Spanish">Spanish</SelectItem>
                <SelectItem value="French">French</SelectItem>
                <SelectItem value="German">German</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-slate-700">
              <MapPin size={16} className="text-slate-400" /> Location (City/Country)
            </Label>
            <Input 
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
              placeholder="e.g. London, UK"
              className="rounded-xl border-slate-200"
            />
          </div>
        </div>

        <Button 
          onClick={handleSave}
          className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-100 mt-4"
        >
          <Save size={18} className="mr-2" /> Save Preferences
        </Button>

        <button className="w-full py-4 text-slate-400 text-sm font-medium flex items-center justify-center gap-2 hover:text-red-500 transition-colors">
          <LogOut size={16} /> Delete Account Data
        </button>
      </section>
    </div>
  );
};

export default ProfilePage;