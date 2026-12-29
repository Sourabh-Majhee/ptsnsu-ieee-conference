import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="sticky top-0 z-40 border-b border-[#E2DCD2] bg-[#FBF9F5]/95 backdrop-blur-sm"
    >
      <div
        class="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 md:px-8"
      >
        <a
          routerLink="/"
          (click)="closeMenu()"
          class="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
          aria-label="PTSNSU IEEE Conference Home"
        >
          <img
            src="/assets/images/ptsnsu-logo.svg"
            alt="Pandit Shambhu Nath Shukla University seal"
            referrerpolicy="no-referrer"
            class="h-9 w-9 shrink-0 object-contain"
          />
          <span class="h-5 w-px bg-[#E2DCD2]" aria-hidden="true"></span>
          <img
            src="/assets/images/ieee-logo.svg"
            alt="IEEE logo"
            referrerpolicy="no-referrer"
            class="h-6 w-auto shrink-0 object-contain"
          />
        </a>

        <nav
          aria-label="Primary navigation"
          class="hidden items-center gap-7 text-sm font-medium text-[#52525B] lg:flex"
        >
          <a
            routerLink="/"
            routerLinkActive="is-active text-[#18181B]"
            [routerLinkActiveOptions]="{exact: true}"
            class="nav-link transition-colors hover:text-[#18181B] whitespace-nowrap shrink-0"
          >
            About
          </a>
          <a
            routerLink="/call-for-papers"
            routerLinkActive="is-active text-[#18181B]"
            class="nav-link transition-colors hover:text-[#18181B] whitespace-nowrap shrink-0"
          >
            Call for Papers
          </a>
          <a
            routerLink="/program"
            routerLinkActive="is-active text-[#18181B]"
            class="nav-link transition-colors hover:text-[#18181B] whitespace-nowrap shrink-0"
          >
            Program
          </a>
          <a
            routerLink="/committees"
            routerLinkActive="is-active text-[#18181B]"
            class="nav-link transition-colors hover:text-[#18181B] whitespace-nowrap shrink-0"
          >
            Committees
          </a>
          <a
            routerLink="/venue"
            routerLinkActive="is-active text-[#18181B]"
            class="nav-link transition-colors hover:text-[#18181B] whitespace-nowrap shrink-0"
          >
            Venue
          </a>
        </nav>

        <div class="flex items-center gap-3 shrink-0">
          <a
            routerLink="/submit"
            class="hidden items-center justify-center bg-[#0F3D75] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B2E59] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Submit Paper
          </a>
          <button
            type="button"
            (click)="toggleMenu()"
            [attr.aria-expanded]="menuOpen()"
            aria-controls="mobile-nav-drawer"
            [attr.aria-label]="menuOpen() ? 'Close navigation menu' : 'Open navigation menu'"
            class="inline-flex h-10 w-10 items-center justify-center border border-[#E2DCD2] bg-white text-[#18181B] lg:hidden cursor-pointer"
          >
            <mat-icon class="!text-[20px]">{{ menuOpen() ? 'close' : 'menu' }}</mat-icon>
          </button>
        </div>
      </div>

      @if (menuOpen()) {
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          class="border-t border-[#E2DCD2] bg-[#FBF9F5] px-5 py-5 lg:hidden"
        >
          <div class="flex flex-col divide-y divide-[#E2DCD2]/70 text-sm font-medium">
            <a
              routerLink="/"
              (click)="closeMenu()"
              class="py-3 text-[#18181B]"
            >
              About
            </a>
            <a
              routerLink="/call-for-papers"
              (click)="closeMenu()"
              class="py-3 text-[#18181B]"
            >
              Call for Papers
            </a>
            <a
              routerLink="/program"
              (click)="closeMenu()"
              class="py-3 text-[#18181B]"
            >
              Program
            </a>
            <a
              routerLink="/committees"
              (click)="closeMenu()"
              class="py-3 text-[#18181B]"
            >
              Committees
            </a>
            <a
              routerLink="/registration"
              (click)="closeMenu()"
              class="py-3 text-[#18181B]"
            >
              Registration
            </a>
            <a
              routerLink="/venue"
              (click)="closeMenu()"
              class="py-3 text-[#18181B]"
            >
              Venue &amp; Contact
            </a>
          </div>
          <a
            routerLink="/submit"
            (click)="closeMenu()"
            class="mt-4 flex w-full items-center justify-center bg-[#0F3D75] px-4 py-3 text-sm font-semibold text-white"
          >
            Submit Paper
          </a>
        </nav>
      }
    </header>
  `,
})
export class SiteHeader {
  readonly menuOpen = signal(false);

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
