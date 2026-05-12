import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-contacto-empresas-screen',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './contacto-empresas-screen.component.html',
  styleUrl: './contacto-empresas-screen.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactoEmpresasScreenComponent {}
