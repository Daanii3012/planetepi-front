import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-bar',
  standalone: true,
  imports: [],
  templateUrl: './appBar.component.html',
  styleUrl: './appBar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppBarComponent {
  @Input() backgroundColor: string = '#f53500';
  @Input() height: string = '50px';
}
