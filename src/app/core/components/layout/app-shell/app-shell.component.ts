import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { MenuComponent } from '../../menu/menu.component';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule, MenuComponent],
  templateUrl: './app-shell.component.html',
  styleUrl: './app-shell.component.scss'
})
export class AppShellComponent {
  pageTitle = 'feature.dashboard.title';
  pageSubtitle = 'feature.dashboard.subtitle';
  isAiChat = false;

  constructor(private router: Router) {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.updatePageInfo(event.urlAfterRedirects || event.url);
      });
  }

  private updatePageInfo(url: string): void {
    this.isAiChat = url.includes('/chat-ai');

    const routeMap: Record<string, { title: string; subtitle: string }> = {
      '/app/home': { title: 'feature.dashboard.title', subtitle: 'feature.dashboard.subtitle' },
      '/app/profile': { title: 'feature.user_profile.title', subtitle: 'feature.user_profile.subtitle' },
      '/app/password-management': { title: 'feature.password_management.title', subtitle: 'feature.password_management.subtitle' },
      '/app/email-config': { title: 'feature.email_config.title', subtitle: 'feature.email_config.subtitle' },
      '/app/measurement/add': { title: 'feature.measurement.add_title', subtitle: 'feature.measurement.add_subtitle' },
      '/app/measurement/edit': { title: 'feature.measurement.edit_title', subtitle: 'feature.measurement.edit_subtitle' },
      '/app/measurement': { title: 'feature.measurement.title', subtitle: 'feature.measurement.subtitle' },
      '/app/coding-pattern': { title: 'feature.coding_pattern.title', subtitle: 'feature.coding_pattern.subtitle' },
      '/app/chat-ai': { title: 'feature.chat_ai.title', subtitle: 'feature.chat_ai.subtitle' }
    };

    let matched = false;
    for (const [path, info] of Object.entries(routeMap)) {
      if (url.includes(path)) {
        this.pageTitle = info.title;
        this.pageSubtitle = info.subtitle;
        matched = true;
        break;
      }
    }

    if (!matched) {
      this.pageTitle = 'common.maintenance_system';
      this.pageSubtitle = '';
    }
  }

  navigateToProfile(): void {
    this.router.navigate(['/app/profile']);
  }
}
