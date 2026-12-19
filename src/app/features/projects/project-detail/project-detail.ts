import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectVisual } from '../project-visual/project-visual';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, ProjectVisual],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetail {
  readonly approach = [
    { title: 'Análisis', detail: 'Comprensión de necesidades y definición de objetivos.' },
    { title: 'Desarrollo', detail: 'Implementación utilizando Laravel y MySQL.' },
    { title: 'Validación y mejora', detail: 'Revisión funcional y evolución continua de la solución.' },
  ];

  readonly tools = [
    { mark: 'PHP', title: 'Laravel', detail: 'Framework backend' },
    { mark: 'DB', title: 'MySQL', detail: 'Motor de base de datos' },
    { mark: 'WEB', title: 'Desarrollo web', detail: 'Aplicación web' },
  ];
}
