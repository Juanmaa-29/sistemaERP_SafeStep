import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-kpi-card',
  imports: [],
  templateUrl: './kpi-card.html',
  styleUrl: './kpi-card.scss',
})
export class KpiCard {
  @Input({ required: true })
  title = '';

  @Input({ required: true })
  value = '';

  @Input()
  subtitle = '';

  @Input()
  icon = '•';

  @Input()
  variant:
    | 'blue'
    | 'green'
    | 'orange'
    | 'purple'
    | 'red'
    | 'gray' = 'blue';
}
