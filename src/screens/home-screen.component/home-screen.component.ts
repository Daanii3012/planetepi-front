import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { AppBarComponent } from '../../components/appBar.component/appBar.component';
import { FooterComponent } from '../../components/footer.component/footer.component';

type AppBarButton = {
  id: string;
  label?: string;
  iconClass?: string;
  imaage?: string;
  cssClass: string;
  route: string;
};

@Component({
  selector: 'app-home-screen',
  standalone: true,
  imports: [MatButtonModule, RouterLink, AppBarComponent, FooterComponent],
  templateUrl: './home-screen.component.html',
  styleUrl: './home-screen.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeScreenComponent {
  readonly whiteAppBarColor = '#ffffff';
  readonly orangeAppBarColor = '#f53500';

  readonly leftButtons: AppBarButton[] = [
    { id: 'home', label: 'Inicio', cssClass: 'appBarButtons nav-home', route: '/inicio' },
    { id: 'epis', label: 'Catalogo', cssClass: 'appBarButtons nav-catalogo', route: '/catalogo' },
    {
      id: 'calzado',
      label: 'Nosotros',
      cssClass: 'appBarButtons nav-nosotros',
      route: '/nosotros',
    },
    { id: 'outlet', label: 'OUTLET', cssClass: 'appBarButtons nav-outlet', route: '/outlet' },
    { id: 'blog', label: 'Blog', cssClass: 'appBarButtons nav-blog', route: '/blog' },
  ];

  readonly rightButtons: AppBarButton[] = [
    {
      id: 'personalizar',
      label: 'Personalizar Ropa',
      iconClass: 'bi bi-pencil-square',
      cssClass: 'appBarButtonsGray nav-personalizar',
      route: '/personalizar-ropa',
    },
    {
      id: 'contacto',
      label: 'Contacto Empresas',
      iconClass: 'bi bi-envelope',
      cssClass: 'appBarButtons nav-contacto',
      route: '/contacto-empresas',
    },
  ];
}
