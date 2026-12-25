import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Projects } from './projects';
import { portfolioProjects } from './project-data';

describe('Projects', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projects],
      providers: [provideZonelessChangeDetection(), provideRouter([{ path: 'projects', component: Projects }])],
    }).compileComponents();
  });

  it('shows every project with its illustration and only the available links', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/projects', Projects);
    const page = harness.routeNativeElement!;
    expect(page.querySelectorAll('app-project-visual img').length).toBe(portfolioProjects.length);

    for (const project of portfolioProjects) {
      expect(page.textContent).toContain(project.title);
      if (project.repository) {
        expect(page.querySelector('a[href="' + project.repository + '"]')).toBeTruthy();
      }
      if (project.demo) {
        const demoLink = page.querySelector('a[href="' + project.demo + '"]');
        expect(demoLink).toBeTruthy();
        expect(demoLink?.textContent?.trim()).toBe('Ver demostración ↗');
      }
    }
  });

  it('opens the detail for each project through its query parameter', async () => {
    const harness = await RouterTestingHarness.create();
    for (const project of portfolioProjects) {
      await harness.navigateByUrl('/projects?proyecto=' + project.id, Projects);
      harness.detectChanges();
      const page = harness.routeNativeElement!;
      expect(page.querySelector('app-project-detail h1')?.textContent?.trim()).toBe(project.title);
      if (project.repository) {
        expect(page.querySelector('app-project-detail a[href="' + project.repository + '"]')).toBeTruthy();
      }
      if (project.demo) {
        const demoLink = page.querySelector('app-project-detail a[href="' + project.demo + '"]');
        expect(demoLink).toBeTruthy();
        expect(demoLink?.textContent?.trim()).toBe('Ver demostración ↗');
      }
    }
  });
});
