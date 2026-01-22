/**
 * Utilidades para manejo de localStorage
 * Gestiona el almacenamiento de datos de glucosa y resultados HOMA-IR
 */

import { AppData, GlucosaRecord, HomaResult } from '@/types';

const STORAGE_KEY = 'prediabetes-app-data';

/**
 * Obtiene todos los datos almacenados
 */
export function getStoredData(): AppData {
  if (typeof window === 'undefined') {
    return { glucosa: [], homaResults: [] };
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return { glucosa: [], homaResults: [] };
    }
    return JSON.parse(stored) as AppData;
  } catch (error) {
    console.error('Error al leer datos del localStorage:', error);
    return { glucosa: [], homaResults: [] };
  }
}

/**
 * Guarda todos los datos en localStorage
 */
export function saveStoredData(data: AppData): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error al guardar datos en localStorage:', error);
  }
}

/**
 * Agrega un registro de glucosa
 */
export function addGlucosaRecord(record: Omit<GlucosaRecord, 'id'>): void {
  const data = getStoredData();
  const newRecord: GlucosaRecord = {
    ...record,
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
  };
  data.glucosa.push(newRecord);
  // Ordenar por fecha descendente
  data.glucosa.sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());
  saveStoredData(data);
}

/**
 * Actualiza un registro de glucosa
 */
export function updateGlucosaRecord(id: string, updates: Partial<GlucosaRecord>): void {
  const data = getStoredData();
  const index = data.glucosa.findIndex((r) => r.id === id);
  if (index !== -1) {
    data.glucosa[index] = { ...data.glucosa[index], ...updates };
    saveStoredData(data);
  }
}

/**
 * Elimina un registro de glucosa
 */
export function deleteGlucosaRecord(id: string): void {
  const data = getStoredData();
  data.glucosa = data.glucosa.filter((r) => r.id !== id);
  saveStoredData(data);
}

/**
 * Obtiene todos los registros de glucosa
 */
export function getGlucosaRecords(): GlucosaRecord[] {
  return getStoredData().glucosa;
}

/**
 * Agrega un resultado de HOMA-IR
 */
export function addHomaResult(result: Omit<HomaResult, 'id'>): void {
  const data = getStoredData();
  const newResult: HomaResult = {
    ...result,
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
  };
  data.homaResults.push(newResult);
  // Ordenar por fecha descendente
  data.homaResults.sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());
  saveStoredData(data);
}

/**
 * Obtiene todos los resultados de HOMA-IR
 */
export function getHomaResults(): HomaResult[] {
  return getStoredData().homaResults;
}

/**
 * Exporta todos los datos a JSON
 */
export function exportData(): string {
  const data = getStoredData();
  return JSON.stringify(data, null, 2);
}

/**
 * Importa datos desde JSON
 */
export function importData(jsonString: string): boolean {
  try {
    const data = JSON.parse(jsonString) as AppData;
    // Validar estructura básica
    if (Array.isArray(data.glucosa) && Array.isArray(data.homaResults)) {
      saveStoredData(data);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error al importar datos:', error);
    return false;
  }
}

/**
 * Limpia todos los datos
 */
export function clearAllData(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}
