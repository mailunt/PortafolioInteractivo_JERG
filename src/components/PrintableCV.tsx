import React from 'react';
import { CVData } from '../data/cvData';

interface PrintableCVProps {
  data: CVData;
}

/**
 * CV plano de 1 página optimizado para filtros ATS (solo visible en @media print).
 * Orden estricto:
 * 1. Encabezado e introducción
 * 2. Educación
 * 3. Proyectos y actividades extracurriculares
 * 4. Intereses y habilidades
 * 5. Cursos y certificaciones
 */
export const PrintableCV: React.FC<PrintableCVProps> = ({ data }) => {
  const { profile, education, projects, extracurriculars, skillCategories, languages } = data;
  const luckyTrack = projects.find((p) => p.id === 'lucky-track');

  return (
    <article className="print-only hidden bg-white text-zinc-900">
      {/* 1. Encabezado e introducción */}
      <header className="border-b border-zinc-900 pb-2">
        <h1 className="text-[17px] font-bold tracking-tight text-zinc-950">
          {profile.fullName}
        </h1>
        <p className="mt-0.5 text-[10px] font-medium text-zinc-800">
          {profile.location} | {profile.email} | portafoliojerg-six.vercel.app
        </p>
        <p className="mt-0.5 font-mono text-[8.5px] text-zinc-700">
          GitHub: github.com/mailunt | LinkedIn: linkedin.com/in/josé-emilio-rodal-galicia-685b73381 |
          LM Studio: lmstudiocode.com
        </p>
        <p className="mt-1.5 text-[9.5px] leading-[1.35] text-zinc-900">{profile.summary}</p>
      </header>

      {/* 2. Educación */}
      <section className="pt-2">
        <h2 className="border-b border-zinc-900 pb-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-950">
          Educación
        </h2>
        <div className="mt-1 space-y-1">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-[9.5px] font-semibold">
                {education.degree.degree} — {education.degree.institution} ({education.degree.campus})
              </p>
              <span className="font-mono text-[8.5px]">{education.degree.period}</span>
            </div>
            <p className="text-[9px] text-zinc-800">{education.degree.status}</p>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-[9.5px] font-semibold">
              {education.highSchool.program} — {education.highSchool.institution}
            </p>
            <span className="font-mono text-[8.5px]">{education.highSchool.period}</span>
          </div>
        </div>
      </section>

      {/* 3. Proyectos y actividades extracurriculares */}
      <section className="pt-2">
        <h2 className="border-b border-zinc-900 pb-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-950">
          Proyectos y actividades extracurriculares
        </h2>
        <div className="mt-1 space-y-1.5">
          {/* LM Studio (Proyecto emprendedor principal) */}
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-[9.5px] font-semibold">
                LM Studio (lmstudiocode.com) — Cofundador, Desarrollo Web y Contacto con Clientes
              </p>
              <span className="font-mono text-[8.5px]">Junio 2026 – Actualidad</span>
            </div>
            <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[9px] leading-[1.32]">
              <li>
                Diseñé, desarrollé y desplegué sitios web y landing pages en producción para 4
                clientes externos (MAR Strategic Consulting, Jano Consulting, Servicios Logísticos
                ZARI y PowerGoms México) y la plataforma SaaS CVSmart.
              </li>
              <li>
                Gestioné el levantamiento de requerimientos y la comunicación directa con negocios
                locales, implementando presencia comercial en Google y soluciones de reseñas con
                display QR/NFC.
              </li>
              <li>
                <strong>Herramientas:</strong> React, TypeScript, Tailwind CSS, HTML5, CSS3,
                JavaScript, Three.js, Framer Motion, Supabase.
              </li>
            </ul>
          </div>

          {/* Lucky Track */}
          {luckyTrack && (
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-[9.5px] font-semibold">
                  Lucky Track — Proyecto de Desarrollo Full-Stack y Pruebas
                </p>
                <span className="font-mono text-[8.5px]">github.com/mailunt</span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[9px] leading-[1.32]">
                <li>
                  Construí una plataforma web de control de asistencia mediante códigos QR dinámicos
                  rotativos para prevenir suplantación de identidad.
                </li>
                <li>
                  Implementé una suite de 32 pruebas unitarias automatizadas con Jest para validar
                  la lógica del sistema.
                </li>
                <li>
                  <strong>Herramientas:</strong> Node.js, Express, SQLite, HTML/CSS, Jest.
                </li>
              </ul>
            </div>
          )}

          {/* Servicio comunitario @iclinaje_escogido */}
          {extracurriculars.map((act) => (
            <div key={act.id}>
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-[9.5px] font-semibold">
                  {act.title} — {act.organization}
                </p>
                <span className="font-mono text-[8.5px]">{act.period}</span>
              </div>
              <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[9px] leading-[1.32]">
                {act.bullets.map((b) => (
                  <li key={b}>{b}.</li>
                ))}
                <li>
                  <strong>Herramientas:</strong> {act.tools.join(', ')}.
                </li>
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Intereses y habilidades */}
      <section className="pt-2">
        <h2 className="border-b border-zinc-900 pb-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-950">
          Intereses y habilidades
        </h2>
        <div className="mt-1 space-y-0.5 text-[9px] leading-[1.32]">
          {skillCategories.map((cat) => (
            <p key={cat.id}>
              <strong>{cat.title} (nivel intermedio):</strong> {cat.skills.join(', ')}.
            </p>
          ))}
          <p>
            <strong>Idiomas:</strong>{' '}
            {languages.map((l) => `${l.language} (${l.level})`).join('; ')}.
          </p>
          <p>
            <strong>Intereses profesionales:</strong> Desarrollo Frontend, Desarrollo Full-Stack,
            Inteligencia Artificial y Ciberseguridad.
          </p>
          <p>
            <strong>Habilidades blandas demostradas:</strong> Comunicación con clientes y gestión de
            alcance (trato directo en LM Studio), constancia y entrega iterativa (4 sitios en
            producción y servicio comunitario continuo).
          </p>
        </div>
      </section>

      {/* 5. Cursos y certificaciones */}
      <section className="pt-2">
        <h2 className="border-b border-zinc-900 pb-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-950">
          Cursos y certificaciones
        </h2>
        <ul className="mt-1 grid grid-cols-2 gap-x-4 gap-y-0.5 pl-4 list-disc text-[8.5px] leading-[1.28]">
          {education.certifications.map((c) => (
            <li key={c.id}>
              <strong>{c.title}</strong> — {c.issuer}
            </li>
          ))}
        </ul>
        <p className="mt-0.5 font-mono text-[8.5px] text-zinc-700">
          Insignias verificables: {education.credlyUrl.replace(/^https?:\/\/(www\.)?/, '')}
        </p>
      </section>
    </article>
  );
};
