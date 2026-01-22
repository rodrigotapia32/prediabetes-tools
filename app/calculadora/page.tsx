/**
 * Página de Calculadoras
 * Lista todas las calculadoras disponibles
 */

'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calculator, Activity, Heart } from 'lucide-react';
import { Card } from '@/components/ui/Card';

const calculators = [
  {
    name: 'HOMA-IR',
    description: 'Calcula tu índice de resistencia a la insulina',
    href: '/calculadora/homa-ir',
    icon: Calculator,
    color: 'from-[#2c5f8d] to-[#1e4263]',
  },
  {
    name: 'IMC',
    description: 'Calcula tu Índice de Masa Corporal y riesgo asociado',
    href: '/calculadora/imc',
    icon: Activity,
    color: 'from-green-600 to-green-700',
  },
  {
    name: 'Riesgo de Diabetes',
    description: 'Evalúa tu riesgo de desarrollar diabetes tipo 2',
    href: '/calculadora/riesgo',
    icon: Heart,
    color: 'from-orange-600 to-red-600',
  },
];

export default function CalculadorasPage() {
  const router = useRouter();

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
          <h1 className="text-3xl font-bold text-gray-800">Calculadoras</h1>
          <p className="text-gray-600 mt-2">Herramientas útiles para evaluar tu salud</p>
        </div>

        {/* Grid de Calculadoras */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {calculators.map((calc) => (
            <Link key={calc.name} href={calc.href}>
              <Card className="hover:shadow-xl transition-all transform hover:scale-105">
                <div className={`bg-gradient-to-br ${calc.color} text-white rounded-lg p-4 mb-4 inline-block`}>
                  <calc.icon className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">{calc.name}</h2>
                <p className="text-gray-600">{calc.description}</p>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
