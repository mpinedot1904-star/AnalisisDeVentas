import React from 'react';
import { TrendingUp, Users, Package, CreditCard, DollarSign, ShoppingCart } from 'lucide-react';
import { SalesData } from '../types';

interface KPIsProps {
  data: SalesData[];
}

export const KPIs: React.FC<KPIsProps> = ({ data }) => {
  const totalSales = data.reduce((acc, curr) => acc + curr.ventas, 0);
  const totalQuantity = data.reduce((acc, curr) => acc + curr.cantidad, 0);
  const uniqueClients = new Set(data.map(item => item.Cliente)).size;
  const avgTicket = data.length > 0 ? totalSales / data.length : 0;
  const uniqueProducts = new Set(data.map(item => item.producto)).size;

  const kpis = [
    {
      title: 'Ventas Totales',
      value: new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(totalSales),
      icon: DollarSign,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      trend: '+12.5%',
    },
    {
      title: 'Cantidad Vendida',
      value: new Intl.NumberFormat('es-ES').format(totalQuantity),
      icon: ShoppingCart,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      trend: '+5.2%',
    },
    {
      title: 'Clientes Únicos',
      value: uniqueClients,
      icon: Users,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
      trend: '+3.1%',
    },
    {
      title: 'Ticket Promedio',
      value: new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(avgTicket),
      icon: TrendingUp,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      trend: '-1.2%',
    },
    {
      title: 'Productos Activos',
      value: uniqueProducts,
      icon: Package,
      color: 'text-rose-600',
      bg: 'bg-rose-50',
      trend: '0%',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
      {kpis.map((kpi, idx) => (
        <div key={idx} className="relative group bg-[#161b33] p-6 rounded-3xl border border-white/5 shadow-2xl hover:border-pink-500/50 transition-all duration-500 overflow-hidden">
          {/* Decorative background element */}
          <div className={cn("absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-10 blur-2xl transition-all duration-500 group-hover:opacity-20", kpi.bg)}></div>
          
          <div className="flex items-start justify-between mb-6 relative z-10">
            <div className={cn("p-3 rounded-2xl shadow-lg", kpi.bg, kpi.color)}>
              <kpi.icon size={20} />
            </div>
            <div className="flex flex-col items-end">
              <span className={cn(
                "text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest",
                kpi.trend.startsWith('+') ? "bg-emerald-500/10 text-emerald-400" : 
                kpi.trend.startsWith('-') ? "bg-red-500/10 text-red-400" : "bg-slate-500/10 text-slate-400"
              )}>
                {kpi.trend}
              </span>
              <div className="w-12 h-1 bg-white/5 mt-2 rounded-full overflow-hidden">
                <div 
                  className={cn("h-full rounded-full", kpi.trend.startsWith('+') ? "bg-emerald-500" : "bg-red-500")}
                  style={{ width: kpi.trend.startsWith('+') ? '70%' : '30%' }}
                ></div>
              </div>
            </div>
          </div>
          
          <div className="relative z-10">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">{kpi.title}</p>
            <h3 className="text-xl font-black text-white tracking-tight break-all">
              {kpi.value}
            </h3>
          </div>

          {/* Bottom accent line */}
          <div className={cn("absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500", 
            idx % 2 === 0 ? "bg-gradient-to-r from-pink-500 to-purple-600" : "bg-gradient-to-r from-cyan-500 to-blue-600"
          )}></div>
        </div>
      ))}
    </div>
  );
};

import { cn } from '../lib/utils';
