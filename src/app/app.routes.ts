import { Routes } from '@angular/router';

import { Home } from './features/home/home';
import { About } from './features/about/about';
import { Services } from './features/services/services';
import { Projects } from './features/projects/projects';
import { Contact } from './features/contact/contact';

export const routes: Routes =
[
    {
        path: '',
        title: 'Inicio | OsMaick Solutions',
        component: Home
    },
    {
        path: 'about',
        title: 'Sobre mí | OsMaick Solutions',
        component: About
    },
    {
        path: 'services',
        title: 'Servicios | OsMaick Solutions',
        component: Services
    },
    {
        path: 'projects',
        title: 'Proyectos | OsMaick Solutions',
        component: Projects
    },
    {
        path: 'contact',
        title: 'Contacto | OsMaick Solutions',
        component: Contact
    }
];
