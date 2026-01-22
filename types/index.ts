/**
 * Tipos TypeScript para la aplicación de prediabetes
 */

// Registro de glucosa
export interface GlucosaRecord {
  id: string;
  fecha: string; // ISO date string
  valor: number; // mg/dL
  nota?: string;
}

// Resultado de HOMA-IR
export interface HomaResult {
  id: string;
  fecha: string; // ISO date string
  glucosa: number; // mg/dL
  insulina: number; // μU/mL
  resultado: number; // HOMA-IR calculado
}

// Estructura de datos en localStorage
export interface AppData {
  glucosa: GlucosaRecord[];
  homaResults: HomaResult[];
}

// Estado de interpretación
export type InterpretationStatus = 'normal' | 'prediabetes' | 'diabetes';

// Insight de progreso
export interface ProgressInsight {
  type: 'improvement' | 'stable' | 'increase';
  message: string;
  percentage?: number;
}
