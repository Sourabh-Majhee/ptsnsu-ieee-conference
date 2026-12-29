import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home').then((m) => m.HomePage),
    title: 'PTSNSU IEEE Conference — Pandit Shambhu Nath Shukla University, Shahdol',
  },
  {
    path: 'call-for-papers',
    loadComponent: () => import('./pages/call-for-papers').then((m) => m.CallForPapersPage),
    title: 'Call for Papers — PTSNSU IEEE Conference',
  },
  {
    path: 'program',
    loadComponent: () => import('./pages/program').then((m) => m.ProgramPage),
    title: 'Program & Speakers — PTSNSU IEEE Conference',
  },
  {
    path: 'committees',
    loadComponent: () => import('./pages/committees').then((m) => m.CommitteesPage),
    title: 'Committees & Leadership — PTSNSU IEEE Conference',
  },
  {
    path: 'registration',
    loadComponent: () => import('./pages/registration').then((m) => m.RegistrationPage),
    title: 'Registration — PTSNSU IEEE Conference',
  },
  {
    path: 'submit',
    loadComponent: () => import('./pages/submit-paper').then((m) => m.SubmitPaperPage),
    title: 'Submit Paper — PTSNSU IEEE Conference',
  },
  {
    path: 'venue',
    loadComponent: () => import('./pages/venue').then((m) => m.VenuePage),
    title: 'Venue, Travel & Contact — PTSNSU IEEE Conference',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
