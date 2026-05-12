import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-blog-screen',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './blog-screen.component.html',
  styleUrl: './blog-screen.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogScreenComponent {}
