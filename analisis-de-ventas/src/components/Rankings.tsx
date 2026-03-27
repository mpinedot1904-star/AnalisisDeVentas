import React from 'react';
import { SalesData } from '../types';
import { Trophy, User, Package, ArrowUpRight } from 'lucide-react';

interface RankingsProps {
  data: SalesData[];
}

export const Rankings: React.FC<RankingsProps> = ({ data }) => {
  const topSellers = React.useMemo(() => {
    const sellers: Record<string, number> = {};
    data.forEach(item => {
      sellers[item.vendedor] = (sellers[item.vendedor] || 0) + item.ventas;
    });
    return Object.entries(sellers)
      .map(([name, total]) => ({ name, total }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 5);
  }, [data]);

  const topProducts = React.useMemo(() => {
    const products: Record<string, number> = {};
    data.forEach(item => {
      products[item.producto] = (products[item.producto] || 0) + item.ventas;
    });
    return Object.entries(products)
      .map(([name, total]) => ({ name, total }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 5);
  }, [data]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Top Vendedores */}
      <div className="bg-[#161b33] p-6 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-3xl rounded-full -mr-16 -mt-16"></div>
        <div className="flex items-center justify-between mb-8 relative z-10">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2">
            <Trophy className="text-amber-500" size={16} />
            Top Vendedores
          </h3>
          <button className="text-[10px] font-black text-cyan-400 hover:text-pink-500 uppercase tracking-widest transition-colors flex items-center gap-1">
            Ver todos <ArrowUpRight size={12} />
          </button>
        </div>
        <div className="space-y-3 relative z-10">
          {topSellers.map((seller, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all group/item">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-sm font-black text-white shadow-lg shadow-amber-500/20">
                  {idx + 1}
                </div>
                <div>
                  <p className="text-sm font-bold text-white group-hover/item:text-amber-400 transition-colors">{seller.name}</p>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-0.5">Vendedor Senior</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-black text-white">
                  {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(seller.total)}
                </p>
                <div className="w-16 h-1 bg-white/10 mt-1 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: `${100 - idx * 15}%` }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Productos */}
      <div className="bg-[#161b33] p-6 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-3xl rounded-full -mr-16 -mt-16"></div>
        <div className="flex items-center justify-between mb-8 relative z-10">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2">
            <Package className="text-blue-500" size={16} />
            Top Productos
          </h3>
          <button className="text-[10px] font-black text-cyan-400 hover:text-pink-500 uppercase tracking-widest transition-colors flex items-center gap-1">
            Ver todos <ArrowUpRight size={12} />
          </button>
        </div>
        <div className="space-y-3 relative z-10">
          {topProducts.map((product, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all group/item">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                  <Package size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white group-hover/item:text-cyan-400 transition-colors">{product.name}</p>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-0.5">Categoría General</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-black text-white">
                  {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(product.total)}
                </p>
                <div className="w-16 h-1 bg-white/10 mt-1 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${100 - idx * 15}%` }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
