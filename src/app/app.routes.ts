import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/login/pages/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'change-password',
    loadComponent: () =>
      import('./features/change-password/pages/change-password/change-password.component').then(m => m.ChangePasswordComponent)
  },
  {
    path: 'app',
    loadComponent: () =>
      import('./core/components/layout/app-shell/app-shell.component').then(m => m.AppShellComponent),
    children: [
      {
        path: 'home',
        loadComponent: () =>
          import('./features/home/pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/user-profile/pages/user-profile/user-profile.component').then(m => m.UserProfileComponent)
      },
      {
        path: 'password-management',
        loadComponent: () =>
          import('./features/password-management/pages/password-management/password-management.component').then(m => m.PasswordManagementComponent)
      },
      {
        path: 'email-config',
        loadComponent: () =>
          import('./features/email-config/pages/email-config/email-config.component').then(m => m.EmailConfigComponent)
      },
      {
        path: 'measurement',
        loadComponent: () =>
          import('./features/measurement/pages/measurement-list/measurement-list.component').then(m => m.MeasurementListComponent)
      },
      {
        path: 'measurement/add',
        loadComponent: () =>
          import('./features/measurement/pages/measurement-form/measurement-form.component').then(m => m.MeasurementFormComponent)
      },
      {
        path: 'measurement/edit/:id',
        loadComponent: () =>
          import('./features/measurement/pages/measurement-form/measurement-form.component').then(m => m.MeasurementFormComponent)
      },
      {
        path: 'coding-pattern',
        loadComponent: () =>
          import('./features/coding-pattern/pages/coding-pattern/coding-pattern.component').then(m => m.CodingPatternComponent)
      },
      {
        path: 'chat-ai',
        loadComponent: () =>
          import('./features/chat-ai/pages/chat-ai/chat-ai.component').then(m => m.ChatAiComponent)
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/not-found/pages/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];
