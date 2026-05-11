import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { AppBarComponent } from '../../components/appBar.component/appBar.component';

type AppBarButton = {
  id: string;
  label?: string;
  iconClass?: string;
  imaage?: string;
  cssClass: string;
};

@Component({
  selector: 'app-home-screen',
  standalone: true,
  imports: [MatButtonModule, AppBarComponent],
  templateUrl: './home-screen.component.html',
  styleUrl: './home-screen.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeScreenComponent {
  readonly whiteAppBarColor = '#ffffff';
  readonly orangeAppBarColor = '#f53500';

  readonly leftButtons: AppBarButton[] = [
    { id: 'home', iconClass: 'bi bi-house-door-fill', cssClass: 'appBarButtons' },
    { id: 'epis', label: 'Epis', cssClass: 'appBarButtons' },
    { id: 'calzado', label: 'Calzado de Trabajo', cssClass: 'appBarButtons' },
    { id: 'vestuario', label: 'Vestuario y uniformes', cssClass: 'appBarButtons' },
    { id: 'outlet', label: 'OUTLET', cssClass: 'appBarButtons' },
    { id: 'marcas', label: 'Marcas', cssClass: 'appBarButtons' },
    { id: 'blog', label: 'Blog', cssClass: 'appBarButtons' },
  ];

  readonly rightButtons: AppBarButton[] = [
    {
      id: 'personalizar',
      label: 'Personalizar Ropa',
      iconClass: 'bi bi-pencil-square',
      cssClass: 'appBarButtonsGray',
    },
    {
      id: 'contacto',
      label: 'Contacto Empresas',
      iconClass: 'bi bi-envelope',
      cssClass: 'appBarButtons',
    },
  ];
}
