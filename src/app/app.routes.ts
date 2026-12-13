import { Routes } from '@angular/router';
import { AuthGuard } from './core/guard/auth.guard';
import { LoginComponent } from './modules/login/login.component';


export const APP_ROUTES: Routes = [
  {
      path      : '',
      pathMatch : 'full',
      redirectTo: 'login',
  },
  {
    path: '',
    canActivate: [AuthGuard],
    data: {
      expectedRole: ['RIGHT_ADMIN'],
    },
    loadChildren: () =>
    import('./modules/sidebar/sidebar.module').then(m => m.SidebarModule)
  },
  {
      path      : 'login',
      component : LoginComponent
  }

];

