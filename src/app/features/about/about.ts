import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  readonly experience = [
    { period: 'JUL 2025 — JUL 2026', company: 'GEA Internacional', role: 'Especialista Funcional Técnico', detail: 'Análisis funcional, automatización y coordinación con desarrollo y QA.' },
    { period: '2023 — 2024', company: 'Hiberus', role: 'Líder de Proyectos / Tech Lead', detail: 'Coordinación técnica, arquitectura y seguimiento de calidad.' },
    { period: '2021 — 2023', company: 'Link Digital', role: 'Desarrollador Web', detail: 'PHP, Symfony e integraciones REST.' },
    { period: '2020 — 2021', company: 'Grupo Link', role: 'Desarrollador Android', detail: 'Java, APIs e interfaces móviles.' },
  ];

  readonly desktopExperience = [
    { period: '2025 — JUL 2026', company: 'GEA Internacional', role: 'Especialista Funcional Técnico / Project Manager', detail: 'Requerimientos, reglas de negocio, coordinación de desarrollo y QA, pruebas de usuario, automatización e implementación.' },
    { period: '2023 — 2024', company: 'Hiberus', role: 'Líder de Proyectos / Tech Lead', detail: 'Arquitectura, coordinación técnica, metodologías ágiles y calidad.' },
    { period: '2020 — 2023', company: 'Link Digital / Grupo Link', role: '', detail: 'Desarrollo web y aplicaciones Android.' },
  ];

  readonly strengths = [
    { title: 'Análisis funcional', detail: 'Requisitos, procesos y reglas de negocio.' },
    { title: 'Desarrollo de software', detail: 'Aplicaciones e integraciones tecnológicas.' },
    { title: 'Automatización y QA', detail: 'Validación, pruebas y mejora de procesos.' },
    { title: 'Gestión tecnológica', detail: 'Coordinación y comunicación entre equipos.' },
  ];

  readonly desktopStrengths = [
    { title: 'Análisis funcional', detail: 'Procesos y requerimientos' },
    { title: 'Desarrollo', detail: 'Aplicaciones e integraciones' },
    { title: 'Gestión de proyectos', detail: 'Coordinación y seguimiento' },
    { title: 'QA y automatización', detail: 'Validación y optimización' },
  ];

  readonly technologies = ['PHP', 'Symfony', 'Laravel', 'Angular', 'Java', 'MySQL'];
  readonly desktopTechnologies = ['PHP', 'Laravel', 'Symfony', 'Angular', 'Java', '.NET', 'MySQL', 'Git', 'Docker'];
}
