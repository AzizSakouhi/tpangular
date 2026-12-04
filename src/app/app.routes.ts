import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ConferenceList } from './conference-list/conference-list';

export const routes: Routes = [
  { path: '', component: Home, title: 'Accueil' },
  { path: 'conferences', component: ConferenceList, title: 'Conférences' },
  {
    path: 'conferences/:id',
    loadComponent: () => import('./pages/conference-page/conference-page').then((m) => m.ConferencePage),
    title: 'Détail de la conférence',
  },
  {
    path: 'conferences/:id/inscription',
    loadComponent: () => import('./pages/registration/registration').then((m) => m.Registration),
    title: 'Inscription',
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
    title: 'Contact',
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
    title: 'Page introuvable',
  },
];