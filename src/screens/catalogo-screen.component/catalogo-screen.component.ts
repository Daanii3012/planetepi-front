import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-catalogo-screen',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './catalogo-screen.component.html',
  styleUrl: './catalogo-screen.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogoScreenComponent {}
