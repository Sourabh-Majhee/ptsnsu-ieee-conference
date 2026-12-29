import {ChangeDetectionStrategy, Component, inject, OnInit} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {SiteFooter} from './components/site-footer';
import {SiteHeader} from './components/site-header';
import {ConferenceApi} from './services/conference-api';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SiteHeader, SiteFooter],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-screen flex-col bg-[#FBF9F5] text-[#18181B]">
      <app-site-header />
      <main id="main-content" class="flex-1">
        <router-outlet />
      </main>
      <app-site-footer />
    </div>
  `,
})
export class App implements OnInit {
  private readonly api = inject(ConferenceApi);

  ngOnInit(): void {
    void this.api.ensureOverviewLoaded();
  }
}
