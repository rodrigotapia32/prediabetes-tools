/**
 * Página de Ayuda
 * FAQ breve y consejos de uso
 */

'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft, HelpCircle, Lightbulb, AlertCircle } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Alert } from '@/components/ui/Alert';

export default function AyudaPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-[#2c5f8d] hover:text-[#1e4263] mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Volver
          </button>
          <h1 className="text-3xl font-bold text-gray-800">Ayuda y Preguntas Frecuentes</h1>
          <p className="text-gray-600 mt-2">Encuentra respuestas a tus preguntas</p>
        </div>

        {/* FAQ */}
        <Card className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <HelpCircle className="w-6 h-6 text-[#2c5f8d]" />
            <h2 className="text-2xl font-bold text-gray-800">Preguntas Frecuentes</h2>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg text-gray-800 mb-2">
                ¿Qué es el HOMA-IR?
              </h3>
              <p className="text-gray-600">
                El HOMA-IR (Homeostatic Model Assessment for Insulin Resistance) es un método para
                estimar la resistencia a la insulina. Se calcula usando tus valores de glucosa e
                insulina en ayunas. Un valor alto indica mayor resistencia a la insulina.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg text-gray-800 mb-2">
                ¿Con qué frecuencia debo medir mi glucosa?
              </h3>
              <p className="text-gray-600">
                No necesitas medir todos los días. 2-3 veces por semana es suficiente para tener
                una buena idea de tu tendencia. Lo importante es la consistencia y la tendencia a
                largo plazo, no un valor específico.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg text-gray-800 mb-2">
                ¿Qué significan los colores en los resultados?
              </h3>
              <p className="text-gray-600">
                <span className="text-[#51cf66] font-semibold">Verde:</span> Valores normales.
                <br />
                <span className="text-[#ffc107] font-semibold">Amarillo:</span> Rango de
                prediabetes.
                <br />
                <span className="text-[#ff6b6b] font-semibold">Rojo:</span> Rango de diabetes.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg text-gray-800 mb-2">
                ¿Mis datos se guardan de forma segura?
              </h3>
              <p className="text-gray-600">
                Todos tus datos se guardan localmente en tu navegador (localStorage). No se envían
                a ningún servidor. Puedes exportar tus datos en cualquier momento para hacer una
                copia de seguridad.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg text-gray-800 mb-2">
                ¿Puedo usar esta herramienta como diagnóstico?
              </h3>
              <p className="text-gray-600">
                <strong>No.</strong> Esta herramienta es solo para referencia y seguimiento. Siempre
                consulta con tu médico para un diagnóstico y tratamiento adecuado.
              </p>
            </div>
          </div>
        </Card>

        {/* Consejos de Uso */}
        <Card className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Lightbulb className="w-6 h-6 text-[#ffc107]" />
            <h2 className="text-2xl font-bold text-gray-800">Consejos de Uso</h2>
          </div>

          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-[#2c5f8d] text-white rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <p className="text-gray-700">
                  <strong>Usa la calculadora HOMA-IR</strong> cuando tengas resultados de laboratorio
                  con glucosa e insulina en ayunas.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-[#2c5f8d] text-white rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <p className="text-gray-700">
                  <strong>Interpreta tus valores</strong> para entender qué significan tus resultados
                  de glucosa y HbA1c.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-[#2c5f8d] text-white rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <p className="text-gray-700">
                  <strong>Registra tus valores</strong> de forma consistente (2-3 veces por semana)
                  para ver tendencias.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-[#2c5f8d] text-white rounded-full flex items-center justify-center font-bold">
                4
              </div>
              <div>
                <p className="text-gray-700">
                  <strong>Revisa tu progreso</strong> regularmente para ver insights automáticos y
                  tendencias.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-[#2c5f8d] text-white rounded-full flex items-center justify-center font-bold">
                5
              </div>
              <div>
                <p className="text-gray-700">
                  <strong>Exporta tus datos</strong> periódicamente para tener una copia de seguridad.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Advertencia Importante */}
        <Alert variant="warning">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <div>
              <strong>Importante:</strong> Esta herramienta es solo para referencia y seguimiento.
              No reemplaza la consulta médica. Siempre consulta con un profesional de la salud para
              diagnóstico y tratamiento.
            </div>
          </div>
        </Alert>
      </div>
    </div>
  );
}
