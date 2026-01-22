/**
 * Utilidades generales para cálculos y formateo
 */

import { format } from 'date-fns';
import { InterpretationStatus, ProgressInsight, GlucosaRecord } from '@/types';

/**
 * Calcula el HOMA-IR
 * Fórmula: (Glucosa en ayunas × Insulina en ayunas) / 405
 */
export function calculateHomaIR(glucosa: number, insulina: number): number {
  return (glucosa * insulina) / 405;
}

/**
 * Interpreta el valor de HOMA-IR
 */
export function interpretHomaIR(homaIR: number): {
  status: InterpretationStatus;
  message: string;
  color: string;
} {
  if (homaIR < 1.0) {
    return {
      status: 'normal',
      message: 'Normal (< 1.0)',
      color: '#51cf66',
    };
  } else if (homaIR <= 2.5) {
    return {
      status: 'prediabetes',
      message: 'Resistencia leve (1.0-2.5)',
      color: '#ffc107',
    };
  } else {
    return {
      status: 'diabetes',
      message: 'Resistencia significativa (> 2.5)',
      color: '#ff6b6b',
    };
  }
}

/**
 * Interpreta la glucosa en ayunas
 */
export function interpretGlucosa(glucosa: number): {
  status: InterpretationStatus;
  message: string;
  color: string;
  contextualMessage: string;
} {
  if (glucosa < 100) {
    return {
      status: 'normal',
      message: 'Normal (< 100 mg/dL)',
      color: '#51cf66',
      contextualMessage: '¡Excelente! Tu glucosa está en rango normal.',
    };
  } else if (glucosa < 126) {
    return {
      status: 'prediabetes',
      message: 'Prediabetes (100-125 mg/dL)',
      color: '#ffc107',
      contextualMessage:
        'Estás en rango de prediabetes. Consulta con tu médico y considera cambios en estilo de vida.',
    };
  } else {
    return {
      status: 'diabetes',
      message: 'Diabetes (≥ 126 mg/dL)',
      color: '#ff6b6b',
      contextualMessage:
        'Este valor sugiere diabetes. Es importante que consultes con tu médico lo antes posible.',
    };
  }
}

/**
 * Interpreta la hemoglobina glicosilada (HbA1c)
 */
export function interpretHbA1c(hba1c: number): {
  status: InterpretationStatus;
  message: string;
  color: string;
  contextualMessage: string;
} {
  if (hba1c < 5.7) {
    return {
      status: 'normal',
      message: 'Normal (< 5.7%)',
      color: '#51cf66',
      contextualMessage: '¡Excelente! Tu HbA1c está en rango normal.',
    };
  } else if (hba1c < 6.5) {
    return {
      status: 'prediabetes',
      message: 'Prediabetes (5.7-6.4%)',
      color: '#ffc107',
      contextualMessage:
        'Estás en rango de prediabetes. Consulta con tu médico y considera cambios en estilo de vida.',
    };
  } else {
    return {
      status: 'diabetes',
      message: 'Diabetes (≥ 6.5%)',
      color: '#ff6b6b',
      contextualMessage:
        'Este valor sugiere diabetes. Es importante que consultes con tu médico lo antes posible.',
    };
  }
}

/**
 * Formatea una fecha para mostrar
 */
export function formatDate(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, 'dd/MM/yyyy');
}

/**
 * Calcula insights de progreso
 */
export function calculateProgressInsight(records: GlucosaRecord[]): ProgressInsight | null {
  if (records.length < 3) {
    return null;
  }

  // Obtener registros del último mes
  const now = new Date();
  const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
  const lastMonthRecords = records.filter(
    (r) => new Date(r.fecha) >= lastMonth && new Date(r.fecha) <= now
  );

  // Obtener registros del mes anterior
  const previousMonth = new Date(now.getFullYear(), now.getMonth() - 2, now.getDate());
  const previousMonthRecords = records.filter(
    (r) => new Date(r.fecha) >= previousMonth && new Date(r.fecha) < lastMonth
  );

  if (lastMonthRecords.length === 0 || previousMonthRecords.length === 0) {
    return {
      type: 'stable',
      message: 'Tu promedio está estable',
    };
  }

  const lastMonthAvg =
    lastMonthRecords.reduce((sum, r) => sum + r.valor, 0) / lastMonthRecords.length;
  const previousMonthAvg =
    previousMonthRecords.reduce((sum, r) => sum + r.valor, 0) / previousMonthRecords.length;

  const difference = ((lastMonthAvg - previousMonthAvg) / previousMonthAvg) * 100;

  if (difference < -5) {
    // Mejoró más del 5%
    return {
      type: 'improvement',
      message: `Tu promedio mejoró ${Math.abs(difference).toFixed(0)}% este mes`,
      percentage: Math.abs(difference),
    };
  } else if (difference > 5) {
    // Subió más del 5%
    return {
      type: 'increase',
      message: `Tu promedio subió ${difference.toFixed(0)}%`,
      percentage: difference,
    };
  } else {
    return {
      type: 'stable',
      message: 'Tu promedio está estable',
    };
  }
}

/**
 * Calcula estadísticas rápidas
 */
export function calculateQuickStats(records: GlucosaRecord[]) {
  if (records.length === 0) {
    return {
      promedio: 0,
      mejorValor: 0,
      diasRegistrados: 0,
    };
  }

  // Último mes
  const now = new Date();
  const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
  const lastMonthRecords = records.filter(
    (r) => new Date(r.fecha) >= lastMonth && new Date(r.fecha) <= now
  );

  const promedio =
    lastMonthRecords.length > 0
      ? lastMonthRecords.reduce((sum, r) => sum + r.valor, 0) / lastMonthRecords.length
      : records.reduce((sum, r) => sum + r.valor, 0) / records.length;

  const mejorValor = Math.min(...records.map((r) => r.valor));

  // Días únicos registrados este mes
  const diasUnicos = new Set(
    lastMonthRecords.map((r) => format(new Date(r.fecha), 'yyyy-MM-dd'))
  ).size;

  return {
    promedio: Math.round(promedio),
    mejorValor,
    diasRegistrados: diasUnicos,
  };
}
