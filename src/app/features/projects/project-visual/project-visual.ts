import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-project-visual',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-visual.html',
  styleUrl: './project-visual.scss',
})
export class ProjectVisual {
  readonly kind = input.required<'stock' | 'api' | 'dashboard'>();
}
