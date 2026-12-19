import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ProjectKind } from '../project-data';

@Component({
  selector: 'app-project-visual',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-visual.html',
  styleUrl: './project-visual.scss',
})
export class ProjectVisual {
  readonly kind = input.required<ProjectKind>();
  readonly title = input.required<string>();
}
