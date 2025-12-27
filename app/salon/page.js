import React from 'react';
import { MapPin, Star, Clock, Phone, Calendar, Check } from 'lucide-react';
import { supabase } from '@/supabase';
import Link from 'next/link';

export default async function Home() {
    const { data: salons, error } = await supabase.from('salons').select('*');

  if (error) console.log("Erreur:", error);
  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100 font-sans selection:bg-amber-900 selection:text-white">
      
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h3 className="text-3xl font-serif mb-12">Nos Maisons d'Excellence</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 2. On boucle sur les données pour créer les cartes automatiquement */}
      
          {salons?.map((salon) => (
            <Link href={`/salon/${salon.id}`} key={salon.id}>
              <div className="group relative h-[400px] overflow-hidden cursor-pointer">
                <img 
                  src={salon.hero_image} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70"
                alt={salon.name}
              />
              <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-black to-transparent">
                <span className="text-amber-500 text-xs tracking-widest uppercase mb-2 block">{salon.city}</span>
                <h4 className="text-2xl font-serif">{salon.name}</h4>
                <p className="text-neutral-400 text-sm mt-2">{salon.price_range}</p>
              </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}