import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-signup-screen',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './signup-screen.component.html',
  styleUrl: './signup-screen.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignupScreenComponent {}
