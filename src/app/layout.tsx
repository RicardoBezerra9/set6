import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Baterias ON | Delivery de Baterias',
  description: 'Entrega e instalação de bateria em até 50 minutos com instalação gratuita.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen font-sans">
        {children}
      </body>
    </html>
  );
}