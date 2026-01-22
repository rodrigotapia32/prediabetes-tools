/**
 * Calculadora de Riesgo de Diabetes
 * Evalúa el riesgo de desarrollar diabetes tipo 2
 */

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';

export default function RiesgoCalculator() {
  const router = useRouter();
  const [respuestas, setRespuestas] = useState({
    edad: '',
    imc: '',
    familia: false,
    actividad: false,
    presion: false,
    prediabetes: false,
  });
  const [resultado, setResultado] = useState<{
    puntaje: number;
    riesgo: 'bajo' | 'moderado' | 'alto';
    mensaje: string;
    color: string;
  } | null>(null);

  const calcularRiesgo = () => {
    let puntaje = 0;

    // Edad
    const edadNum = parseInt(respuestas.edad);
    if (edadNum >= 45) puntaje += 2;
    else if (edadNum >= 35) puntaje += 1;

    // IMC
    const imcNum = parseFloat(respuestas.imc);
    if (imcNum >= 30) puntaje += 3;
    else if (imcNum >= 25) puntaje += 2;

    // Factores adicionales
    if (respuestas.familia) puntaje += 2;
    if (!respuestas.actividad) puntaje += 2;
    if (respuestas.presion) puntaje += 2;
    if (respuestas.prediabetes) puntaje += 5;

    // Determinar riesgo
    let riesgo: 'bajo' | 'moderado' | 'alto';
    let mensaje: string;
    let color: string;

    if (puntaje <= 3) {
      riesgo = 'bajo';
      mensaje = 'Tu riesgo de desarrollar diabetes tipo 2 es bajo. Mantén un estilo de vida saludable.';
      color = '#51cf66';
    } else if (puntaje <= 7) {
      riesgo = 'moderado';
      mensaje =
        'Tienes un riesgo moderado. Considera cambios en estilo de vida y consulta con tu médico.';
      color = '#ffc107';
    } else {
      riesgo = 'alto';
      mensaje =
        'Tienes un riesgo alto. Es importante que consultes con tu médico y consideres cambios significativos en tu estilo de vida.';
      color = '#ff6b6b';
    }

    setResultado({ puntaje, riesgo, mensaje, color });
  };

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
          <h1 className="text-3xl font-bold text-gray-800">Calculadora de Riesgo de Diabetes</h1>
          <p className="text-gray-600 mt-2">
            Evalúa tu riesgo de desarrollar diabetes tipo 2
          </p>
        </div>

        {/* Formulario */}
        <Card className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Responde las siguientes preguntas</h2>

          <div className="space-y-6">
            {/* Edad */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ¿Cuántos años tienes?
              </label>
              <input
                type="number"
                value={respuestas.edad}
                onChange={(e) => setRespuestas({ ...respuestas, edad: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2c5f8d]"
                placeholder="Ej: 45"
                min="18"
                max="100"
              />
            </div>

            {/* IMC */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ¿Cuál es tu IMC? (usa la calculadora de IMC si no lo sabes)
              </label>
              <input
                type="number"
                value={respuestas.imc}
                onChange={(e) => setRespuestas({ ...respuestas, imc: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2c5f8d]"
                placeholder="Ej: 28"
                min="15"
                max="50"
                step="0.1"
              />
            </div>

            {/* Familia */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="familia"
                checked={respuestas.familia}
                onChange={(e) => setRespuestas({ ...respuestas, familia: e.target.checked })}
                className="w-5 h-5 text-[#2c5f8d] rounded focus:ring-2 focus:ring-[#2c5f8d]"
              />
              <label htmlFor="familia" className="text-gray-700">
                ¿Tienes familiares cercanos (padres, hermanos) con diabetes?
              </label>
            </div>

            {/* Actividad */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="actividad"
                checked={respuestas.actividad}
                onChange={(e) => setRespuestas({ ...respuestas, actividad: e.target.checked })}
                className="w-5 h-5 text-[#2c5f8d] rounded focus:ring-2 focus:ring-[#2c5f8d]"
              />
              <label htmlFor="actividad" className="text-gray-700">
                ¿Haces ejercicio regularmente (al menos 30 min, 3 veces por semana)?
              </label>
            </div>

            {/* Presión */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="presion"
                checked={respuestas.presion}
                onChange={(e) => setRespuestas({ ...respuestas, presion: e.target.checked })}
                className="w-5 h-5 text-[#2c5f8d] rounded focus:ring-2 focus:ring-[#2c5f8d]"
              />
              <label htmlFor="presion" className="text-gray-700">
                ¿Tienes presión arterial alta o tomas medicamentos para la presión?
              </label>
            </div>

            {/* Prediabetes */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="prediabetes"
                checked={respuestas.prediabetes}
                onChange={(e) => setRespuestas({ ...respuestas, prediabetes: e.target.checked })}
                className="w-5 h-5 text-[#2c5f8d] rounded focus:ring-2 focus:ring-[#2c5f8d]"
              />
              <label htmlFor="prediabetes" className="text-gray-700">
                ¿Te han diagnosticado prediabetes o tienes valores de glucosa/HbA1c en rango de prediabetes?
              </label>
            </div>

            <Button variant="primary" className="w-full mt-6" onClick={calcularRiesgo}>
              Calcular Riesgo
            </Button>
          </div>
        </Card>

        {/* Resultado */}
        {resultado && (
          <Card className="mb-6 animate-fade-in">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Tu puntaje de riesgo es</p>
              <div className="text-6xl font-bold mb-4" style={{ color: resultado.color }}>
                {resultado.puntaje}
              </div>
              <Badge
                status={resultado.riesgo === 'alto' ? 'diabetes' : resultado.riesgo === 'moderado' ? 'prediabetes' : 'normal'}
                className="text-base px-4 py-2 mb-4"
              >
                Riesgo {resultado.riesgo}
              </Badge>
              <p className="text-gray-700 font-medium">{resultado.mensaje}</p>
            </div>
          </Card>
        )}

        <Alert variant="warning" className="mt-6">
          <strong>Importante:</strong> Esta calculadora es solo una herramienta de referencia. No
          reemplaza una evaluación médica profesional. Consulta siempre con tu médico.
        </Alert>
      </div>
    </div>
  );
}
