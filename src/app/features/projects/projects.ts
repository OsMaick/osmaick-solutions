import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ProjectVisual } from './project-visual/project-visual';
import { ProjectDetail } from './project-detail/project-detail';
import { portfolioProjects } from './project-data';

@Component({
  selector: 'app-projects',
  imports: [RouterLink, ProjectVisual, ProjectDetail],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  private readonly projectId = toSignal(
    inject(ActivatedRoute).queryParamMap.pipe(map(params => params.get('proyecto'))),
    { initialValue: null },
  );
  readonly featured = portfolioProjects[0];
  readonly projects = portfolioProjects.slice(1);
  readonly selectedProject = computed(() => portfolioProjects.find(project => project.id === this.projectId()));
}
