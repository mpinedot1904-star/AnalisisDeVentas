import React from 'react';
import { SalesData } from '../types';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Download } from 'lucide-react';

interface DataTableProps {
  data: SalesData[];
}

export const DataTable: React.FC<DataTableProps> = ({ data }) => {
  const [currentPage, setCurrentPage] = React.useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(data.length / itemsPerPage);

  const paginatedData = data.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="bg-[#161b33] rounded-3xl border border-white/5 shadow-2xl overflow-hidden">
      <div className="p-6 border-b border-white/5 flex items-center justify-between">
        <div>
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2">
            Detalle de Ventas
          </h3>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">
            Mostrando {data.length} registros totales
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-cyan-400 hover:text-pink-500 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border border-white/5">
          <Download size={14} />
          Exportar CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/[0.02]">
              <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-white/5">Fecha</th>
              <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-white/5">Cliente</th>
              <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-white/5">Producto</th>
              <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-white/5">País</th>
              <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-white/5">Canal</th>
              <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-white/5 text-right">Cantidad</th>
              <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-white/5 text-right">Ventas</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {paginatedData.map((item, idx) => (
              <tr key={idx} className="hover:bg-white/[0.02] transition-colors group">
                <td className="px-6 py-4 text-sm text-slate-400 group-hover:text-white transition-colors whitespace-nowrap">
                  {format(item.fecha, 'dd MMM yyyy', { locale: es })}
                </td>
                <td className="px-6 py-4 text-sm font-bold text-slate-300 group-hover:text-white transition-colors">{item.Cliente}</td>
                <td className="px-6 py-4 text-sm text-slate-400 group-hover:text-white transition-colors">{item.producto}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-cyan-500/10 text-cyan-400 text-[10px] font-black rounded uppercase tracking-widest">
                    {item.País}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-400 group-hover:text-white transition-colors">{item.Canal}</td>
                <td className="px-6 py-4 text-sm text-slate-400 group-hover:text-white transition-colors text-right font-mono">{item.cantidad}</td>
                <td className="px-6 py-4 text-sm font-black text-white text-right font-mono">
                  {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(item.ventas)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="p-6 border-t border-white/5 flex items-center justify-between">
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
          Página <span className="text-white">{currentPage}</span> de <span className="text-white">{totalPages}</span>
        </p>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft size={18} />
          </button>
          <button 
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
