import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-outlet-screen',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './outlet-screen.component.html',
  styleUrl: './outlet-screen.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OutletScreenComponent {}
