/**
 * Interpretador de Valores
 * Interpreta glucosa en ayunas y hemoglobina glicosilada (HbA1c)
 */

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Alert } from '@/components/ui/Alert';
import { interpretGlucosa, interpretHbA1c } from '@/lib/utils';

export default function InterpretationPage() {
  const router = useRouter();
  const [glucosa, setGlucosa] = useState('');
  const [hba1c, setHba1c] = useState('');

  const glucosaNum = parseFloat(glucosa);
  const hba1cNum = parseFloat(hba1c);

  const glucosaResult =
    !isNaN(glucosaNum) && glucosaNum > 0 && glucosaNum >= 50 && glucosaNum <= 300
      ? interpretGlucosa(glucosaNum)
      : null;

  const hba1cResult =
    !isNaN(hba1cNum) && hba1cNum > 0 && hba1cNum >= 3 && hba1cNum <= 15
      ? interpretHbA1c(hba1cNum)
      : null;

  const glucosaError =
    glucosa && (isNaN(glucosaNum) || glucosaNum < 50 || glucosaNum > 300)
      ? 'El valor debe estar entre 50 y 300 mg/dL'
      : undefined;

  const hba1cError =
    hba1c && (isNaN(hba1cNum) || hba1cNum < 3 || hba1cNum > 15)
      ? 'El valor debe estar entre 3 y 15%'
      : undefined;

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
          <h1 className="text-3xl font-bold text-gray-800">Interpretar Mis Valores</h1>
          <p className="text-gray-600 mt-2">
            Entiende qué significan tus valores de glucosa y hemoglobina glicosilada
          </p>
        </div>

        {/* Sección 1: Glucosa en Ayunas */}
        <Card className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Glucosa en Ayunas</h2>
          <div className="space-y-4">
            <Input
              label="Ingresa tu valor (mg/dL)"
              type="number"
              placeholder="Ej: 105"
              value={glucosa}
              onChange={(e) => setGlucosa(e.target.value)}
              error={glucosaError}
              min="50"
              max="300"
            />

            {glucosaResult && (
              <div className="mt-6 p-4 rounded-lg animate-fade-in" style={{ backgroundColor: `${glucosaResult.color}20` }}>
                <div className="flex items-center justify-between mb-3">
                  <Badge status={glucosaResult.status} className="text-base px-4 py-2">
                    {glucosaResult.message}
                  </Badge>
                  <div
                    className="text-3xl font-bold"
                    style={{ color: glucosaResult.color }}
                  >
                    {glucosaNum} mg/dL
                  </div>
                </div>
                <p className="text-gray-700">{glucosaResult.contextualMessage}</p>
              </div>
            )}
          </div>
        </Card>

        {/* Sección 2: Hemoglobina Glicosilada */}
        <Card className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Hemoglobina Glicosilada (HbA1c)
          </h2>
          <div className="space-y-4">
            <Input
              label="Ingresa tu valor (%)"
              type="number"
              placeholder="Ej: 5.8"
              value={hba1c}
              onChange={(e) => setHba1c(e.target.value)}
              error={hba1cError}
              min="3"
              max="15"
              step="0.1"
            />

            {hba1cResult && (
              <div className="mt-6 p-4 rounded-lg animate-fade-in" style={{ backgroundColor: `${hba1cResult.color}20` }}>
                <div className="flex items-center justify-between mb-3">
                  <Badge status={hba1cResult.status} className="text-base px-4 py-2">
                    {hba1cResult.message}
                  </Badge>
                  <div
                    className="text-3xl font-bold"
                    style={{ color: hba1cResult.color }}
                  >
                    {hba1cNum}%
                  </div>
                </div>
                <p className="text-gray-700">{hba1cResult.contextualMessage}</p>
              </div>
            )}
          </div>
        </Card>

        {/* Tabla de Referencia */}
        <Card>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Tabla de Referencia</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="pb-3 pr-4 font-semibold text-gray-800">Parámetro</th>
                  <th className="pb-3 px-4 font-semibold text-gray-800">Normal</th>
                  <th className="pb-3 px-4 font-semibold text-gray-800">Prediabetes</th>
                  <th className="pb-3 pl-4 font-semibold text-gray-800">Diabetes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-3 pr-4 font-medium text-gray-700">Glucosa en ayunas</td>
                  <td className="py-3 px-4">
                    <span className="text-[#51cf66] font-semibold">&lt; 100 mg/dL</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-[#ffc107] font-semibold">100-125 mg/dL</span>
                  </td>
                  <td className="py-3 pl-4">
                    <span className="text-[#ff6b6b] font-semibold">≥ 126 mg/dL</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium text-gray-700">HbA1c</td>
                  <td className="py-3 px-4">
                    <span className="text-[#51cf66] font-semibold">&lt; 5.7%</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-[#ffc107] font-semibold">5.7-6.4%</span>
                  </td>
                  <td className="py-3 pl-4">
                    <span className="text-[#ff6b6b] font-semibold">≥ 6.5%</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>

        {/* Mensaje informativo */}
        <Alert variant="info" className="mt-6">
          <strong>Importante:</strong> Estos valores son solo una guía. Siempre consulta con tu
          médico para un diagnóstico y tratamiento adecuado.
        </Alert>
      </div>
    </div>
  );
}
