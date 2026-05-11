import { Routes } from '@angular/router';
import { HomeScreenComponent } from '../screens/home-screen.component/home-screen.component';
import { LoginScreenComponent } from '../screens/login-screen.component/login-screen.component';

export const routes: Routes = [
  {
    path: 'home-screen',
    component: HomeScreenComponent,
  },
  {
    path: 'login-screen',
    component: LoginScreenComponent,
  },
  {
    path: '',
    redirectTo: 'home-screen',
    pathMatch: 'full',
  },
];
