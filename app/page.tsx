import React from 'react';
import { Search, ShoppingBag, MapPin, Star, ArrowRight, Menu } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100 font-sans selection:bg-amber-900 selection:text-white">
      
      {/* --- HEADER / NAVIGATION --- */}
      <nav className="fixed w-full z-50 bg-neutral-900/80 backdrop-blur-md border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo - Simple et Typographique */}
          <div className="text-2xl font-serif tracking-widest font-bold text-white">
            L'ÉCRIN
            <span className="text-amber-600 text-xs block tracking-[0.3em] font-sans font-light mt-1">PARIS</span>
          </div>

          {/* Menu Desktop (Caché sur mobile) */}
          <div className="hidden md:flex space-x-8 text-sm tracking-widest text-neutral-400">
            <a href="#" className="hover:text-amber-500 transition-colors">MAISONS</a>
            <a href="#" className="hover:text-amber-500 transition-colors">ATELIERS</a>
            <a href="#" className="hover:text-amber-500 transition-colors">EXPERIENCES</a>
            <a href="#" className="hover:text-amber-500 transition-colors">LE CLUB</a>
          </div>

          {/* Icônes */}
          <div className="flex items-center space-x-6">
            <Search className="w-5 h-5 text-neutral-400 hover:text-white cursor-pointer" />
            <ShoppingBag className="w-5 h-5 text-neutral-400 hover:text-white cursor-pointer" />
            <Menu className="w-6 h-6 text-white md:hidden cursor-pointer" />
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION (L'accroche visuelle) --- */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Image de fond sombre */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop" 
            alt="Background Luxury Store" 
            className="w-full h-full object-cover opacity-40 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-neutral-900/50" />
        </div>

        {/* Contenu Hero */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
          <h2 className="text-amber-500 text-sm tracking-[0.5em] mb-4 uppercase">L'Excellence Réunie</h2>
          <h1 className="text-5xl md:text-7xl font-serif font-light mb-8 leading-tight">
            L'Art de Vivre <br /> <span className="italic text-neutral-400">Sans Compromis.</span>
          </h1>
          <p className="text-neutral-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
            Découvrez une sélection exclusive de maisons de couture, salons de haute coiffure et technologies d'avant-garde.
          </p>
          <button className="bg-white text-neutral-900 px-8 py-4 text-sm tracking-widest hover:bg-amber-500 hover:text-white transition-all duration-500 ease-out">
            EXPLORER LA COLLECTION
          </button>
        </div>
      </section>

      {/* --- CATÉGORIES (La Grille Élégante) --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h3 className="text-3xl font-serif mb-2">Nos Univers</h3>
            <div className="h-1 w-12 bg-amber-600"></div>
          </div>
          <button className="hidden md:flex items-center text-sm text-neutral-400 hover:text-white transition-colors group">
            VOIR TOUT <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Carte 1 : Mode */}
          <div className="group relative h-[500px] overflow-hidden cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
            <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-black to-transparent">
              <span className="text-amber-500 text-xs tracking-widest uppercase mb-2 block">Couture</span>
              <h4 className="text-2xl font-serif">Ateliers de Mode</h4>
            </div>
          </div>

          {/* Carte 2 : Beauté/Coiffure */}
          <div className="group relative h-[500px] overflow-hidden cursor-pointer mt-0 md:mt-12">
            <img 
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
            <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-black to-transparent">
              <span className="text-amber-500 text-xs tracking-widest uppercase mb-2 block">Beauté</span>
              <h4 className="text-2xl font-serif">Salons Privés</h4>
            </div>
          </div>

          {/* Carte 3 : Tech/Lifestyle */}
          <div className="group relative h-[500px] overflow-hidden cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
            <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-black to-transparent">
              <span className="text-amber-500 text-xs tracking-widest uppercase mb-2 block">Innovation</span>
              <h4 className="text-2xl font-serif">High-Tech & Son</h4>
            </div>
          </div>
        </div>
      </section>

      {/* --- EXEMPLE SHOWROOM (Preview) --- */}
      <section className="bg-neutral-800 py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-amber-500 tracking-widest text-sm uppercase">Focus Partenaire</span>
            <h2 className="text-4xl font-serif mt-4 mb-6">Maison Valois</h2>
            <div className="flex items-center space-x-1 text-amber-500 mb-6">
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <span className="text-neutral-400 text-sm ml-2">(128 Avis Certifiés)</span>
            </div>
            <p className="text-neutral-400 font-light leading-relaxed mb-8">
              Situé au cœur du Marais, la Maison Valois réinvente la coiffure masculine. 
              Utilisez notre outil de diagnostic digital pour trouver votre style avant votre visite.
            </p>
            
            <div className="flex space-x-4">
              <button className="border border-white px-6 py-3 text-sm tracking-widest hover:bg-white hover:text-black transition-colors">
                VOIR LE SHOWROOM
              </button>
              <button className="flex items-center text-amber-500 text-sm tracking-widest hover:text-amber-400">
                <MapPin className="w-4 h-4 mr-2" /> Paris, 4ème
              </button>
            </div>
          </div>
          
          <div className="relative">
             <div className="absolute -inset-4 border border-amber-600/30 z-0"></div>
             <img 
               src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop" 
               className="relative z-10 w-full h-[400px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
               alt="Showroom Interieur"
             />
          </div>
        </div>
      </section>

      {/* --- FOOTER SIMPLE --- */}
      <footer className="border-t border-neutral-800 py-12 text-center text-neutral-500 text-xs tracking-widest">
        <p>L'ÉCRIN © 2024 — DESIGNED FOR EXCELLENCE</p>
      </footer>
    </div>
  );
}