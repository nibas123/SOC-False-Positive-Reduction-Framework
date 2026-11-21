import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'overview'
      },
      {
        path: 'overview',
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
        title: 'Overview – SentinelAI'
      },
      {
        path: 'alerts',
        loadComponent: () => import('./features/alerts/alerts.component').then(m => m.AlertsComponent),
        title: 'Security Alerts – SentinelAI'
      },
      {
        path: 'investigation',
        loadComponent: () => import('./features/investigation/investigation.component').then(m => m.InvestigationComponent),
        title: 'Alert Investigation – SentinelAI'
      },
      {
        path: 'incidents',
        loadComponent: () => import('./features/incidents/incidents.component').then(m => m.IncidentsComponent),
        title: 'Incidents – SentinelAI'
      },
      {
        path: 'simulation',
        loadComponent: () => import('./features/simulation-console/simulation-console.component').then(m => m.SimulationConsoleComponent),
        title: 'Live Simulation Console – SentinelAI'
      },
      {
        path: 'analytics',
        loadComponent: () => import('./features/analytics/analytics.component').then(m => m.AnalyticsComponent),
        title: 'AI Analytics – SentinelAI'
      },
      {
        path: 'models',
        loadComponent: () => import('./features/model-management/model-management.component').then(m => m.ModelManagementComponent),
        title: 'Model Management – SentinelAI'
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'overview'
  }
];
