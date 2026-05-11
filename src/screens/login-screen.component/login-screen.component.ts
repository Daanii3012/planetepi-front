import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-login-screen',
  standalone: true,
  imports: [],
  templateUrl: './login-screen.component.html',
  styleUrl: './login-screen.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginScreenComponent {}
