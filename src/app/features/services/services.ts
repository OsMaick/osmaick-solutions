import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  readonly services = [
    { title: 'Desarrollo de software', detail: 'Construcción de soluciones digitales adaptadas a las necesidades del negocio.', tags: 'Aplicaciones · Sistemas · Integraciones', icon: 'code' },
    { title: 'Análisis funcional', detail: 'Comprensión de procesos y definición de requisitos para orientar cada solución.', tags: 'Requisitos · Procesos · Documentación', icon: 'analysis' },
    { title: 'Automatización', detail: 'Optimización de tareas y flujos de trabajo para reducir esfuerzos manuales.', tags: 'Flujos · Integraciones · Productividad', icon: 'automation' },
    { title: 'QA y aseguramiento de calidad', detail: 'Validación de funcionalidades y seguimiento de pruebas durante el desarrollo.', tags: 'Pruebas · Validación · Calidad', icon: 'quality' },
    { title: 'Gestión y coordinación tecnológica', detail: 'Organización y seguimiento del trabajo entre equipos para alcanzar los objetivos del proyecto.', tags: 'Planificación · Equipos · Seguimiento', icon: 'management' },
  ];

  readonly steps = [
    { title: 'Entender', detail: 'Conocer el contexto, las necesidades y los objetivos.' },
    { title: 'Diseñar', detail: 'Definir una solución clara y un camino de trabajo.' },
    { title: 'Construir', detail: 'Desarrollar e integrar la solución de forma progresiva.' },
    { title: 'Validar', detail: 'Comprobar resultados y ajustar los detalles.' },
  ];
}
