import React, { useCallback } from 'react';
import * as XLSX from 'xlsx';
import Papa from 'papaparse';
import { Upload, FileSpreadsheet, AlertCircle } from 'lucide-react';
import { SalesData } from '../types';
import { cn } from '../lib/utils';
import { parse, isValid } from 'date-fns';

interface FileUploadProps {
  onDataLoaded: (data: SalesData[]) => void;
  className?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onDataLoaded, className }) => {
  const [isDragging, setIsDragging] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const processFile = async (file: File) => {
    setError(null);
    const extension = file.name.split('.').pop()?.toLowerCase();

    try {
      if (extension === 'csv') {
        Papa.parse(file, {
          header: true,
          skipEmptyLines: true,
          dynamicTyping: true,
          complete: (results) => {
            const parsedData = transformData(results.data as any[]);
            if (parsedData.length === 0) {
              setError('No se encontraron datos válidos. Verifique los nombres de las columnas y el formato de fecha.');
            } else {
              onDataLoaded(parsedData);
            }
          },
          error: (err) => setError(`Error al leer CSV: ${err.message}`),
        });
      } else if (['xls', 'xlsx'].includes(extension || '')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const data = new Uint8Array(e.target?.result as ArrayBuffer);
            const workbook = XLSX.read(data, { type: 'array', cellDates: true });
            const firstSheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[firstSheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet);
            const parsedData = transformData(jsonData as any[]);
            if (parsedData.length === 0) {
              setError('No se encontraron datos válidos. Verifique los nombres de las columnas y el formato de fecha.');
            } else {
              onDataLoaded(parsedData);
            }
          } catch (err) {
            setError('Error al procesar el archivo Excel.');
            console.error(err);
          }
        };
        reader.readAsArrayBuffer(file);
      } else {
        setError('Formato de archivo no soportado. Use .csv, .xls o .xlsx');
      }
    } catch (err) {
      setError('Error al procesar el archivo. Verifique el formato.');
      console.error(err);
    }
  };

  const transformData = (raw: any[]): SalesData[] => {
    const findKey = (obj: any, possibleKeys: string[]) => {
      const keys = Object.keys(obj);
      return keys.find(k => possibleKeys.some(pk => k.toLowerCase().trim() === pk.toLowerCase().trim()));
    };

    return raw.map((item) => {
      const clienteKey = findKey(item, ['Cliente', 'cliente', 'Customer']);
      const paisKey = findKey(item, ['País', 'Pais', 'Country', 'país']);
      const canalKey = findKey(item, ['Canal', 'Channel']);
      const pagoKey = findKey(item, ['forma de pago', 'forma_pago', 'Payment Method', 'pago']);
      const productoKey = findKey(item, ['producto', 'Producto', 'Product']);
      const vendedorKey = findKey(item, ['vendedor', 'Vendedor', 'Seller', 'Salesperson']);
      const fechaKey = findKey(item, ['fecha', 'Fecha', 'Date']);
      const ventasKey = findKey(item, ['ventas', 'Ventas', 'Sales', 'Total']);
      const cantidadKey = findKey(item, ['cantidad', 'Cantidad', 'Quantity', 'Qty']);

      let fecha: Date;
      const rawFecha = item[fechaKey || ''];
      
      if (rawFecha instanceof Date) {
        fecha = rawFecha;
      } else if (typeof rawFecha === 'number') {
        fecha = new Date((rawFecha - 25569) * 86400 * 1000);
      } else if (typeof rawFecha === 'string') {
        // Try common formats
        const formats = ['dd/MM/yyyy', 'MM/dd/yyyy', 'yyyy-MM-dd', 'dd-MM-yyyy'];
        let parsedDate = new Date(rawFecha);
        
        if (!isValid(parsedDate)) {
          for (const fmt of formats) {
            const d = parse(rawFecha, fmt, new Date());
            if (isValid(d)) {
              parsedDate = d;
              break;
            }
          }
        }
        fecha = parsedDate;
      } else {
        fecha = new Date(rawFecha);
      }

      const parseNumber = (val: any) => {
        if (typeof val === 'number') return val;
        if (typeof val === 'string') {
          // Remove currency symbols (including COP, $, €) and handle commas as decimals if needed
          const clean = val.replace(/[€$]|COP/gi, '').replace(',', '.').trim();
          return parseFloat(clean);
        }
        return 0;
      };

      return {
        Cliente: String(item[clienteKey || ''] || ''),
        País: String(item[paisKey || ''] || ''),
        Canal: String(item[canalKey || ''] || ''),
        "forma de pago": String(item[pagoKey || ''] || ''),
        producto: String(item[productoKey || ''] || ''),
        vendedor: String(item[vendedorKey || ''] || ''),
        fecha,
        ventas: parseNumber(item[ventasKey || '']),
        cantidad: parseNumber(item[cantidadKey || '']),
      };
    }).filter(item => 
      isValid(item.fecha) && 
      item.Cliente !== '' && 
      !isNaN(item.ventas)
    );
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  return (
    <div className={cn("w-full max-w-2xl mx-auto", className)}>
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "relative border-2 border-dashed rounded-2xl p-12 transition-all duration-300 flex flex-col items-center justify-center gap-4 cursor-pointer",
          isDragging ? "border-blue-500 bg-blue-50" : "border-slate-200 hover:border-blue-400 hover:bg-slate-50",
          error ? "border-red-300 bg-red-50" : ""
        )}
        onClick={() => document.getElementById('fileInput')?.click()}
      >
        <input
          id="fileInput"
          type="file"
          accept=".csv, .xls, .xlsx"
          className="hidden"
          onChange={handleFileChange}
        />
        
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
          <Upload size={32} />
        </div>

        <div className="text-center">
          <h3 className="text-xl font-semibold text-slate-800">Cargar Datos de Ventas</h3>
          <p className="text-slate-500 mt-1">Arrastra tu archivo Excel o CSV aquí</p>
          <p className="text-xs text-slate-400 mt-2 uppercase tracking-widest font-medium">.XLSX, .XLS, .CSV</p>
        </div>

        {error && (
          <div className="flex items-center gap-2 text-red-600 bg-red-100 px-4 py-2 rounded-lg mt-4 animate-in fade-in slide-in-from-top-2">
            <AlertCircle size={18} />
            <span className="text-sm font-medium">{error}</span>
          </div>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
          <FileSpreadsheet className="mx-auto text-emerald-500 mb-2" size={24} />
          <p className="text-xs font-semibold text-slate-400 uppercase">Columnas Requeridas</p>
          <p className="text-sm text-slate-600 mt-1">Cliente, País, Canal, Producto...</p>
        </div>
        <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
          <Upload className="mx-auto text-blue-500 mb-2" size={24} />
          <p className="text-xs font-semibold text-slate-400 uppercase">Procesamiento</p>
          <p className="text-sm text-slate-600 mt-1">Automático e Instantáneo</p>
        </div>
        <div className="p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
          <AlertCircle className="mx-auto text-amber-500 mb-2" size={24} />
          <p className="text-xs font-semibold text-slate-400 uppercase">Seguridad</p>
          <p className="text-sm text-slate-600 mt-1">Datos procesados localmente</p>
        </div>
      </div>
    </div>
  );
};
