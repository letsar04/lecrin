'use client';
import { useState } from 'react';
import { supabase } from '@/supabase';
import { motion, AnimatePresence } from 'framer-motion'; // Pour les animations
import { Calendar as CalendarIcon, User, CheckCircle2 } from 'lucide-react';

export default function BookingForm({ salonId }) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleBooking = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase
      .from('rendez_vous')
      .insert([{ 
        client_name: name, 
        date: date, 
        salon_id: salonId 
      }]);

    if (!error) {
      setTimeout(() => setSent(true), 1000); // Petit délai pour laisser l'animation de chargement
    }
    setLoading(false);
  };

  return (
    <div className="relative overflow-hidden">
      <AnimatePresence mode="wait">
        {!sent ? (
          <motion.form 
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            onSubmit={handleBooking} 
            className="space-y-6"
          >
            {/* Champ Nom avec Icône */}
            <div className="relative group">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 group-focus-within:text-amber-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Votre Nom Complet" 
                className="w-full bg-neutral-900/50 border border-neutral-800 p-4 pl-10 text-sm outline-none focus:border-amber-600/50 transition-all font-light tracking-wide"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            {/* Champ Date avec Icône */}
            <div className="relative group">
              <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 group-focus-within:text-amber-500 transition-colors" />
              <input 
                type="date" 
                className="w-full bg-neutral-900/50 border border-neutral-800 p-4 pl-10 text-sm outline-none focus:border-amber-600/50 transition-all font-light text-neutral-400"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            {/* Bouton avec effet de hover brillant */}
            <button 
              disabled={loading}
              className="relative w-full group overflow-hidden bg-white text-black py-5 text-[10px] tracking-[0.3em] font-bold uppercase transition-all duration-500"
            >
              <span className="relative z-10">
                {loading ? 'Traitement en cours...' : 'Confirmer la Réservation'}
              </span>
              <div className="absolute inset-0 bg-amber-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </button>
          </motion.form>
        ) : (
          /* MESSAGE DE SUCCÈS LUXUEUX */
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-12 text-center space-y-4"
          >
            <div className="flex justify-center">
                <CheckCircle2 className="w-16 h-16 text-amber-500 font-light" strokeWidth={1} />
            </div>
            <h3 className="text-2xl font-serif italic text-white">Merci, {name.split(' ')[0]}</h3>
            <p className="text-neutral-500 text-xs tracking-[0.2em] uppercase">
                Votre demande est en cours d'examen par la Maison.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}