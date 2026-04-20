import { supabase } from '../lib/supabase';
import { agregarTarea } from './actions';

export default async function Home() {
  const { data: tareas } = await supabase.from('tareas').select('*').order('created_at', { ascending: false });

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-200 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        
        {/* Encabezado Estético */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight mb-2">
            Gestor de Tareas <span className="text-blue-600">MVC</span>
          </h1>
          <p className="text-slate-500">Next.js + Supabase</p>
        </div>

        {/* Tarjeta del Formulario (Controlador) */}
        <section className="bg-white p-6 rounded-2xl shadow-xl shadow-slate-200/50 mb-8 border border-slate-100">
          <form action={agregarTarea} className="flex flex-col sm:flex-row gap-3">
            <input 
              name="titulo" 
              required
              className="flex-1 border-2 border-slate-200 p-3 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-slate-700" 
              placeholder="¿Qué tenemos pendiente hoy?" 
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-95">
              Añadir Tarea
            </button>
          </form>
        </section>

        {/* Lista de Tareas (Vista de Datos) */}
        <section className="space-y-4">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest ml-2">Lista de Tareas</h2>
          
          {tareas && tareas.length > 0 ? (
            tareas.map((t) => (
              <div 
                key={t.id} 
                className="group bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex justify-between items-center"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${t.completo ? 'bg-green-400' : 'bg-amber-400'}`} />
                  <span className={`text-lg ${t.completo ? 'line-through text-slate-400' : 'text-slate-700 font-medium'}`}>
                    {t.titulo}
                  </span>
                </div>
                
                <span className={`text-xs px-3 py-1 rounded-full font-bold uppercase ${
                  t.completo 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-amber-100 text-amber-700'
                }`}>
                  {t.completo ? "Terminado" : "Pendiente"}
                </span>
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-white/50 border-2 border-dashed border-slate-300 rounded-2xl text-slate-400">
              No hay tareas registradas todavía.
            </div>
          )}
        </section>

        {/* Footer para el video */}
        <footer className="mt-12 text-center text-slate-400 text-sm">
          Proyecto Ingeniería Web • Patrón MVC • 2026
        </footer>
      </div>
    </main>
  );
}