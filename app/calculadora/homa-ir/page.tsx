/**
 * Calculadora HOMA-IR
 * Cálculo en tiempo real mientras el usuario escribe
 */

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, ChevronDown, ChevronUp } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Alert } from '@/components/ui/Alert';
import { calculateHomaIR, interpretHomaIR } from '@/lib/utils';
import { addHomaResult } from '@/lib/storage';
import { format } from 'date-fns';

export default function HomaIRCalculator() {
  const router = useRouter();
  const [glucosa, setGlucosa] = useState('');
  const [insulina, setInsulina] = useState('');
  const [resultado, setResultado] = useState<number | null>(null);
  const [interpretacion, setInterpretacion] = useState<ReturnType<typeof interpretHomaIR> | null>(
    null
  );
  const [showExplanation, setShowExplanation] = useState(false);
  const [saved, setSaved] = useState(false);

  // Cálculo en tiempo real
  useEffect(() => {
    const glucosaNum = parseFloat(glucosa);
    const insulinaNum = parseFloat(insulina);

    if (
      !isNaN(glucosaNum) &&
      !isNaN(insulinaNum) &&
      glucosaNum > 0 &&
      insulinaNum > 0 &&
      glucosaNum >= 50 &&
      glucosaNum <= 300 &&
      insulinaNum >= 2 &&
      insulinaNum <= 50
    ) {
      const homaIR = calculateHomaIR(glucosaNum, insulinaNum);
      setResultado(homaIR);
      setInterpretacion(interpretHomaIR(homaIR));
    } else {
      setResultado(null);
      setInterpretacion(null);
    }
  }, [glucosa, insulina]);

  const handleSave = () => {
    if (resultado !== null) {
      const glucosaNum = parseFloat(glucosa);
      const insulinaNum = parseFloat(insulina);
      addHomaResult({
        fecha: new Date().toISOString(),
        glucosa: glucosaNum,
        insulina: insulinaNum,
        resultado,
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  const glucosaError =
    glucosa && (parseFloat(glucosa) < 50 || parseFloat(glucosa) > 300)
      ? 'El valor debe estar entre 50 y 300 mg/dL'
      : undefined;

  const insulinaError =
    insulina && (parseFloat(insulina) < 2 || parseFloat(insulina) > 50)
      ? 'El valor debe estar entre 2 y 50 μU/mL'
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
          <h1 className="text-3xl font-bold text-gray-800">Calculadora HOMA-IR</h1>
          <p className="text-gray-600 mt-2">
            Calcula tu índice de resistencia a la insulina en tiempo real
          </p>
        </div>

        {/* Formulario */}
        <Card className="mb-6">
          <div className="space-y-6">
            <Input
              label="Glucosa en ayunas (mg/dL)"
              type="number"
              placeholder="Ej: 105"
              value={glucosa}
              onChange={(e) => setGlucosa(e.target.value)}
              error={glucosaError}
              min="50"
              max="300"
            />

            <Input
              label="Insulina en ayunas (μU/mL)"
              type="number"
              placeholder="Ej: 12"
              value={insulina}
              onChange={(e) => setInsulina(e.target.value)}
              error={insulinaError}
              min="2"
              max="50"
            />
          </div>
        </Card>

        {/* Resultado */}
        {resultado !== null && interpretacion && (
          <Card className="mb-6 animate-fade-in">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Tu índice HOMA-IR es</p>
              <div
                className="text-6xl font-bold mb-4"
                style={{ color: interpretacion.color }}
              >
                {resultado.toFixed(2)}
              </div>
              <Badge status={interpretacion.status} className="text-base px-4 py-2">
                {interpretacion.message}
              </Badge>
            </div>

            <div className="mt-6 pt-6 border-t">
              <Button
                variant="primary"
                className="w-full"
                onClick={handleSave}
                disabled={saved}
              >
                <Save className="w-4 h-4 mr-2 inline" />
                {saved ? 'Guardado ✓' : 'Guardar este resultado'}
              </Button>
            </div>
          </Card>
        )}

        {/* Explicación */}
        <Card>
          <button
            onClick={() => setShowExplanation(!showExplanation)}
            className="w-full flex items-center justify-between text-left"
          >
            <h3 className="font-semibold text-lg text-gray-800">¿Qué es el HOMA-IR?</h3>
            {showExplanation ? (
              <ChevronUp className="w-5 h-5 text-gray-600" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-600" />
            )}
          </button>

          {showExplanation && (
            <div className="mt-4 text-gray-600 space-y-3 animate-fade-in">
              <p>
                El HOMA-IR (Homeostatic Model Assessment for Insulin Resistance) es un método para
                estimar la resistencia a la insulina.
              </p>
              <p>
                <strong>Fórmula:</strong> (Glucosa en ayunas × Insulina en ayunas) / 405
              </p>
              <p>
                <strong>Interpretación:</strong>
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>
                  <span className="text-[#51cf66]">Normal:</span> &lt; 1.0
                </li>
                <li>
                  <span className="text-[#ffc107]">Resistencia leve:</span> 1.0 - 2.5
                </li>
                <li>
                  <span className="text-[#ff6b6b]">Resistencia significativa:</span> &gt; 2.5
                </li>
              </ul>
            </div>
          )}
        </Card>

        {/* Nota importante */}
        <Alert variant="info" className="mt-6">
          <strong>Nota:</strong> Esta calculadora es una estimación. Tu médico puede hacer cálculos
          más precisos basados en tu historial clínico completo.
        </Alert>
      </div>
    </div>
  );
}
