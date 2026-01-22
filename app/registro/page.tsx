/**
 * Registro Simple de Glucosa
 * Formulario minimalista para registrar valores de glucosa
 */

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Edit, Trash2, Check, X } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Alert } from '@/components/ui/Alert';
import {
  getGlucosaRecords,
  addGlucosaRecord,
  updateGlucosaRecord,
  deleteGlucosaRecord,
} from '@/lib/storage';
import { formatDate } from '@/lib/utils';
import { GlucosaRecord } from '@/types';
import { format } from 'date-fns';

// Esquema de validación
const registroSchema = z.object({
  fecha: z.string().min(1, 'La fecha es requerida'),
  valor: z
    .number()
    .min(50, 'El valor debe ser al menos 50 mg/dL')
    .max(300, 'El valor no puede ser mayor a 300 mg/dL'),
  nota: z.string().optional(),
});

type RegistroFormData = z.infer<typeof registroSchema>;

export default function RegistroPage() {
  const router = useRouter();
  const [records, setRecords] = useState<GlucosaRecord[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<RegistroFormData>({
    resolver: zodResolver(registroSchema),
    defaultValues: {
      fecha: format(new Date(), 'yyyy-MM-dd'),
      valor: undefined,
      nota: '',
    },
  });

  // Cargar registros
  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = () => {
    const allRecords = getGlucosaRecords();
    setRecords(allRecords);
  };

  // Guardar nuevo registro
  const onSubmit = (data: RegistroFormData) => {
    if (editingId) {
      // Actualizar registro existente
      updateGlucosaRecord(editingId, {
        fecha: data.fecha,
        valor: data.valor,
        nota: data.nota || undefined,
      });
      setEditingId(null);
      setSuccessMessage('Registro actualizado correctamente');
    } else {
      // Nuevo registro
      addGlucosaRecord({
        fecha: new Date(data.fecha).toISOString(),
        valor: data.valor,
        nota: data.nota || undefined,
      });
      setSuccessMessage('Registro guardado correctamente');
    }
    reset({
      fecha: format(new Date(), 'yyyy-MM-dd'),
      valor: undefined,
      nota: '',
    });
    loadRecords();
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // Editar registro
  const handleEdit = (record: GlucosaRecord) => {
    setEditingId(record.id);
    setValue('fecha', format(new Date(record.fecha), 'yyyy-MM-dd'));
    setValue('valor', record.valor);
    setValue('nota', record.nota || '');
  };

  // Cancelar edición
  const handleCancelEdit = () => {
    setEditingId(null);
    reset({
      fecha: format(new Date(), 'yyyy-MM-dd'),
      valor: undefined,
      nota: '',
    });
  };

  // Eliminar registro
  const handleDelete = (id: string) => {
    if (confirm('¿Estás seguro de que quieres eliminar este registro?')) {
      deleteGlucosaRecord(id);
      loadRecords();
      if (editingId === id) {
        handleCancelEdit();
      }
    }
  };

  const displayedRecords = showAll ? records : records.slice(0, 10);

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
          <h1 className="text-3xl font-bold text-gray-800">Registro de Glucosa</h1>
          <p className="text-gray-600 mt-2">Registra tus valores de glucosa en ayunas</p>
        </div>

        {/* Mensaje de éxito */}
        {successMessage && (
          <Alert variant="success" className="mb-6 animate-fade-in">
            {successMessage}
          </Alert>
        )}

        {/* Mensaje motivacional */}
        <Alert variant="info" className="mb-6">
          <strong>Tip:</strong> No necesitas medir todos los días. 2-3 veces por semana es
          suficiente.
        </Alert>

        {/* Formulario */}
        <Card className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            {editingId ? 'Editar Registro' : 'Nuevo Registro'}
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Fecha
                </label>
                <input
                  type="date"
                  {...register('fecha')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2c5f8d]"
                  max={format(new Date(), 'yyyy-MM-dd')}
                />
                {errors.fecha && (
                  <p className="mt-1 text-sm text-red-600">{errors.fecha.message}</p>
                )}
              </div>

              <Input
                label="Glucosa en ayunas (mg/dL)"
                type="number"
                placeholder="Ej: 105"
                {...register('valor', { valueAsNumber: true })}
                error={errors.valor?.message}
                min="50"
                max="300"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nota (opcional)
              </label>
              <textarea
                {...register('nota')}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2c5f8d] resize-none"
                placeholder="Ej: Después de ejercicio, antes de desayunar..."
              />
            </div>

            <div className="flex gap-3">
              <Button type="submit" variant="primary">
                {editingId ? (
                  <>
                    <Check className="w-4 h-4 mr-2 inline" />
                    Guardar Cambios
                  </>
                ) : (
                  'Guardar Registro'
                )}
              </Button>
              {editingId && (
                <Button type="button" variant="secondary" onClick={handleCancelEdit}>
                  <X className="w-4 h-4 mr-2 inline" />
                  Cancelar
                </Button>
              )}
            </div>
          </form>
        </Card>

        {/* Tabla de registros */}
        {records.length > 0 && (
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800">Últimos Registros</h2>
              {records.length > 10 && (
                <Button variant="ghost" onClick={() => setShowAll(!showAll)}>
                  {showAll ? 'Ver menos' : `Ver todos (${records.length})`}
                </Button>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b">
                    <th className="pb-3 pr-4 font-semibold text-gray-800">Fecha</th>
                    <th className="pb-3 px-4 font-semibold text-gray-800">Valor (mg/dL)</th>
                    <th className="pb-3 px-4 font-semibold text-gray-800">Nota</th>
                    <th className="pb-3 pl-4 font-semibold text-gray-800">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedRecords.map((record) => (
                    <tr key={record.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 pr-4 text-gray-700">{formatDate(record.fecha)}</td>
                      <td className="py-3 px-4">
                        <span className="font-semibold text-gray-800">{record.valor}</span>
                      </td>
                      <td className="py-3 px-4 text-gray-600 text-sm">
                        {record.nota || '-'}
                      </td>
                      <td className="py-3 pl-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(record)}
                            className="text-[#2c5f8d] hover:text-[#1e4263]"
                            title="Editar"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(record.id)}
                            className="text-[#ff6b6b] hover:text-[#ff5252]"
                            title="Eliminar"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* Mensaje si no hay registros */}
        {records.length === 0 && (
          <Card>
            <p className="text-center text-gray-600 py-8">
              Aún no has registrado ningún valor. ¡Comienza registrando tu primer valor de glucosa!
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
