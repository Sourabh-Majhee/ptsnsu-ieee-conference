import {ChangeDetectionStrategy, Component, input, output} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-empty-state',
  imports: [MatIconModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="border border-[#E2DCD2] bg-white px-6 py-8 md:px-8 md:py-10"
      role="status"
    >
      <div class="max-w-2xl">
        <p class="text-xs tracking-wide text-[#6E6A63]">{{ kicker() }}</p>
        <h3 class="mt-2 font-serif text-2xl font-semibold text-[#18181B]">
          {{ heading() }}
        </h3>
        <p class="mt-2 text-sm leading-relaxed text-[#52525B]">
          {{ message() }}
        </p>
        <div class="mt-5 flex flex-wrap items-center gap-4">
          @if (showRetry()) {
            <button
              type="button"
              (click)="retry.emit()"
              class="inline-flex items-center gap-2 border border-[#18181B]/20 px-4 py-2 text-xs font-medium text-[#18181B] transition-colors hover:border-[#0F3D75] hover:text-[#0F3D75] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <mat-icon class="!text-[16px]">refresh</mat-icon>
              <span>Refresh</span>
            </button>
          }
          @if (actionLabel() && actionLink()) {
            <a
              [routerLink]="actionLink()"
              class="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F3D75] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              <span>{{ actionLabel() }}</span>
              <mat-icon class="!text-[15px]">arrow_forward</mat-icon>
            </a>
          }
        </div>
      </div>
    </div>
  `,
})
export class EmptyState {
  readonly kicker = input('Awaiting Backend Data');
  readonly heading = input.required<string>();
  readonly message = input.required<string>();
  readonly showRetry = input(true);
  readonly actionLabel = input<string | null>(null);
  readonly actionLink = input<string | null>(null);
  readonly retry = output<void>();
}
