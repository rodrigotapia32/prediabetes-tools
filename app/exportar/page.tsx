/**
 * Página de Exportar/Importar Datos
 * Permite exportar datos a JSON e importarlos
 */

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Download, Upload, Trash2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Alert } from '@/components/ui/Alert';
import { exportData, importData, clearAllData, getStoredData } from '@/lib/storage';

export default function ExportarPage() {
  const router = useRouter();
  const [importSuccess, setImportSuccess] = useState(false);
  const [importError, setImportError] = useState('');
  const [clearSuccess, setClearSuccess] = useState(false);

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prediabetes-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const success = importData(content);
        if (success) {
          setImportSuccess(true);
          setImportError('');
          setTimeout(() => setImportSuccess(false), 3000);
        } else {
          setImportError('El archivo no tiene un formato válido.');
          setImportSuccess(false);
        }
      } catch (error) {
        setImportError('Error al leer el archivo. Asegúrate de que sea un archivo JSON válido.');
        setImportSuccess(false);
      }
    };
    reader.readAsText(file);
    // Reset input
    event.target.value = '';
  };

  const handleClear = () => {
    if (
      confirm(
        '¿Estás seguro de que quieres eliminar TODOS los datos? Esta acción no se puede deshacer.'
      )
    ) {
      clearAllData();
      setClearSuccess(true);
      setTimeout(() => setClearSuccess(false), 3000);
    }
  };

  const data = getStoredData();
  const hasData = data.glucosa.length > 0 || data.homaResults.length > 0;

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-[#2c5f8d] hover:text-[#1e4263] mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Volver
          </button>
          <h1 className="text-3xl font-bold text-gray-800">Exportar e Importar Datos</h1>
          <p className="text-gray-600 mt-2">Gestiona tus datos de forma segura</p>
        </div>

        {/* Resumen de datos */}
        {hasData && (
          <Card className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Resumen de tus Datos</h2>
            <div className="space-y-2 text-gray-700">
              <p>
                <strong>Registros de glucosa:</strong> {data.glucosa.length}
              </p>
              <p>
                <strong>Resultados HOMA-IR:</strong> {data.homaResults.length}
              </p>
            </div>
          </Card>
        )}

        {/* Exportar */}
        <Card className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Download className="w-6 h-6 text-[#2c5f8d]" />
            <h2 className="text-xl font-bold text-gray-800">Exportar Datos</h2>
          </div>
          <p className="text-gray-600 mb-4">
            Descarga todos tus datos en formato JSON para hacer una copia de seguridad.
          </p>
          <Button variant="primary" onClick={handleExport} disabled={!hasData}>
            <Download className="w-4 h-4 mr-2 inline" />
            Exportar Datos
          </Button>
          {!hasData && (
            <p className="text-sm text-gray-500 mt-2">
              No hay datos para exportar. Comienza registrando algunos valores.
            </p>
          )}
        </Card>

        {/* Importar */}
        <Card className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Upload className="w-6 h-6 text-[#2c5f8d]" />
            <h2 className="text-xl font-bold text-gray-800">Importar Datos</h2>
          </div>
          <p className="text-gray-600 mb-4">
            Restaura tus datos desde un archivo JSON previamente exportado.
          </p>
          <div className="space-y-3">
            <label>
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
                id="import-file"
              />
              <label htmlFor="import-file">
                <Button variant="secondary" className="cursor-pointer">
                  <Upload className="w-4 h-4 mr-2 inline" />
                  Seleccionar Archivo JSON
                </Button>
              </label>
            </label>
            {importSuccess && (
              <Alert variant="success" className="animate-fade-in">
                <CheckCircle className="w-5 h-5 mr-2 inline" />
                Datos importados correctamente
              </Alert>
            )}
            {importError && (
              <Alert variant="error" className="animate-fade-in">
                {importError}
              </Alert>
            )}
          </div>
        </Card>

        {/* Limpiar Datos */}
        <Card className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Trash2 className="w-6 h-6 text-[#ff6b6b]" />
            <h2 className="text-xl font-bold text-gray-800">Limpiar Todos los Datos</h2>
          </div>
          <p className="text-gray-600 mb-4">
            Elimina permanentemente todos tus datos. Esta acción no se puede deshacer. Asegúrate de
            exportar tus datos antes de hacer esto.
          </p>
          <Button variant="danger" onClick={handleClear} disabled={!hasData}>
            <Trash2 className="w-4 h-4 mr-2 inline" />
            Eliminar Todos los Datos
          </Button>
          {clearSuccess && (
            <Alert variant="success" className="mt-4 animate-fade-in">
              Todos los datos han sido eliminados.
            </Alert>
          )}
        </Card>

        {/* Información */}
        <Alert variant="info">
          <strong>Nota:</strong> Todos tus datos se almacenan localmente en tu navegador. Si
          limpias el caché del navegador, perderás tus datos. Por eso es importante exportar
          regularmente.
        </Alert>
      </div>
    </div>
  );
}
