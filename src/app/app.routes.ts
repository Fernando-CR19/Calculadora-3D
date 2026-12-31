import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
  },
  {
    path: 'cadastro',
    loadComponent: () => import('./features/auth/cadastro/cadastro').then((m) => m.Cadastro),
  },
  {
    path: 'app',
    loadComponent: () => import('./core/layout/shell/shell').then((m) => m.Shell),
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./features/orcamento/orcamento').then((m) => m.Orcamento),
      },
      {
        path: 'materiais',
        loadComponent: () => import('./features/material/material').then((m) => m.Material),
      },
      {
        path: 'filamentos',
        loadComponent: () => import('./features/filamento/filamento').then((m) => m.Filamento),
      },
      {
        path: 'impressoras',
        loadComponent: () => import('./features/impressora/impressora').then((m) => m.Impressora),
      },
      {
        path: 'impressoras/:uuidImpressora/potencias',
        loadComponent: () =>
          import('./features/impressora/potencia-impressora/potencia-impressora').then(
            (m) => m.PotenciaImpressora,
          ),
      },
      {
        path: 'energia',
        loadComponent: () => import('./features/energia/energia').then((m) => m.Energia),
      },
      {
        path: 'acabamento',
        loadComponent: () => import('./features/acabamento/acabamento').then((m) => m.Acabamento),
      },
    ],
  },
];
