import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, X } from 'lucide-react';
import { useHealth } from '../context/HealthContext';
import { format } from 'date-fns';

export const HealthForm: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { addEntry } = useHealth();
  
  const [formData, setFormData] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    sleepHours: 8,
    waterIntake: 2,
    steps: 5000,
    screenTime: 4,
    mood: 7,
    workoutMinutes: 0
  });

  // Lock body scroll when modal opens
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'date' ? value : Number(value) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addEntry(formData);
    setIsOpen(false);
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 w-16 h-16 border-4 border-[#0F172A] bg-gradient-to-br from-[#6C63FF] to-[#00C2A8] rounded-full shadow-2xl shadow-[#6C63FF]/40 flex items-center justify-center text-white text-3xl font-light hover:scale-110 transition-transform active:scale-95 z-40"
      >
        <Plus size={28} strokeWidth={2} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-[#0F172A]/80 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-md bg-[#111827]/90 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/10 overflow-hidden"
            >
              <div className="p-6 pb-4 border-b border-white/5 flex justify-between items-center bg-white/5">
                <h2 className="text-xl font-semibold text-white tracking-tight">Log Today's Health</h2>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 bg-white/5 rounded-full text-white/50 hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto max-h-[70vh]">
                <div className="space-y-4">
                  {/* Date mapping */}
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-white/50 font-semibold mb-2">Date</label>
                    <input 
                      type="date" 
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent transition-all"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                   <div>
                      <label className="block text-xs uppercase tracking-widest text-white/50 font-semibold mb-2">Sleep (hrs)</label>
                      <input 
                        type="number" step="0.5" min="0" max="24"
                        name="sleepHours" value={formData.sleepHours} onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#6C63FF] transition-all"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-white/50 font-semibold mb-2">Water (L)</label>
                      <input 
                        type="number" step="0.1" min="0" max="10"
                        name="waterIntake" value={formData.waterIntake} onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#6C63FF] transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-white/50 font-semibold mb-2">Steps</label>
                    <input 
                      type="number" min="0" step="100"
                      name="steps" value={formData.steps} onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#6C63FF] transition-all"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <div>
                      <label className="block text-xs uppercase tracking-widest text-white/50 font-semibold mb-2">Screen Time (hrs)</label>
                      <input 
                        type="number" step="0.5" min="0" max="24"
                        name="screenTime" value={formData.screenTime} onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#6C63FF] transition-all"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-white/50 font-semibold mb-2">Workout (mins)</label>
                      <input 
                        type="number" min="0" step="5"
                        name="workoutMinutes" value={formData.workoutMinutes} onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#6C63FF] transition-all"
                        required
                      />
                    </div>
                  </div>

                  {/* Mood Slider */}
                  <div className="pt-2">
                    <div className="flex justify-between mb-2">
                      <label className="block text-xs uppercase tracking-widest text-white/50 font-semibold">Mood ({formData.mood}/10)</label>
                    </div>
                    <input 
                      type="range" min="1" max="10"
                      name="mood" value={formData.mood} onChange={handleChange}
                      className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-white/10 accent-[#00C2A8]"
                    />
                    <div className="flex justify-between text-xs text-white/40 mt-2 font-medium">
                      <span>Low</span>
                      <span>Great</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <button 
                    type="submit"
                    className="w-full py-4 px-4 bg-gradient-to-r from-[#6C63FF] to-[#00C2A8] hover:opacity-90 active:scale-[0.98] text-white font-bold tracking-wide rounded-xl shadow-lg shadow-[#6C63FF]/30 transition-all"
                  >
                    Save Entry
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
