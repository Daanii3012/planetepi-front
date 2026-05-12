import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login-screen',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './login-screen.component.html',
  styleUrl: './login-screen.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginScreenComponent {}
