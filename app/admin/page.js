import { supabase } from '@/lib/supabase';
import { User, Calendar, Home, Trash2 } from 'lucide-react';

export default async function AdminDashboard() {
  // Récupérer tous les rendez-vous et joindre le nom du salon
  const { data: reservations, error } = await supabase
    .from('rendez_vous')
    .select(`
      id,
      client_name,
      date,
      salons ( name )
    `)
    .order('date', { ascending: true });

  if (error) return <div className="p-10 text-white">Erreur de chargement...</div>;

  return (
    <div className="min-h-screen bg-neutral-900 text-white p-8 md:p-20">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12 border-b border-neutral-800 pb-8">
          <h1 className="text-4xl font-serif mb-2">Tableau de Bord</h1>
          <p className="text-neutral-500 tracking-widest text-xs uppercase">Gestion des réservations clients</p>
        </header>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-amber-500 text-xs tracking-[0.2em] uppercase border-b border-neutral-800">
                <th className="py-4 font-medium">Client</th>
                <th className="py-4 font-medium">Salon</th>
                <th className="py-4 font-medium">Date du RDV</th>
                <th className="py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {reservations?.map((res) => (
                <tr key={res.id} className="group hover:bg-neutral-800/30 transition-colors">
                  <td className="py-6 flex items-center">
                    <div className="w-8 h-8 bg-neutral-800 rounded-full flex items-center justify-center mr-3">
                      <User className="w-4 h-4 text-neutral-400" />
                    </div>
                    <span className="font-light">{res.client_name}</span>
                  </td>
                  <td className="py-6 text-neutral-400 font-light italic">
                    {res.salons?.name || 'Inconnu'}
                  </td>
                  <td className="py-6 text-neutral-400">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-amber-600/50" />
                      {new Date(res.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}
                    </div>
                  </td>
                  <td className="py-6 text-right">
                    <button className="text-neutral-600 hover:text-red-500 transition-colors">
                      <Trash2 className="w-4 h-4 inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {reservations?.length === 0 && (
            <div className="text-center py-20 text-neutral-600 italic">
              Aucune réservation pour le moment.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}