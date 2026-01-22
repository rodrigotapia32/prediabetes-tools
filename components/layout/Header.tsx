/**
 * Componente Header con navegación
 * Proporciona acceso fácil a todas las páginas principales
 */

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Calculator, FileText, PlusCircle, TrendingUp, HelpCircle, Download } from 'lucide-react';
import { cn } from '@/lib/cn';

const navigation = [
  { name: 'Inicio', href: '/', icon: Home },
  { name: 'Calculadoras', href: '/calculadora', icon: Calculator },
  { name: 'Interpretar', href: '/interpretacion', icon: FileText },
  { name: 'Registro', href: '/registro', icon: PlusCircle },
  { name: 'Progreso', href: '/progreso', icon: TrendingUp },
  { name: 'Ayuda', href: '/ayuda', icon: HelpCircle },
  { name: 'Exportar', href: '/exportar', icon: Download },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <nav className="flex items-center justify-between h-16">
          {/* Logo/Título */}
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-[#2c5f8d] text-white rounded-lg p-2">
              <Calculator className="w-5 h-5" />
            </div>
            <span className="font-bold text-gray-800 hidden sm:inline">Prediabetes Tools</span>
          </Link>

          {/* Navegación Desktop */}
          <div className="hidden md:flex items-center gap-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-[#2c5f8d] text-white'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-[#2c5f8d]'
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Menú Mobile */}
          <div className="md:hidden">
            <select
              value={pathname || '/'}
              onChange={(e) => {
                window.location.href = e.target.value;
              }}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#2c5f8d]"
            >
              {navigation.map((item) => (
                <option key={item.name} value={item.href}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        </nav>
      </div>
    </header>
  );
}
