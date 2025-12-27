import { supabase } from '@/supabase';
import { MapPin, Star, Calendar, Check, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import BookingForm from '@/components/BookingForm';

export default async function SalonDetail({ params }) {
  // On récupère l'ID depuis l'URL
  const resolvedParams = await params;
  const id = resolvedParams.id;

  // On va chercher UNIQUEMENT le salon qui correspond à cet ID
  const { data: salon, error } = await supabase
    .from('salons')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !salon) {  
    return <div className="p-20 text-white">Salon introuvable...</div>;
  }

  return (
    <div className="min-h-screen bg-neutral-900 text-white">
      {/* BOUTON RETOUR */}
      <Link href="/" className="fixed top-8 left-8 z-50 bg-black/50 p-3 rounded-full hover:bg-amber-600 transition-colors">
        <ArrowLeft className="w-5 h-5" />
      </Link>

      {/* HEADER DYNAMIQUE */}
      <div className="relative h-[50vh]">
        <img src={salon.hero_image} className="w-full h-full object-cover grayscale-[30%]" alt={salon.name} />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 to-transparent" />
        <div className="absolute bottom-10 left-10">
            <h1 className="text-6xl font-serif mb-2">{salon.name}</h1>
            <p className="text-amber-500 flex items-center tracking-widest uppercase text-sm">
                <MapPin className="w-4 h-4 mr-2" /> {salon.city}
            </p>
        </div>
      </div>

      {/* CONTENU */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
            <h2 className="text-2xl font-serif mb-6">À propos de la maison</h2>
            <p className="text-neutral-400 text-lg font-light leading-relaxed">
                {salon.description}
            </p>
        </div>

        {/* CARTE DE RÉSERVATION SIMPLE */}
        <div className="bg-neutral-800 p-8 border border-neutral-700 rounded-sm h-fit">
            <h3 className="text-xl font-serif mb-6">Réserver une expérience</h3>
            <div className="space-y-4 mb-8">
                <div className="flex justify-between border-b border-neutral-700 pb-2">
                    <span>Soin Signature</span>
                    <span className="text-amber-500">{salon.price_range === '€€€' ? '120€' : '85€'}</span>
                </div>
            </div>
            <button className="w-full bg-white text-black py-4 text-sm tracking-[0.2em] font-bold hover:bg-amber-600 hover:text-white transition-colors">
                <BookingForm salonId={salon.id} />
            </button>
        </div>
      </div>
    </div>
  );
}