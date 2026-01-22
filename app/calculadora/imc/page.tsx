/**
 * Calculadora de IMC (Índice de Masa Corporal)
 * Calcula IMC y evalúa riesgo asociado con prediabetes/diabetes
 */

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Alert } from '@/components/ui/Alert';

export default function IMCCalculator() {
  const router = useRouter();
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [imc, setImc] = useState<number | null>(null);
  const [categoria, setCategoria] = useState<{
    nombre: string;
    color: string;
    riesgo: string;
  } | null>(null);

  useEffect(() => {
    const pesoNum = parseFloat(peso);
    const alturaNum = parseFloat(altura);

    if (!isNaN(pesoNum) && !isNaN(alturaNum) && pesoNum > 0 && alturaNum > 0) {
      // IMC = peso (kg) / altura (m)²
      const alturaMetros = alturaNum / 100;
      const imcCalculado = pesoNum / (alturaMetros * alturaMetros);
      setImc(imcCalculado);

      // Categorización
      if (imcCalculado < 18.5) {
        setCategoria({
          nombre: 'Bajo peso',
          color: '#51cf66',
          riesgo: 'Bajo riesgo de prediabetes/diabetes',
        });
      } else if (imcCalculado < 25) {
        setCategoria({
          nombre: 'Peso normal',
          color: '#51cf66',
          riesgo: 'Riesgo normal de prediabetes/diabetes',
        });
      } else if (imcCalculado < 30) {
        setCategoria({
          nombre: 'Sobrepeso',
          color: '#ffc107',
          riesgo: 'Riesgo aumentado de prediabetes/diabetes',
        });
      } else if (imcCalculado < 35) {
        setCategoria({
          nombre: 'Obesidad grado I',
          color: '#ff6b6b',
          riesgo: 'Riesgo alto de prediabetes/diabetes',
        });
      } else if (imcCalculado < 40) {
        setCategoria({
          nombre: 'Obesidad grado II',
          color: '#ff6b6b',
          riesgo: 'Riesgo muy alto de prediabetes/diabetes',
        });
      } else {
        setCategoria({
          nombre: 'Obesidad grado III',
          color: '#ff6b6b',
          riesgo: 'Riesgo muy alto de prediabetes/diabetes',
        });
      }
    } else {
      setImc(null);
      setCategoria(null);
    }
  }, [peso, altura]);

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
          <h1 className="text-3xl font-bold text-gray-800">Calculadora de IMC</h1>
          <p className="text-gray-600 mt-2">
            Calcula tu Índice de Masa Corporal y evalúa tu riesgo
          </p>
        </div>

        {/* Formulario */}
        <Card className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Peso (kg)"
              type="number"
              placeholder="Ej: 70"
              value={peso}
              onChange={(e) => setPeso(e.target.value)}
              min="1"
              max="300"
            />

            <Input
              label="Altura (cm)"
              type="number"
              placeholder="Ej: 170"
              value={altura}
              onChange={(e) => setAltura(e.target.value)}
              min="50"
              max="250"
            />
          </div>
        </Card>

        {/* Resultado */}
        {imc !== null && categoria && (
          <Card className="mb-6 animate-fade-in">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Tu IMC es</p>
              <div className="text-6xl font-bold mb-4" style={{ color: categoria.color }}>
                {imc.toFixed(1)}
              </div>
              <Badge
                status={imc >= 30 ? 'diabetes' : imc >= 25 ? 'prediabetes' : 'normal'}
                className="text-base px-4 py-2 mb-4"
              >
                {categoria.nombre}
              </Badge>
              <p className="text-gray-700 font-medium">{categoria.riesgo}</p>
            </div>
          </Card>
        )}

        {/* Tabla de Referencia */}
        <Card>
          <h2 className="text-xl font-bold text-gray-800 mb-4">Clasificación del IMC</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="pb-3 pr-4 font-semibold text-gray-800">IMC</th>
                  <th className="pb-3 px-4 font-semibold text-gray-800">Clasificación</th>
                  <th className="pb-3 pl-4 font-semibold text-gray-800">Riesgo</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-3 pr-4 text-gray-700">&lt; 18.5</td>
                  <td className="py-3 px-4">
                    <span className="text-[#51cf66] font-semibold">Bajo peso</span>
                  </td>
                  <td className="py-3 pl-4 text-gray-600 text-sm">Bajo</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 pr-4 text-gray-700">18.5 - 24.9</td>
                  <td className="py-3 px-4">
                    <span className="text-[#51cf66] font-semibold">Peso normal</span>
                  </td>
                  <td className="py-3 pl-4 text-gray-600 text-sm">Normal</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 pr-4 text-gray-700">25 - 29.9</td>
                  <td className="py-3 px-4">
                    <span className="text-[#ffc107] font-semibold">Sobrepeso</span>
                  </td>
                  <td className="py-3 pl-4 text-gray-600 text-sm">Aumentado</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 pr-4 text-gray-700">30 - 34.9</td>
                  <td className="py-3 px-4">
                    <span className="text-[#ff6b6b] font-semibold">Obesidad I</span>
                  </td>
                  <td className="py-3 pl-4 text-gray-600 text-sm">Alto</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 pr-4 text-gray-700">35 - 39.9</td>
                  <td className="py-3 px-4">
                    <span className="text-[#ff6b6b] font-semibold">Obesidad II</span>
                  </td>
                  <td className="py-3 pl-4 text-gray-600 text-sm">Muy alto</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-gray-700">≥ 40</td>
                  <td className="py-3 px-4">
                    <span className="text-[#ff6b6b] font-semibold">Obesidad III</span>
                  </td>
                  <td className="py-3 pl-4 text-gray-600 text-sm">Muy alto</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>

        <Alert variant="info" className="mt-6">
          <strong>Nota:</strong> El IMC es una herramienta de referencia. Consulta con tu médico
          para una evaluación completa de tu salud.
        </Alert>
      </div>
    </div>
  );
}
