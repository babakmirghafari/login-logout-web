import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  stats = [
    { titleKey: 'feature.dashboard.total_revenue', valueKey: 'feature.dashboard.total_revenue_value', descKey: 'feature.dashboard.total_revenue_desc', icon: 'fa-dollar-sign', color: 'bg-blue' },
    { titleKey: 'feature.dashboard.active_users', valueKey: 'feature.dashboard.active_users_value', descKey: 'feature.dashboard.active_users_desc', icon: 'fa-users', color: 'bg-green' },
    { titleKey: 'feature.dashboard.sales', valueKey: 'feature.dashboard.sales_value', descKey: 'feature.dashboard.sales_desc', icon: 'fa-credit-card', color: 'bg-purple' },
    { titleKey: 'feature.dashboard.active_now', valueKey: 'feature.dashboard.active_now_value', descKey: 'feature.dashboard.active_now_desc', icon: 'fa-bolt', color: 'bg-orange' }
  ];

  activities = [1, 2, 3, 4];
}
