import {ChangeDetectionStrategy, Component, computed, inject, OnInit, signal} from '@angular/core';
import {EmptyState} from '../components/empty-state';
import {ConferenceApi} from '../services/conference-api';
import {filterScheduleByDayAndTrack} from '../shared/validation';

@Component({
  selector: 'app-program-page',
  imports: [EmptyState],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="border-b border-[#E2DCD2] bg-[#F2EEE7]">
      <div class="mx-auto max-w-[1280px] px-5 py-14 md:px-8 md:py-16">
        <p class="text-xs font-medium tracking-wide text-[#6E6A63]">Keynotes &amp; Technical Sessions</p>
        <h1 class="mt-2 font-serif text-4xl font-semibold text-[#18181B] md:text-5xl">
          Program &amp; Speakers
        </h1>
        <p class="mt-4 max-w-[65ch] text-base leading-relaxed text-[#52525B]">
          Browse confirmed plenary speakers and filter the technical presentation schedule by day
          and track once synchronized from the conference API.
        </p>
      </div>
    </section>

    <section class="border-b border-[#E2DCD2] bg-white">
      <div class="mx-auto max-w-[1280px] px-5 py-14 md:px-8">
        <h2 class="font-serif text-3xl font-semibold text-[#18181B]">
          Keynote &amp; Invited Speakers
        </h2>
        <div class="mt-7">
          @if (api.speakers().length > 0) {
            <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              @for (speaker of api.speakers(); track speaker.id) {
                <article class="flex flex-col justify-between border border-[#E2DCD2] bg-[#FBF9F5] p-6">
                  <div>
                    <p class="text-xs text-[#7C4D1E]">
                      {{ speaker.keynoteType || 'Keynote Speaker' }}
                    </p>
                    <h3 class="mt-2 font-serif text-2xl font-semibold text-[#18181B]">
                      {{ speaker.name }}
                    </h3>
                    <p class="mt-1 text-sm text-[#52525B]">{{ speaker.designation }}</p>
                    <p class="text-sm text-[#6E6A63]">{{ speaker.affiliation }}</p>
                    <p class="mt-4 border-t border-[#E2DCD2] pt-3 text-sm font-medium text-[#18181B]">
                      {{ speaker.topic }}
                    </p>
                    @if (speaker.bio) {
                      <p class="mt-2 text-xs leading-relaxed text-[#52525B]">{{ speaker.bio }}</p>
                    }
                  </div>
                </article>
              }
            </div>
          } @else {
            <app-empty-state
              heading="No speakers published yet"
              message="Invited keynote speakers, biographies, and lecture titles load directly from GET /api/speakers."
              (retry)="api.fetchSpeakers()"
            />
          }
        </div>
      </div>
    </section>

    <section class="bg-[#FBF9F5]">
      <div class="mx-auto max-w-[1280px] px-5 py-14 md:px-8">
        <div class="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 class="font-serif text-3xl font-semibold text-[#18181B]">
              Technical Schedule
            </h2>
            <p class="mt-1 text-sm text-[#6E6A63]">All session timings shown in IST (UTC+05:30).</p>
          </div>

          @if (api.schedule().length > 0) {
            <div class="flex flex-wrap items-center gap-3">
              <div class="inline-flex border border-[#E2DCD2] bg-white p-1" role="group" aria-label="Filter by day">
                @for (day of availableDays(); track day) {
                  <button
                    type="button"
                    (click)="selectedDay.set(day)"
                    [class]="
                      selectedDay() === day
                        ? 'bg-[#0F3D75] px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 cursor-pointer'
                        : 'px-3 py-1.5 text-xs font-medium text-[#52525B] hover:text-[#18181B] whitespace-nowrap shrink-0 cursor-pointer'
                    "
                  >
                    {{ day }}
                  </button>
                }
              </div>

              <label class="sr-only" for="track-filter">Filter by track</label>
              <select
                id="track-filter"
                [value]="selectedTrack()"
                (change)="onTrackChange($event)"
                class="border border-[#E2DCD2] bg-white px-3 py-2 text-xs font-medium text-[#18181B]"
              >
                @for (track of availableTracks(); track track) {
                  <option [value]="track">{{ track === 'All' ? 'All Tracks' : track }}</option>
                }
              </select>
            </div>
          }
        </div>

        <div class="mt-7">
          @if (api.schedule().length > 0) {
            @if (filteredSessions().length > 0) {
              <div class="overflow-x-auto border border-[#E2DCD2] bg-white">
                <table class="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead class="border-b border-[#E2DCD2] bg-[#F2EEE7] text-xs font-semibold text-[#52525B]">
                    <tr>
                      <th class="px-5 py-3.5">Day &amp; Time</th>
                      <th class="px-5 py-3.5">Session</th>
                      <th class="px-5 py-3.5">Track</th>
                      <th class="px-5 py-3.5">Hall / Room</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-[#E2DCD2]">
                    @for (session of filteredSessions(); track session.id) {
                      <tr>
                        <td class="px-5 py-4 align-top font-mono text-xs tabular-nums text-[#18181B] whitespace-nowrap">
                          {{ session.day }}<br />
                          <span class="text-[#6E6A63]">{{ session.startTime }} – {{ session.endTime }}</span>
                        </td>
                        <td class="px-5 py-4 align-top">
                          <p class="font-medium text-[#18181B]">{{ session.title }}</p>
                          @if (session.speaker || session.chair) {
                            <p class="mt-1 text-xs text-[#6E6A63]">
                              @if (session.speaker) { Speaker: {{ session.speaker }} }
                              @if (session.speaker && session.chair) { · }
                              @if (session.chair) { Chair: {{ session.chair }} }
                            </p>
                          }
                        </td>
                        <td class="px-5 py-4 align-top text-xs text-[#52525B]">{{ session.track }}</td>
                        <td class="px-5 py-4 align-top text-xs text-[#18181B]">{{ session.room }}</td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            } @else {
              <app-empty-state
                kicker="No Matches"
                heading="No sessions match the selected filters"
                message="Try switching the day or track filter back to view all scheduled sessions."
                [showRetry]="false"
              />
            }
          } @else {
            <app-empty-state
              heading="Technical schedule awaiting publication"
              message="Session slots, hall assignments, chairs, and track timings load directly from GET /api/schedule."
              (retry)="api.fetchSchedule()"
            />
          }
        </div>
      </div>
    </section>
  `,
})
export class ProgramPage implements OnInit {
  protected readonly api = inject(ConferenceApi);
  protected readonly selectedDay = signal('All');
  protected readonly selectedTrack = signal('All');

  protected readonly availableDays = computed(() => {
    const days = new Set(this.api.schedule().map((s) => s.day));
    return ['All', ...Array.from(days)];
  });

  protected readonly availableTracks = computed(() => {
    const tracks = new Set(this.api.schedule().map((s) => s.track));
    return ['All', ...Array.from(tracks)];
  });

  protected readonly filteredSessions = computed(() =>
    filterScheduleByDayAndTrack(this.api.schedule(), this.selectedDay(), this.selectedTrack()),
  );

  ngOnInit(): void {
    void Promise.all([this.api.fetchSpeakers(), this.api.fetchSchedule()]);
  }

  protected onTrackChange(event: Event): void {
    const target = event.target as HTMLSelectElement | null;
    this.selectedTrack.set(target?.value || 'All');
  }
}
