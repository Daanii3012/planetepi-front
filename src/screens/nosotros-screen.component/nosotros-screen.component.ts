import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-nosotros-screen',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './nosotros-screen.component.html',
  styleUrl: './nosotros-screen.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NosotrosScreenComponent {}
