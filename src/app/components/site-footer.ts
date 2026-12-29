import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {RouterLink} from '@angular/router';
import {ConferenceApi} from '../services/conference-api';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="border-t border-[#E2DCD2] bg-[#F2EEE7] text-[#18181B]">
      <div class="mx-auto max-w-[1280px] px-5 py-14 md:px-8">
        <div class="grid gap-10 md:grid-cols-12">
          <div class="md:col-span-5">
            <div class="mb-4 flex items-center gap-3.5">
              <img
                src="/assets/images/ptsnsu-logo.svg"
                alt="Pandit Shambhu Nath Shukla University seal"
                referrerpolicy="no-referrer"
                class="h-12 w-12 shrink-0 object-contain"
              />
              <span class="h-7 w-px bg-[#D4CEC3]" aria-hidden="true"></span>
              <img
                src="/assets/images/ieee-logo.svg"
                alt="IEEE"
                referrerpolicy="no-referrer"
                class="h-7 w-auto shrink-0 object-contain"
              />
            </div>
            <p class="font-serif text-2xl font-bold tracking-tight text-[#18181B]">
              {{ api.university().name }}
            </p>
            <p class="mt-1 text-sm text-[#52525B]">
              {{ api.university().hindiName }}
            </p>
            <p class="mt-4 max-w-md text-sm leading-relaxed text-[#52525B]">
              {{ api.university().campuses[0].address }}
            </p>
            <p class="mt-3 text-xs text-[#6E6A63]">
              Established {{ api.university().originYear }} · Upgraded {{ api.university().upgradedYear }} ({{ api.university().universityAct }})
            </p>
          </div>

          <div class="md:col-span-3">
            <h2 class="font-sans text-xs font-semibold tracking-wider text-[#6E6A63] uppercase">
              Conference
            </h2>
            <ul class="mt-4 space-y-2.5 text-sm text-[#52525B]">
              <li><a routerLink="/" class="hover:text-[#0F3D75]">Overview &amp; Host</a></li>
              <li><a routerLink="/call-for-papers" class="hover:text-[#0F3D75]">Call for Papers</a></li>
              <li><a routerLink="/program" class="hover:text-[#0F3D75]">Program &amp; Speakers</a></li>
              <li><a routerLink="/committees" class="hover:text-[#0F3D75]">Committees</a></li>
              <li><a routerLink="/registration" class="hover:text-[#0F3D75]">Registration</a></li>
              <li><a routerLink="/submit" class="hover:text-[#0F3D75]">Submit Manuscript</a></li>
            </ul>
          </div>

          <div class="md:col-span-4">
            <h2 class="font-sans text-xs font-semibold tracking-wider text-[#6E6A63] uppercase">
              Official Contact
            </h2>
            <dl class="mt-4 space-y-2.5 text-sm text-[#52525B]">
              <div class="flex flex-col">
                <dt class="text-xs text-[#6E6A63]">University Office</dt>
                <dd class="font-mono tabular-nums text-[#18181B]">
                  {{ api.university().contacts.generalPhones.join(' · ') }}
                </dd>
              </div>
              <div class="flex flex-col">
                <dt class="text-xs text-[#6E6A63]">Registrar Office</dt>
                <dd class="font-mono tabular-nums text-[#18181B]">
                  {{ api.university().contacts.registrarPhone }} ·
                  <a
                    [href]="'mailto:' + api.university().contacts.registrarEmail"
                    class="font-sans text-[#0F3D75] hover:underline"
                  >
                    {{ api.university().contacts.registrarEmail }}
                  </a>
                </dd>
              </div>
              <div class="flex flex-col">
                <dt class="text-xs text-[#6E6A63]">General Email</dt>
                <dd>
                  <a
                    [href]="'mailto:' + api.university().contacts.generalEmails[0]"
                    class="text-[#0F3D75] hover:underline"
                  >
                    {{ api.university().contacts.generalEmails[0] }}
                  </a>
                </dd>
              </div>
              <div class="pt-1">
                <a
                  [href]="api.university().contacts.officialWebsite"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-xs font-medium text-[#18181B] underline underline-offset-4 hover:text-[#0F3D75]"
                >
                  ptsnsuniversity.ac.in
                </a>
              </div>
            </dl>
          </div>
        </div>

        <div
          class="mt-12 flex flex-col gap-3 border-t border-[#E2DCD2] pt-6 text-xs text-[#6E6A63] sm:flex-row sm:items-center sm:justify-between"
        >
          <p>Pandit Shambhu Nath Shukla University, Shahdol, Madhya Pradesh — 484001</p>
          <a routerLink="/venue" class="hover:text-[#0F3D75]">Travel &amp; Campus Map</a>
        </div>
      </div>
    </footer>
  `,
})
export class SiteFooter {
  protected readonly api = inject(ConferenceApi);
}
