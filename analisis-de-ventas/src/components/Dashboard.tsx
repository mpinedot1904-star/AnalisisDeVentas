import React, { useState, useMemo } from 'react';
import { SalesData, FilterState } from '../types';
import { Filters } from './Filters';
import { KPIs } from './KPIs';
import { Charts } from './Charts';
import { Rankings } from './Rankings';
import { DataTable } from './DataTable';
import { LayoutDashboard, FileText, BarChart3, PieChart as PieChartIcon, Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

interface DashboardProps {
  data: SalesData[];
  onReset: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ data, onReset }) => {
  const [filters, setFilters] = useState<FilterState>({
    fechaInicio: null,
    fechaFin: null,
    país: [],
    canal: [],
    vendedor: [],
    producto: [],
    formaPago: [],
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const filteredData = useMemo(() => {
    return data.filter(item => {
      if (filters.fechaInicio && item.fecha < filters.fechaInicio) return false;
      if (filters.fechaFin && item.fecha > filters.fechaFin) return false;
      if (filters.país.length > 0 && !filters.país.includes(item.País)) return false;
      if (filters.canal.length > 0 && !filters.canal.includes(item.Canal)) return false;
      if (filters.vendedor.length > 0 && !filters.vendedor.includes(item.vendedor)) return false;
      if (filters.producto.length > 0 && !filters.producto.includes(item.producto)) return false;
      if (filters.formaPago.length > 0 && !filters.formaPago.includes(item["forma de pago"])) return false;
      return true;
    });
  }, [data, filters]);

  return (
    <div className="flex h-screen bg-[#0a0b1e] text-slate-100 font-sans overflow-hidden selection:bg-pink-500/30">
      {/* Mobile Menu Toggle */}
      <button 
        onClick={() => setIsSidebarOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 z-50 p-4 bg-gradient-to-tr from-pink-600 to-purple-600 text-white rounded-full shadow-2xl shadow-pink-500/20"
      >
        <Menu size={24} />
      </button>

      {/* Sidebar Filters */}
      <div className={cn(
        "fixed inset-0 z-50 lg:relative lg:z-0 transition-transform duration-300 transform lg:translate-x-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md lg:hidden" onClick={() => setIsSidebarOpen(false)} />
        <div className="relative h-full bg-[#0d0e25] border-r border-white/5 shadow-2xl lg:shadow-none w-80">
          <div className="lg:hidden absolute top-4 right-4 z-10">
            <button onClick={() => setIsSidebarOpen(false)} className="p-2 text-slate-400 hover:text-white">
              <X size={24} />
            </button>
          </div>
          <div className="h-full overflow-y-auto custom-scrollbar">
            <Filters data={data} filters={filters} setFilters={setFilters} />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-4 lg:p-8 overflow-y-auto custom-scrollbar">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="relative pl-6">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-pink-500 via-purple-500 to-cyan-500 rounded-full shadow-[0_0_15px_rgba(236,72,153,0.4)]"></div>
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic leading-none">
              Análisis de <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-400">Ventas</span>
            </h1>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-pink-500 animate-pulse"></div>
                <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse delay-75"></div>
                <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse delay-150"></div>
              </div>
              <p className="text-slate-500 text-[10px] font-black tracking-[0.2em] uppercase">Sistema de Análisis Infográfico</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={onReset}
              className="px-6 py-2.5 bg-[#161b33] border border-white/10 text-slate-300 rounded-full text-[10px] font-black uppercase tracking-widest hover:border-pink-500 hover:text-white transition-all shadow-xl flex items-center gap-2 group"
            >
              <FileText size={14} className="group-hover:text-pink-500 transition-colors" />
              Cambiar Archivo
            </button>
            <button className="px-6 py-2.5 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest hover:brightness-110 transition-all shadow-[0_0_20px_rgba(219,39,119,0.3)] flex items-center gap-2">
              <LayoutDashboard size={14} />
              Generar Reporte
            </button>
          </div>
        </header>

        {/* Active Filters Bar */}
        <div className="flex flex-wrap items-center gap-3 mb-10">
          {Object.entries(filters).map(([key, value]) => {
            if (Array.isArray(value) && value.length > 0) {
              return value.map(val => (
                <div key={`${key}-${val}`} className="flex items-center gap-2 px-4 py-2 bg-[#161b33] text-cyan-400 rounded-full text-[10px] font-black uppercase tracking-widest border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.05)] animate-in zoom-in-95 duration-200">
                  <span className="opacity-40">{key}:</span>
                  <span className="text-white">{val}</span>
                  <button 
                    onClick={() => setFilters(prev => ({ ...prev, [key]: (prev[key as keyof FilterState] as string[]).filter(v => v !== val) }))}
                    className="hover:text-pink-500 ml-1 transition-colors"
                  >
                    <X size={12} />
                  </button>
                </div>
              ));
            }
            if (!Array.isArray(value) && value !== null) {
              const label = key === 'fechaInicio' ? 'Desde' : 'Hasta';
              return (
                <div key={key} className="flex items-center gap-2 px-4 py-2 bg-[#161b33] text-amber-400 rounded-full text-[10px] font-black uppercase tracking-widest border border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.05)] animate-in zoom-in-95 duration-200">
                  <span className="opacity-40">{label}:</span>
                  <span className="text-white">{format(value as Date, 'dd/MM/yy')}</span>
                  <button 
                    onClick={() => setFilters(prev => ({ ...prev, [key]: null }))}
                    className="hover:text-pink-500 ml-1 transition-colors"
                  >
                    <X size={12} />
                  </button>
                </div>
              );
            }
            return null;
          })}
          {Object.values(filters).some(v => Array.isArray(v) ? v.length > 0 : v !== null) && (
            <button 
              onClick={() => setFilters({
                fechaInicio: null,
                fechaFin: null,
                país: [],
                canal: [],
                vendedor: [],
                producto: [],
                formaPago: [],
              })}
              className="text-[10px] font-black text-slate-600 hover:text-pink-500 uppercase tracking-widest transition-colors ml-2"
            >
              Limpiar todo
            </button>
          )}
        </div>

        <div className="space-y-8">
          {filteredData.length > 0 ? (
            <>
              {/* KPIs Section */}
              <KPIs data={filteredData} />

              {/* Charts Section */}
              <Charts data={filteredData} />

              {/* Rankings Section */}
              <Rankings data={filteredData} />

              {/* Table Section */}
              <DataTable data={filteredData} />
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
                <BarChart3 size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-800">No hay datos para mostrar</h3>
              <p className="text-slate-500">Ajusta los filtros o carga un archivo con datos válidos.</p>
              <button 
                onClick={() => setFilters({
                  fechaInicio: null,
                  fechaFin: null,
                  país: [],
                  canal: [],
                  vendedor: [],
                  producto: [],
                  formaPago: [],
                })}
                className="mt-4 text-blue-600 font-bold hover:underline"
              >
                Limpiar todos los filtros
              </button>
            </div>
          )}
        </div>

        <footer className="mt-12 pt-8 border-t border-white/5 text-center text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]">
          <p>Creado por: MARIA LOLA PINEDO TANGOA - CURSO DE EXCEL CON IA</p>
        </footer>
      </main>
    </div>
  );
};
