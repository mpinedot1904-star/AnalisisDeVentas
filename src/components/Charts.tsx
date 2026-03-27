import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, Legend, AreaChart, Area 
} from 'recharts';
import { SalesData } from '../types';
import { format, startOfMonth, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';

interface ChartsProps {
  data: SalesData[];
}

const COLORS = ['#ec4899', '#06b6d4', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];

export const Charts: React.FC<ChartsProps> = ({ data }) => {
  // Ventas por Mes
  const salesByMonth = React.useMemo(() => {
    const months: Record<string, number> = {};
    data.forEach(item => {
      const monthKey = format(item.fecha, 'yyyy-MM');
      months[monthKey] = (months[monthKey] || 0) + item.ventas;
    });
    return Object.entries(months)
      .map(([month, total]) => ({ month, total }))
      .sort((a, b) => a.month.localeCompare(b.month))
      .map(item => ({
        ...item,
        label: format(new Date(item.month + '-01'), 'MMM yy', { locale: es })
      }));
  }, [data]);

  // Ventas por País
  const salesByCountry = React.useMemo(() => {
    const countries: Record<string, number> = {};
    data.forEach(item => {
      countries[item.País] = (countries[item.País] || 0) + item.ventas;
    });
    return Object.entries(countries)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, [data]);

  // Ventas por Canal
  const salesByChannel = React.useMemo(() => {
    const channels: Record<string, number> = {};
    data.forEach(item => {
      channels[item.Canal] = (channels[item.Canal] || 0) + item.ventas;
    });
    return Object.entries(channels)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [data]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Evolución de Ventas */}
      <div className="bg-[#161b33] p-6 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 blur-3xl rounded-full -mr-16 -mt-16"></div>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Evolución de Ventas</h3>
          <div className="flex gap-1">
            <div className="w-1 h-1 rounded-full bg-pink-500"></div>
            <div className="w-1 h-1 rounded-full bg-pink-500/50"></div>
            <div className="w-1 h-1 rounded-full bg-pink-500/20"></div>
          </div>
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={salesByMonth}>
              <defs>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
              <XAxis 
                dataKey="label" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: '#64748b', fontWeight: 'bold' }} 
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: '#64748b', fontWeight: 'bold' }}
                tickFormatter={(val) => `$${val >= 1000000 ? (val/1000000).toFixed(1) + 'M' : val >= 1000 ? (val/1000).toFixed(0) + 'k' : val}`}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0d0e25', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.5)' }}
                itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                labelStyle={{ color: '#ec4899', fontSize: '10px', fontWeight: 'black', textTransform: 'uppercase', marginBottom: '4px' }}
                formatter={(val: number) => [new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(val), 'Ventas']}
              />
              <Area type="monotone" dataKey="total" stroke="#ec4899" strokeWidth={4} fillOpacity={1} fill="url(#colorTotal)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Ventas por País */}
      <div className="bg-[#161b33] p-6 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-3xl rounded-full -mr-16 -mt-16"></div>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Distribución por País</h3>
          <div className="flex gap-1">
            <div className="w-1 h-1 rounded-full bg-cyan-500"></div>
            <div className="w-1 h-1 rounded-full bg-cyan-500/50"></div>
            <div className="w-1 h-1 rounded-full bg-cyan-500/20"></div>
          </div>
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salesByCountry} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#ffffff05" />
              <XAxis type="number" hide />
              <YAxis 
                dataKey="name" 
                type="category" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 'bold' }}
                width={100}
              />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                contentStyle={{ backgroundColor: '#0d0e25', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)' }}
                itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                labelStyle={{ color: '#06b6d4', fontSize: '10px', fontWeight: 'black', textTransform: 'uppercase' }}
                formatter={(val: number) => [new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(val), 'Ventas']}
              />
              <Bar dataKey="value" fill="#06b6d4" radius={[0, 8, 8, 0]} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Ventas por Canal */}
      <div className="bg-[#161b33] p-6 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 blur-3xl rounded-full -mr-16 -mt-16"></div>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Ventas por Canal</h3>
          <div className="flex gap-1">
            <div className="w-1 h-1 rounded-full bg-purple-500"></div>
            <div className="w-1 h-1 rounded-full bg-purple-500/50"></div>
            <div className="w-1 h-1 rounded-full bg-purple-500/20"></div>
          </div>
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={salesByChannel}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={8}
                dataKey="value"
              >
                {salesByChannel.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#0d0e25', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)' }}
                itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                formatter={(val: number) => [new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(val), 'Ventas']}
              />
              <Legend 
                verticalAlign="bottom" 
                height={36} 
                iconType="circle" 
                formatter={(value) => <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Comparativa Cantidad vs Ventas */}
      <div className="bg-[#161b33] p-6 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-3xl rounded-full -mr-16 -mt-16"></div>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Ventas vs Cantidad</h3>
          <div className="flex gap-1">
            <div className="w-1 h-1 rounded-full bg-emerald-500"></div>
            <div className="w-1 h-1 rounded-full bg-emerald-500/50"></div>
            <div className="w-1 h-1 rounded-full bg-emerald-500/20"></div>
          </div>
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.slice(0, 10)}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
              <XAxis dataKey="producto" hide />
              <YAxis yAxisId="left" orientation="left" stroke="#ec4899" axisLine={false} tickLine={false} tick={{ fontSize: 8, fontWeight: 'bold' }} />
              <YAxis yAxisId="right" orientation="right" stroke="#06b6d4" axisLine={false} tickLine={false} tick={{ fontSize: 8, fontWeight: 'bold' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0d0e25', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)' }}
                itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
              />
              <Bar yAxisId="left" dataKey="ventas" fill="#ec4899" radius={[4, 4, 0, 0]} barSize={12} />
              <Bar yAxisId="right" dataKey="cantidad" fill="#06b6d4" radius={[4, 4, 0, 0]} barSize={12} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
