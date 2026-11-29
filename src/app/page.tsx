import React from 'react';
import { readDb } from '@/lib/data/ecosystem-store';
import { TemplateHomepage } from '@/components/storefront/TemplateHomepage';
import { ZAssistantWidget } from '@/components/storefront/ZAssistantWidget';
import './template-home.css';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const db = readDb();
  const bestsellers = db.products.filter((p) => !p.is_archived && p.is_bestseller).slice(0, 4);
  const featuredProjects = db.projects.filter((p) => p.is_featured).slice(0, 3);

  return (
    <>
      <TemplateHomepage
        bestsellers={bestsellers}
        coreTeam={db.team_members}
        projects={featuredProjects}
      />
      <ZAssistantWidget />
    </>
  );
}
