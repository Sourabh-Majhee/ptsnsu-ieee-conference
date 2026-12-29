import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {RouterLink} from '@angular/router';
import {EmptyState} from '../components/empty-state';
import {ConferenceApi} from '../services/conference-api';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, MatIconModule, EmptyState],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Editorial Marquee Hero -->
    <section class="border-b border-[#E2DCD2] bg-[#FBF9F5]">
      <div class="mx-auto max-w-[1280px] px-5 py-10 md:px-8 md:py-16">
        <div class="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div class="flex flex-col justify-center lg:col-span-5 lg:py-2">
            <div>
              <div class="mb-5 flex flex-wrap items-center gap-4">
                <img
                  src="/assets/images/ptsnsu-logo.svg"
                  alt="Pandit Shambhu Nath Shukla University, Shahdol seal"
                  referrerpolicy="no-referrer"
                  class="h-14 w-14 shrink-0 object-contain"
                />
                <span class="h-9 w-px bg-[#E2DCD2]" aria-hidden="true"></span>
                <img
                  src="/assets/images/ieee-logo.svg"
                  alt="IEEE"
                  referrerpolicy="no-referrer"
                  class="h-8 w-auto shrink-0 object-contain"
                />
              </div>
              <p class="text-xs font-medium tracking-wide text-[#6E6A63]">
                Shahdol, Madhya Pradesh · Hosted by {{ api.university().shortName }}
              </p>
              <h1
                class="mt-3 font-serif text-[clamp(2.15rem,3.3vw,3.15rem)] leading-[1.1] font-semibold tracking-tight text-[#18181B]"
              >
                @if (api.conference().editionTitle) {
                  {{ api.conference().editionTitle }}
                } @else {
                  IEEE International Conference at PTSNSU Shahdol
                }
              </h1>
              <p class="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-[#52525B]">
                @if (api.conference().themeStatement) {
                  {{ api.conference().themeStatement }}
                } @else {
                  An academic forum hosted at Pandit Shambhu Nath Shukla University, bringing
                  researchers, faculty, and engineers together in Shahdol. All edition schedules,
                  tracks, and speakers load live from the connected backend.
                }
              </p>
            </div>

            <div class="mt-8 flex flex-wrap items-center gap-5">
              <a
                routerLink="/submit"
                class="inline-flex items-center justify-center gap-2 bg-[#0F3D75] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B2E59] whitespace-nowrap shrink-0"
              >
                <span>Submit Paper</span>
                <mat-icon class="!text-[17px]">arrow_forward</mat-icon>
              </a>
              <a
                routerLink="/call-for-papers"
                class="inline-flex items-center gap-1.5 text-sm font-medium text-[#18181B] underline decoration-[#E2DCD2] underline-offset-4 transition-colors hover:text-[#0F3D75] hover:decoration-[#0F3D75] whitespace-nowrap shrink-0"
              >
                <span>Call for Papers</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-7">
            <figure class="h-full overflow-hidden border border-[#E2DCD2] bg-[#EAE4DA]">
              @if (!heroImgFailed()) {
                <img
                  src="/assets/images/hero_campus_auditorium_1798557413424.jpg"
                  alt="Pandit Shambhu Nath Shukla University academic campus and auditorium surrounded by Vindhya plateau greenery"
                  referrerpolicy="no-referrer"
                  (error)="heroImgFailed.set(true)"
                  class="aspect-[16/10] w-full object-cover lg:h-full lg:aspect-auto"
                />
              } @else {
                <div
                  class="flex aspect-[16/10] w-full flex-col items-center justify-center bg-[#E8E2D7] p-8 text-center lg:h-full lg:min-h-[340px]"
                >
                  <mat-icon class="!text-[36px] text-[#6E6A63]">account_balance</mat-icon>
                  <p class="mt-3 font-serif text-xl text-[#18181B]">
                    Pandit Shambhu Nath Shukla University
                  </p>
                  <p class="mt-1 text-xs text-[#52525B]">Nawalpur Campus, Shahdol</p>
                </div>
              }
            </figure>
          </div>
        </div>
      </div>

      <!-- Full-width Operational Utility Ribbon -->
      <div class="border-t border-[#E2DCD2] bg-[#F2EEE7]">
        <div
          class="mx-auto grid max-w-[1280px] divide-y divide-[#E2DCD2] px-5 sm:grid-cols-2 sm:divide-y-0 md:px-8 lg:grid-cols-4 lg:divide-x"
        >
          <div class="py-5 sm:pr-6 lg:px-6 lg:first:pl-0">
            <p class="text-xs text-[#6E6A63]">Conference Dates</p>
            <p class="mt-1 font-mono text-sm font-medium tabular-nums text-[#18181B]">
              {{ api.conference().datesDisplay || 'To be announced' }}
            </p>
          </div>
          <div class="py-5 sm:pl-6 lg:px-6">
            <p class="text-xs text-[#6E6A63]">Host Venue</p>
            <p class="mt-1 text-sm font-medium text-[#18181B]">
              {{ api.conference().venueHall || 'Nawalpur Campus, Shahdol' }}
            </p>
          </div>
          <div class="py-5 sm:pr-6 lg:px-6">
            <p class="text-xs text-[#6E6A63]">IEEE Conference Record</p>
            <p class="mt-1 font-mono text-sm font-medium tabular-nums text-[#18181B]">
              {{ api.conference().ieeeRecordNumber || 'Pending assignment' }}
            </p>
          </div>
          <div class="py-5 sm:pl-6 lg:px-6 lg:last:pr-0">
            <p class="text-xs text-[#6E6A63]">Participation Mode</p>
            <p class="mt-1 text-sm font-medium text-[#18181B]">
              {{ api.conference().mode || 'To be announced' }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Host University Editorial Profile (Verified Institutional Facts) -->
    <section class="border-b border-[#E2DCD2] bg-white">
      <div class="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-20">
        <div class="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <div class="lg:col-span-5">
            <figure>
              <div class="overflow-hidden border border-[#E2DCD2] bg-[#EAE4DA]">
                @if (!libraryImgFailed()) {
                  <img
                    src="/assets/images/academic_library_archive_1798557415028.jpg"
                    alt="University research library reading room with engineering and scientific journals"
                    referrerpolicy="no-referrer"
                    (error)="libraryImgFailed.set(true)"
                    class="aspect-[4/3] w-full object-cover"
                  />
                } @else {
                  <div class="flex aspect-[4/3] flex-col items-center justify-center bg-[#E8E2D7] p-6 text-center">
                    <mat-icon class="!text-[32px] text-[#6E6A63]">menu_book</mat-icon>
                    <p class="mt-2 font-serif text-lg text-[#18181B]">Academic Library &amp; Archives</p>
                  </div>
                }
              </div>
              <figcaption class="mt-2.5 text-xs italic text-[#6E6A63]">
                Academic heritage rooted in Shahdol since {{ api.university().originYear }}.
              </figcaption>
            </figure>
          </div>

          <div class="flex flex-col justify-center lg:col-span-7">
            <div class="flex items-center gap-3.5">
              <img
                src="/assets/images/ptsnsu-logo.svg"
                alt="Pandit Shambhu Nath Shukla University seal"
                referrerpolicy="no-referrer"
                class="h-12 w-12 shrink-0 object-contain"
              />
              <div>
                <p class="text-xs font-medium tracking-wide text-[#7C4D1E]">Host Institution</p>
                <p class="text-xs text-[#6E6A63]">{{ api.university().hindiName }}</p>
              </div>
            </div>
            <h2 class="mt-3 font-serif text-3xl font-semibold text-[#18181B] md:text-4xl">
              {{ api.university().name }}
            </h2>
            <p class="mt-4 max-w-[65ch] text-[15px] leading-[1.75] text-[#52525B]">
              {{ api.university().description }}
            </p>
            <p class="mt-3 max-w-[65ch] text-[15px] leading-[1.75] text-[#52525B]">
              Named in honor of {{ api.university().namedAfter }}, the university spans a 50-acre
              campus at Nawalpur and a 26-acre city campus near Kotwali Thana.
            </p>

            <dl class="mt-8 grid gap-6 border-t border-[#E2DCD2] pt-6 sm:grid-cols-3">
              <div>
                <dt class="text-xs text-[#6E6A63]">Founded</dt>
                <dd class="mt-1 font-mono text-lg font-medium tabular-nums text-[#18181B]">
                  {{ api.university().originYear }}
                </dd>
              </div>
              <div>
                <dt class="text-xs text-[#6E6A63]">University Status</dt>
                <dd class="mt-1 font-mono text-lg font-medium tabular-nums text-[#18181B]">
                  {{ api.university().upgradedYear }}
                </dd>
              </div>
              <div>
                <dt class="text-xs text-[#6E6A63]">Combined Campuses</dt>
                <dd class="mt-1 font-mono text-lg font-medium tabular-nums text-[#18181B]">
                  76 acres
                </dd>
              </div>
            </dl>

            <div class="mt-7 border-t border-[#E2DCD2] pt-5">
              <p class="text-xs text-[#6E6A63]">Academic Departments</p>
              <p class="mt-2 text-sm leading-relaxed text-[#18181B]">
                {{ api.university().departments.join(' · ') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Research Tracks (API-backed) -->
    <section class="border-b border-[#E2DCD2] bg-[#FBF9F5]">
      <div class="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-20">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="text-xs font-medium tracking-wide text-[#6E6A63]">Call for Papers</p>
            <h2 class="mt-1 font-serif text-3xl font-semibold text-[#18181B] md:text-4xl">
              Research Tracks
            </h2>
          </div>
          <a
            routerLink="/call-for-papers"
            class="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F3D75] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Author guidelines</span>
            <mat-icon class="!text-[16px]">arrow_forward</mat-icon>
          </a>
        </div>

        <div class="mt-8">
          @if (api.tracks().length > 0) {
            <div class="grid gap-6 md:grid-cols-2">
              @for (track of api.tracks(); track track.id) {
                <article class="border border-[#E2DCD2] bg-white p-6 md:p-7">
                  <p class="font-mono text-xs tabular-nums text-[#7C4D1E]">
                    Track {{ track.number }}
                  </p>
                  <h3 class="mt-2 font-serif text-2xl font-semibold text-[#18181B]">
                    {{ track.title }}
                  </h3>
                  <p class="mt-2 text-sm leading-relaxed text-[#52525B]">
                    {{ track.description }}
                  </p>
                  @if (track.topics.length > 0) {
                    <p class="mt-4 border-t border-[#E2DCD2] pt-3 text-xs leading-relaxed text-[#6E6A63]">
                      {{ track.topics.join(' · ') }}
                    </p>
                  }
                </article>
              }
            </div>
          } @else {
            <app-empty-state
              heading="No research tracks published yet"
              message="Connect your backend API to /api/tracks to display approved conference themes, topics of interest, and track chairs automatically."
              actionLabel="Review submission requirements"
              actionLink="/call-for-papers"
              (retry)="api.fetchTracks()"
            />
          }
        </div>
      </div>
    </section>

    <!-- Important Dates & Keynote Speakers -->
    <section class="border-b border-[#E2DCD2] bg-white">
      <div class="mx-auto grid max-w-[1280px] gap-14 px-5 py-16 md:px-8 md:py-20 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <p class="text-xs font-medium tracking-wide text-[#6E6A63]">Submission Timeline</p>
          <h2 class="mt-1 font-serif text-3xl font-semibold text-[#18181B]">
            Important Dates
          </h2>

          <div class="mt-7">
            @if (api.dates().length > 0) {
              <dl class="divide-y divide-[#E2DCD2] border-y border-[#E2DCD2]">
                @for (item of api.dates(); track item.id) {
                  <div class="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <dt class="text-sm font-medium text-[#18181B]">{{ item.milestone }}</dt>
                    <dd class="font-mono text-sm tabular-nums text-[#0F3D75] shrink-0">
                      {{ item.extendedDate || item.date }}
                    </dd>
                  </div>
                }
              </dl>
            } @else {
              <app-empty-state
                heading="Schedule dates pending"
                message="Paper submission, notification, camera-ready, and registration deadlines will populate from /api/dates once published."
                actionLabel="Submit manuscript"
                actionLink="/submit"
                (retry)="api.fetchDates()"
              />
            }
          </div>
        </div>

        <div class="lg:col-span-7">
          <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p class="text-xs font-medium tracking-wide text-[#6E6A63]">Plenary Sessions</p>
              <h2 class="mt-1 font-serif text-3xl font-semibold text-[#18181B]">
                Keynote Speakers
              </h2>
            </div>
            <a
              routerLink="/program"
              class="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F3D75] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Full program</span>
              <mat-icon class="!text-[16px]">arrow_forward</mat-icon>
            </a>
          </div>

          <div class="mt-7">
            @if (api.speakers().length > 0) {
              <div class="grid gap-6 sm:grid-cols-2">
                @for (speaker of api.speakers(); track speaker.id) {
                  <article class="border border-[#E2DCD2] bg-[#FBF9F5] p-6">
                    <p class="text-xs text-[#7C4D1E]">
                      {{ speaker.keynoteType || 'Keynote Address' }}
                    </p>
                    <h3 class="mt-2 font-serif text-2xl font-semibold text-[#18181B]">
                      {{ speaker.name }}
                    </h3>
                    <p class="mt-1 text-sm text-[#52525B]">
                      {{ speaker.designation }} · {{ speaker.affiliation }}
                    </p>
                    <p class="mt-4 border-t border-[#E2DCD2] pt-3 text-sm text-[#18181B]">
                      {{ speaker.topic }}
                    </p>
                  </article>
                }
              </div>
            } @else {
              <app-empty-state
                heading="Confirmed speakers will appear here"
                message="Invited keynote speakers, designations, institutions, and talk abstracts load live from /api/speakers with no placeholder entries."
                actionLabel="Open program schedule"
                actionLink="/program"
                (retry)="api.fetchSpeakers()"
              />
            }
          </div>
        </div>
      </div>
    </section>

    <!-- Announcements & Partners -->
    <section class="border-b border-[#E2DCD2] bg-[#FBF9F5]">
      <div class="mx-auto grid max-w-[1280px] gap-12 px-5 py-16 md:px-8 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <p class="text-xs font-medium tracking-wide text-[#6E6A63]">Bulletins</p>
          <h2 class="mt-1 font-serif text-3xl font-semibold text-[#18181B]">
            Announcements
          </h2>
          <div class="mt-6">
            @if (api.announcements().length > 0) {
              <ul class="divide-y divide-[#E2DCD2] border-y border-[#E2DCD2]">
                @for (note of api.announcements(); track note.id) {
                  <li class="py-5">
                    <p class="font-mono text-xs tabular-nums text-[#6E6A63]">
                      {{ note.date }}@if (note.category) { · {{ note.category }} }
                    </p>
                    <h3 class="mt-1 font-serif text-xl font-semibold text-[#18181B]">
                      {{ note.title }}
                    </h3>
                    <p class="mt-1.5 text-sm leading-relaxed text-[#52525B]">
                      {{ note.summary }}
                    </p>
                  </li>
                }
              </ul>
            } @else {
              <app-empty-state
                heading="No official notices posted"
                message="Conference updates, deadline extensions, and publication notices load dynamically from /api/announcements."
                (retry)="api.fetchAnnouncements()"
              />
            }
          </div>
        </div>

        <div class="lg:col-span-5">
          <p class="text-xs font-medium tracking-wide text-[#6E6A63]">Technical &amp; Academic Support</p>
          <h2 class="mt-1 font-serif text-3xl font-semibold text-[#18181B]">
            Sponsors &amp; Partners
          </h2>
          <div class="mt-6">
            @if (api.sponsors().length > 0) {
              <ul class="divide-y divide-[#E2DCD2] border-y border-[#E2DCD2] bg-white px-6">
                @for (partner of api.sponsors(); track partner.id) {
                  <li class="flex items-baseline justify-between gap-4 py-4">
                    <span class="font-serif text-lg font-semibold text-[#18181B]">
                      {{ partner.name }}
                    </span>
                    <span class="text-xs text-[#6E6A63] shrink-0">{{ partner.tier }}</span>
                  </li>
                }
              </ul>
            } @else {
              <app-empty-state
                heading="Partner roster pending"
                message="Technical co-sponsors, IEEE sections, and institutional partners load from /api/sponsors once confirmed."
                (retry)="api.fetchSponsors()"
              />
            }
          </div>
        </div>
      </div>
    </section>

    <!-- Venue Preview Band -->
    <section class="bg-white">
      <div class="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-20">
        <div class="grid items-stretch gap-10 lg:grid-cols-12">
          <div class="flex flex-col justify-between lg:col-span-5">
            <div>
              <p class="text-xs font-medium tracking-wide text-[#6E6A63]">Venue &amp; Transit</p>
              <h2 class="mt-2 font-serif text-3xl font-semibold text-[#18181B] md:text-4xl">
                Attending in Shahdol
              </h2>
              <p class="mt-4 text-[15px] leading-relaxed text-[#52525B]">
                {{ api.university().campuses[0].address }}. Directly served by Shahdol Railway
                Station (SDL) on the Katni–Bilaspur line, with air connectivity via Jabalpur
                Airport (JLR).
              </p>
              <dl class="mt-6 space-y-3 border-t border-[#E2DCD2] pt-5 text-sm">
                <div class="flex justify-between gap-4">
                  <dt class="text-[#6E6A63]">Rail Hub</dt>
                  <dd class="font-mono text-[#18181B]">SDL · 11–12 km to Nawalpur</dd>
                </div>
                <div class="flex justify-between gap-4">
                  <dt class="text-[#6E6A63]">Nearest Airport</dt>
                  <dd class="font-mono text-[#18181B]">JLR · 140–190 km</dd>
                </div>
                <div class="flex justify-between gap-4">
                  <dt class="text-[#6E6A63]">Helpline</dt>
                  <dd class="font-mono tabular-nums text-[#18181B]">
                    {{ api.university().contacts.generalPhones[0] }}
                  </dd>
                </div>
              </dl>
            </div>
            <div class="mt-8 flex flex-wrap items-center gap-5">
              <a
                routerLink="/registration"
                class="inline-flex items-center justify-center bg-[#0F3D75] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B2E59] whitespace-nowrap shrink-0"
              >
                Register as Delegate
              </a>
              <a
                routerLink="/venue"
                class="inline-flex items-center gap-1.5 text-sm font-medium text-[#18181B] underline decoration-[#E2DCD2] underline-offset-4 hover:text-[#0F3D75] whitespace-nowrap shrink-0"
              >
                <span>Travel guide &amp; contacts</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-7">
            <figure class="h-full overflow-hidden border border-[#E2DCD2] bg-[#EAE4DA]">
              @if (!hallImgFailed()) {
                <img
                  src="/assets/images/conference_research_hall_1798557413932.jpg"
                  alt="Modern timber and navy university auditorium prepared for technical paper sessions"
                  referrerpolicy="no-referrer"
                  (error)="hallImgFailed.set(true)"
                  class="aspect-[4/3] w-full object-cover lg:h-full lg:aspect-auto"
                />
              } @else {
                <div class="flex aspect-[4/3] flex-col items-center justify-center bg-[#E8E2D7] p-8 text-center lg:h-full">
                  <mat-icon class="!text-[36px] text-[#6E6A63]">meeting_room</mat-icon>
                  <p class="mt-3 font-serif text-xl text-[#18181B]">University Auditorium</p>
                  <p class="mt-1 text-xs text-[#52525B]">Nawalpur Campus, Shahdol</p>
                </div>
              }
            </figure>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly api = inject(ConferenceApi);
  protected readonly heroImgFailed = signal(false);
  protected readonly libraryImgFailed = signal(false);
  protected readonly hallImgFailed = signal(false);
}
