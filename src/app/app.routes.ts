import { Routes } from '@angular/router';
import { HomeScreenComponent } from '../screens/home-screen.component/home-screen.component';
import { LoginScreenComponent } from '../screens/login-screen.component/login-screen.component';
import { SignupScreenComponent } from '../screens/signup-screen.component/signup-screen.component';
import { CatalogoScreenComponent } from '../screens/catalogo-screen.component/catalogo-screen.component';
import { NosotrosScreenComponent } from '../screens/nosotros-screen.component/nosotros-screen.component';
import { OutletScreenComponent } from '../screens/outlet-screen.component/outlet-screen.component';
import { BlogScreenComponent } from '../screens/blog-screen.component/blog-screen.component';
import { PersonalizarRopaScreenComponent } from '../screens/personalizar-ropa-screen.component/personalizar-ropa-screen.component';
import { ContactoEmpresasScreenComponent } from '../screens/contacto-empresas-screen.component/contacto-empresas-screen.component';

export const routes: Routes = [
  {
    path: 'inicio',
    component: HomeScreenComponent,
  },
  {
    path: 'catalogo',
    component: CatalogoScreenComponent,
  },
  {
    path: 'nosotros',
    component: NosotrosScreenComponent,
  },
  {
    path: 'outlet',
    component: OutletScreenComponent,
  },
  {
    path: 'blog',
    component: BlogScreenComponent,
  },
  {
    path: 'personalizar-ropa',
    component: PersonalizarRopaScreenComponent,
  },
  {
    path: 'contacto-empresas',
    component: ContactoEmpresasScreenComponent,
  },
  {
    path: 'login',
    component: LoginScreenComponent,
  },
  {
    path: 'signup',
    component: SignupScreenComponent,
  },
  {
    path: 'home-screen',
    redirectTo: 'inicio',
    pathMatch: 'full',
  },
  {
    path: 'login-screen',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full',
  },
];
