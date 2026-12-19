import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ProjectVisual } from './project-visual/project-visual';
import { ProjectDetail } from './project-detail/project-detail';

@Component({
  selector: 'app-projects',
  imports: [RouterLink, ProjectVisual, ProjectDetail],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  readonly selectedProject = toSignal(
    inject(ActivatedRoute).queryParamMap.pipe(map(params => params.get('proyecto'))),
    { initialValue: null },
  );

  readonly demos = [
    { title: 'API REST Demo', visual: 'api' as const, label: 'DEMO / EN DESARROLLO', detail: 'Demostración de diseño y construcción de servicios para intercambio de información entre sistemas.' },
    { title: 'Business Dashboard', visual: 'dashboard' as const, label: 'DEMO / EN DESARROLLO', detail: 'Propuesta demostrativa de visualización de indicadores y datos para apoyar el análisis de negocio.' },
  ];
}
