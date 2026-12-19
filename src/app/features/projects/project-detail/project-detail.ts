import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectVisual } from '../project-visual/project-visual';
import { PortfolioProject } from '../project-data';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, ProjectVisual],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetail {
  readonly project = input.required<PortfolioProject>();

  scrollToFeatures(event: Event, target: HTMLElement): void {
    event.preventDefault();
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }
}
