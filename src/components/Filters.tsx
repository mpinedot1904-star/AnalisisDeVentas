import React from 'react';
import { FilterState, SalesData } from '../types';
import { Search, X, Filter as FilterIcon } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { cn } from '../lib/utils';

interface FiltersProps {
  data: SalesData[];
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}

export const Filters: React.FC<FiltersProps> = ({ data, filters, setFilters }) => {
  const getUniqueValues = (key: keyof SalesData) => {
    return Array.from(new Set(data.map(item => String(item[key])))).sort();
  };

  const countries = getUniqueValues('País');
  const channels = getUniqueValues('Canal');
  const sellers = getUniqueValues('vendedor');
  const products = getUniqueValues('producto');
  const payments = getUniqueValues('forma de pago');

  const toggleFilter = (key: keyof FilterState, value: string) => {
    setFilters(prev => {
      const current = prev[key] as string[];
      if (current.includes(value)) {
        return { ...prev, [key]: current.filter(v => v !== value) };
      }
      return { ...prev, [key]: [...current, value] };
    });
  };

  const clearFilters = () => {
    setFilters({
      fechaInicio: null,
      fechaFin: null,
      país: [],
      canal: [],
      vendedor: [],
      producto: [],
      formaPago: [],
    });
  };

  const hasActiveFilters = Object.values(filters).some(v => Array.isArray(v) ? v.length > 0 : v !== null);

  return (
    <div className="bg-[#0d0e25] border-r border-white/5 w-80 h-screen sticky top-0 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-white/10">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/20">
            <FilterIcon size={18} className="text-white" />
          </div>
          <h2 className="text-xs font-black text-white uppercase tracking-[0.3em]">Filtros</h2>
        </div>
        {hasActiveFilters && (
          <button 
            onClick={clearFilters}
            className="text-[10px] font-black text-pink-500 hover:text-pink-400 uppercase tracking-widest transition-colors flex items-center gap-1"
          >
            <X size={12} /> Limpiar
          </button>
        )}
      </div>

      <div className="space-y-10">
        {/* Fecha */}
        <div>
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 block">Rango de Fecha</label>
          <div className="space-y-3">
            <div className="relative group">
              <input 
                type="date" 
                className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/5 text-sm text-slate-300 focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all group-hover:bg-white/10"
                onChange={(e) => setFilters(prev => ({ ...prev, fechaInicio: e.target.value ? new Date(e.target.value) : null }))}
              />
            </div>
            <div className="relative group">
              <input 
                type="date" 
                className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/5 text-sm text-slate-300 focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all group-hover:bg-white/10"
                onChange={(e) => setFilters(prev => ({ ...prev, fechaFin: e.target.value ? new Date(e.target.value) : null }))}
              />
            </div>
          </div>
        </div>

        {/* País */}
        <FilterGroup 
          title="Países" 
          options={countries} 
          selected={filters.país} 
          onToggle={(val) => toggleFilter('país', val)} 
        />

        {/* Canal */}
        <FilterGroup 
          title="Canales" 
          options={channels} 
          selected={filters.canal} 
          onToggle={(val) => toggleFilter('canal', val)} 
        />

        {/* Vendedor */}
        <FilterGroup 
          title="Vendedores" 
          options={sellers} 
          selected={filters.vendedor} 
          onToggle={(val) => toggleFilter('vendedor', val)} 
        />

        {/* Producto */}
        <FilterGroup 
          title="Productos" 
          options={products} 
          selected={filters.producto} 
          onToggle={(val) => toggleFilter('producto', val)} 
        />

        {/* Forma de Pago */}
        <FilterGroup 
          title="Formas de Pago" 
          options={payments} 
          selected={filters.formaPago} 
          onToggle={(val) => toggleFilter('formaPago', val)} 
        />
      </div>
    </div>
  );
};

const FilterGroup: React.FC<{ 
  title: string; 
  options: string[]; 
  selected: string[]; 
  onToggle: (val: string) => void 
}> = ({ title, options, selected, onToggle }) => {
  const [isOpen, setIsOpen] = React.useState(true);
  const [search, setSearch] = React.useState('');

  const filteredOptions = options.filter(opt => opt.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 group"
      >
        <span className="group-hover:text-slate-300 transition-colors">{title}</span>
        <span className="text-[9px] bg-white/5 px-2 py-0.5 rounded-full text-slate-400 border border-white/5">{options.length}</span>
      </button>
      
      {isOpen && (
        <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
          {options.length > 8 && (
            <div className="relative group">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors" size={14} />
              <input 
                type="text" 
                placeholder={`Buscar ${title.toLowerCase()}...`}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/5 text-[11px] text-slate-300 focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all group-hover:bg-white/10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          )}
          <div className="max-h-56 overflow-y-auto space-y-1 pr-2 scrollbar-thin scrollbar-thumb-white/10">
            {filteredOptions.map(opt => (
              <label key={opt} className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/5 cursor-pointer transition-all group/item border border-transparent hover:border-white/5">
                <div className="relative flex items-center">
                  <input 
                    type="checkbox" 
                    className="peer appearance-none w-4 h-4 rounded-md border border-white/20 bg-white/5 checked:bg-cyan-500 checked:border-cyan-500 transition-all cursor-pointer"
                    checked={selected.includes(opt)}
                    onChange={() => onToggle(opt)}
                  />
                  <div className="absolute inset-0 flex items-center justify-center text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none">
                    <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <span className={cn(
                  "text-xs transition-all tracking-tight",
                  selected.includes(opt) ? "text-cyan-400 font-bold" : "text-slate-400 group-hover/item:text-slate-200"
                )}>
                  {opt}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
