import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-personalizar-ropa-screen',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './personalizar-ropa-screen.component.html',
  styleUrl: './personalizar-ropa-screen.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PersonalizarRopaScreenComponent {}
