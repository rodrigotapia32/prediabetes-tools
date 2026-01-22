/**
 * Página principal (Dashboard)
 * Hero section con acceso rápido a las herramientas principales
 */

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Calculator, TrendingUp, FileText, ArrowRight, BarChart3, Target, Lightbulb } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { getGlucosaRecords, getHomaResults } from '@/lib/storage';
import { calculateProgressInsight, calculateQuickStats, interpretGlucosa } from '@/lib/utils';
import { ProgressInsight } from '@/types';

export default function Home() {
  const [hasData, setHasData] = useState(false);
  const [insight, setInsight] = useState<ProgressInsight | null>(null);
  const [stats, setStats] = useState({
    totalRegistros: 0,
    totalHoma: 0,
    ultimoValor: 0,
    promedio: 0,
  });
  const [consejo, setConsejo] = useState<string | null>(null);

  useEffect(() => {
    const records = getGlucosaRecords();
    const homaResults = getHomaResults();
    setHasData(records.length > 0);

    if (records.length >= 3) {
      setInsight(calculateProgressInsight(records));
    }

    // Estadísticas rápidas
    const quickStats = calculateQuickStats(records);
    setStats({
      totalRegistros: records.length,
      totalHoma: homaResults.length,
      ultimoValor: records.length > 0 ? records[0].valor : 0,
      promedio: quickStats.promedio,
    });

    // Consejo personalizado
    if (records.length > 0) {
      const ultimo = records[0];
      const interpretacion = interpretGlucosa(ultimo.valor);
      if (interpretacion.status === 'diabetes') {
        setConsejo('Tu último valor sugiere diabetes. Es importante que consultes con tu médico lo antes posible.');
      } else if (interpretacion.status === 'prediabetes') {
        setConsejo('Estás en rango de prediabetes. Considera cambios en estilo de vida: ejercicio regular y alimentación balanceada.');
      } else if (quickStats.promedio > 95) {
        setConsejo('Tu promedio está cerca del límite. Mantén hábitos saludables para prevenir prediabetes.');
      } else {
        setConsejo('¡Excelente! Tus valores están en rango normal. Sigue manteniendo hábitos saludables.');
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#2c5f8d] to-[#1e4263] text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Herramientas para Tu Prediabetes
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8">
            Calculadoras útiles, interpretación de valores e insights automáticos
          </p>
        </div>
      </div>

      {/* Insight Principal */}
      {insight && (
        <div className="max-w-4xl mx-auto px-4 mt-8">
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-green-600" />
              <div>
                <h3 className="font-semibold text-lg text-gray-800">
                  {insight.type === 'improvement' && '¡Buenas noticias!'}
                  {insight.type === 'stable' && 'Estado actual'}
                  {insight.type === 'increase' && 'Atención'}
                </h3>
                <p className="text-gray-700">{insight.message}</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Estadísticas Rápidas */}
      {hasData && (
        <div className="max-w-4xl mx-auto px-4 mt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <div className="text-center">
                <BarChart3 className="w-6 h-6 text-[#2c5f8d] mx-auto mb-2" />
                <p className="text-2xl font-bold text-gray-800">{stats.totalRegistros}</p>
                <p className="text-xs text-gray-600">Registros</p>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <Calculator className="w-6 h-6 text-[#2c5f8d] mx-auto mb-2" />
                <p className="text-2xl font-bold text-gray-800">{stats.totalHoma}</p>
                <p className="text-xs text-gray-600">HOMA-IR</p>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <Target className="w-6 h-6 text-[#2c5f8d] mx-auto mb-2" />
                <p className="text-2xl font-bold text-gray-800">{stats.ultimoValor}</p>
                <p className="text-xs text-gray-600">Último valor</p>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <TrendingUp className="w-6 h-6 text-[#2c5f8d] mx-auto mb-2" />
                <p className="text-2xl font-bold text-gray-800">{stats.promedio}</p>
                <p className="text-xs text-gray-600">Promedio</p>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Consejo Personalizado */}
      {consejo && (
        <div className="max-w-4xl mx-auto px-4 mt-6">
          <Card className="bg-blue-50 border-blue-200">
            <div className="flex items-start gap-3">
              <Lightbulb className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-lg text-gray-800 mb-1">Consejo Personalizado</h3>
                <p className="text-gray-700">{consejo}</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Cards de Acceso Rápido */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Calculadoras - Destacada */}
          <Link href="/calculadora">
            <Card className="bg-gradient-to-br from-[#2c5f8d] to-[#1e4263] text-white hover:shadow-xl transition-all transform hover:scale-105">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-white/20 rounded-lg p-3">
                  <Calculator className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Calculadoras</h2>
                  <p className="text-blue-100 text-sm">HOMA-IR, IMC, Riesgo</p>
                </div>
              </div>
              <p className="text-blue-100 mb-4">
                Calcula HOMA-IR, IMC y evalúa tu riesgo de diabetes
              </p>
              <div className="flex items-center text-sm font-medium">
                Ver calculadoras <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </Card>
          </Link>

          {/* Interpretar Valores */}
          <Link href="/interpretacion">
            <Card className="hover:shadow-xl transition-all transform hover:scale-105">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-blue-100 rounded-lg p-3">
                  <FileText className="w-8 h-8 text-[#2c5f8d]" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Interpretar Mis Valores</h2>
                  <p className="text-gray-500 text-sm">Glucosa y HbA1c</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                Entiende qué significan tus valores de glucosa y hemoglobina glicosilada
              </p>
              <div className="flex items-center text-sm font-medium text-[#2c5f8d]">
                Interpretar <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </Card>
          </Link>

          {/* Ver Mi Progreso - Solo si hay datos */}
          {hasData && (
            <Link href="/progreso" className="md:col-span-2">
              <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200 hover:shadow-xl transition-all">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 rounded-lg p-3">
                    <TrendingUp className="w-8 h-8 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-800">Ver Mi Progreso</h2>
                    <p className="text-gray-600">
                      Revisa tus tendencias, estadísticas e insights automáticos
                    </p>
                  </div>
                  <ArrowRight className="w-6 h-6 text-green-600" />
                </div>
              </Card>
            </Link>
          )}
        </div>

        {/* Mensaje motivacional */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 italic">
            "La tendencia a largo plazo es más importante que un día específico"
          </p>
        </div>
      </div>
    </div>
  );
}
