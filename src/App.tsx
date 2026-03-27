/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SalesData } from './types';
import { FileUpload } from './components/FileUpload';
import { Dashboard } from './components/Dashboard';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [salesData, setSalesData] = useState<SalesData[] | null>(null);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <AnimatePresence mode="wait">
        {!salesData ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="min-h-screen flex flex-col items-center justify-center p-6"
          >
            <div className="text-center mb-12">
              <h1 className="text-5xl font-black text-slate-900 tracking-tighter mb-4">
                Sales Insight <span className="text-blue-600">Pro</span>
              </h1>
              <p className="text-xl text-slate-500 max-w-xl mx-auto">
                Transforma tus datos de ventas en decisiones inteligentes. Carga tu archivo Excel o CSV para comenzar.
              </p>
            </div>
            
            <FileUpload onDataLoaded={setSalesData} />
            
            <div className="mt-16 text-slate-400 text-sm flex items-center gap-8">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Análisis en Tiempo Real</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <span>Gráficos Dinámicos</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-500" />
                <span>Exportación de Reportes</span>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full"
          >
            <Dashboard 
              data={salesData} 
              onReset={() => setSalesData(null)} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

