/**
 * Página de Progreso e Insights
 * Muestra gráficos, estadísticas e insights automáticos
 */

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from '@/components/ui/Card';
import { Alert } from '@/components/ui/Alert';
import { getGlucosaRecords, getHomaResults } from '@/lib/storage';
import { calculateProgressInsight, calculateQuickStats, formatDate, interpretHomaIR } from '@/lib/utils';
import { GlucosaRecord, ProgressInsight, HomaResult } from '@/types';
import { format, subDays, parseISO } from 'date-fns';

export default function ProgresoPage() {
  const router = useRouter();
  const [records, setRecords] = useState<GlucosaRecord[]>([]);
  const [homaResults, setHomaResults] = useState<HomaResult[]>([]);
  const [insight, setInsight] = useState<ProgressInsight | null>(null);
  const [stats, setStats] = useState({
    promedio: 0,
    mejorValor: 0,
    diasRegistrados: 0,
  });

  useEffect(() => {
    const allRecords = getGlucosaRecords();
    const allHomaResults = getHomaResults();
    setRecords(allRecords);
    setHomaResults(allHomaResults);

    if (allRecords.length >= 3) {
      setInsight(calculateProgressInsight(allRecords));
    }
    setStats(calculateQuickStats(allRecords));
  }, []);

  // Preparar datos para el gráfico de glucosa (últimos 30 días)
  const chartData = (() => {
    const last30Days = subDays(new Date(), 30);
    const recentRecords = records
      .filter((r) => parseISO(r.fecha) >= last30Days)
      .sort((a, b) => parseISO(a.fecha).getTime() - parseISO(b.fecha).getTime());

    return recentRecords.map((record) => ({
      fecha: format(parseISO(record.fecha), 'dd/MM'),
      valor: record.valor,
      fechaCompleta: record.fecha,
    }));
  })();

  // Preparar datos para el gráfico de HOMA-IR (últimos 30 días)
  const homaChartData = (() => {
    const last30Days = subDays(new Date(), 30);
    const recentHoma = homaResults
      .filter((r) => parseISO(r.fecha) >= last30Days)
      .sort((a, b) => parseISO(a.fecha).getTime() - parseISO(b.fecha).getTime());

    return recentHoma.map((result) => ({
      fecha: format(parseISO(result.fecha), 'dd/MM'),
      resultado: parseFloat(result.resultado.toFixed(2)),
      fechaCompleta: result.fecha,
    }));
  })();

  if (records.length < 3) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-[#2c5f8d] hover:text-[#1e4263] mb-4"
            >
              <ArrowLeft className="w-5 h-5" />
              Volver
            </button>
            <h1 className="text-3xl font-bold text-gray-800">Mi Progreso</h1>
          </div>

          <Card>
            <Alert variant="info">
              Necesitas al menos 3 registros para ver tu progreso. ¡Sigue registrando tus valores
              de glucosa!
            </Alert>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-[#2c5f8d] hover:text-[#1e4263] mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Volver
          </button>
          <h1 className="text-3xl font-bold text-gray-800">Mi Progreso</h1>
          <p className="text-gray-600 mt-2">Tendencias, estadísticas e insights automáticos</p>
        </div>

        {/* Insight Principal */}
        {insight && (
          <Card
            className={`mb-6 animate-fade-in ${
              insight.type === 'improvement'
                ? 'bg-gradient-to-r from-green-50 to-blue-50 border-green-200'
                : insight.type === 'increase'
                  ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200'
                  : 'bg-gray-50 border-gray-200'
            }`}
          >
            <div className="flex items-center gap-4">
              {insight.type === 'improvement' && (
                <TrendingUp className="w-8 h-8 text-green-600" />
              )}
              {insight.type === 'increase' && (
                <TrendingDown className="w-8 h-8 text-yellow-600" />
              )}
              {insight.type === 'stable' && <Minus className="w-8 h-8 text-gray-600" />}
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800 mb-1">
                  {insight.type === 'improvement' && '¡Buenas noticias!'}
                  {insight.type === 'stable' && 'Estado actual'}
                  {insight.type === 'increase' && 'Atención'}
                </h3>
                <p className="text-gray-700 text-lg">{insight.message}</p>
                {insight.type === 'increase' && (
                  <p className="text-gray-600 text-sm mt-2">
                    No te desanimes. La tendencia a largo plazo es lo importante. Consulta con tu
                    médico si es necesario.
                  </p>
                )}
              </div>
            </div>
          </Card>
        )}

        {/* Gráfico */}
        {chartData.length > 0 && (
          <Card className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Tendencia de Glucosa en Ayunas (Últimos 30 días)
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis
                    dataKey="fecha"
                    stroke="#666"
                    style={{ fontSize: '12px' }}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis
                    stroke="#666"
                    style={{ fontSize: '12px' }}
                    label={{ value: 'mg/dL', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e0e0e0',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number | undefined) => value !== undefined ? [`${value} mg/dL`, 'Glucosa'] : ['', '']}
                  />
                  <Line
                    type="monotone"
                    dataKey="valor"
                    stroke="#2c5f8d"
                    strokeWidth={2}
                    dot={{ fill: '#2c5f8d', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        )}

        {/* Gráfico de HOMA-IR */}
        {homaChartData.length > 0 && (
          <Card className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Evolución de HOMA-IR (Últimos 30 días)
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={homaChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis
                    dataKey="fecha"
                    stroke="#666"
                    style={{ fontSize: '12px' }}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis
                    stroke="#666"
                    style={{ fontSize: '12px' }}
                    label={{ value: 'HOMA-IR', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e0e0e0',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number | undefined) => {
                      if (value === undefined) return ['', ''];
                      const interpretation = interpretHomaIR(value);
                      return [`${value.toFixed(2)} (${interpretation.message})`, 'HOMA-IR'];
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="resultado"
                    stroke="#ff6b6b"
                    strokeWidth={2}
                    dot={{ fill: '#ff6b6b', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  {/* Línea de referencia para HOMA-IR = 1.0 */}
                  <Line
                    type="monotone"
                    dataKey={() => 1.0}
                    stroke="#51cf66"
                    strokeDasharray="5 5"
                    strokeWidth={1}
                    dot={false}
                    name="Normal (< 1.0)"
                  />
                  {/* Línea de referencia para HOMA-IR = 2.5 */}
                  <Line
                    type="monotone"
                    dataKey={() => 2.5}
                    stroke="#ffc107"
                    strokeDasharray="5 5"
                    strokeWidth={1}
                    dot={false}
                    name="Resistencia leve (1.0-2.5)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-4 h-0.5 bg-[#51cf66] border-dashed border-t-2"></div>
                <span>Normal (&lt; 1.0)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-0.5 bg-[#ffc107] border-dashed border-t-2"></div>
                <span>Resistencia leve (1.0-2.5)</span>
              </div>
            </div>
          </Card>
        )}

        {/* Estadísticas Rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-1">Promedio Actual</p>
              <p className="text-3xl font-bold text-[#2c5f8d]">{stats.promedio} mg/dL</p>
              <p className="text-xs text-gray-500 mt-1">Último mes</p>
            </div>
          </Card>

          <Card>
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-1">Mejor Valor</p>
              <p className="text-3xl font-bold text-[#51cf66]">{stats.mejorValor} mg/dL</p>
              <p className="text-xs text-gray-500 mt-1">Registrado</p>
            </div>
          </Card>

          <Card>
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-1">Días Registrados</p>
              <p className="text-3xl font-bold text-gray-800">{stats.diasRegistrados}</p>
              <p className="text-xs text-gray-500 mt-1">Este mes</p>
            </div>
          </Card>
        </div>

        {/* Insights Automáticos */}
        {records.length >= 7 && (
          <Card>
            <h2 className="text-xl font-bold text-gray-800 mb-4">Insights Automáticos</h2>
            <div className="space-y-3">
              {insight?.type === 'improvement' && (
                <Alert variant="success">
                  <strong>¡Excelente progreso!</strong> Tu promedio ha mejorado este mes. Sigue
                  así.
                </Alert>
              )}

              {chartData.length >= 5 && (
                <Alert variant="info">
                  <strong>Análisis de tendencia:</strong> Tienes {chartData.length} registros en
                  los últimos 30 días. La tendencia a largo plazo es más importante que un día
                  específico.
                </Alert>
              )}

              {stats.mejorValor < 100 && (
                <Alert variant="success">
                  <strong>¡Felicitaciones!</strong> Has logrado valores normales. Mantén este
                  progreso.
                </Alert>
              )}
            </div>
          </Card>
        )}

        {/* Mensaje motivacional */}
        <Alert variant="info" className="mt-6">
          <strong>Recordatorio:</strong> La tendencia a largo plazo es más importante que un día
          específico. No te obsesiones con valores individuales.
        </Alert>
      </div>
    </div>
  );
}
