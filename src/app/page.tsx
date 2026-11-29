import React from 'react';
import { KineticHomepage } from '@/components/storefront/KineticHomepage';
import { ZAssistantWidget } from '@/components/storefront/ZAssistantWidget';
import './kinetic-home.css';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  return (
    <>
      <KineticHomepage />
      <ZAssistantWidget />
    </>
  );
}
