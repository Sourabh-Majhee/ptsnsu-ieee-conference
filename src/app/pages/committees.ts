import {ChangeDetectionStrategy, Component, computed, inject, OnInit, signal} from '@angular/core';
import {EmptyState} from '../components/empty-state';
import {ConferenceApi} from '../services/conference-api';
import {filterCommitteeByRole} from '../shared/validation';

const COMMITTEE_GROUPS = ['All', 'Patron', 'General Chair', 'TPC', 'Advisory', 'Organizing'] as const;

@Component({
  selector: 'app-committees-page',
  imports: [EmptyState],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="border-b border-[#E2DCD2] bg-[#F2EEE7]">
      <div class="mx-auto max-w-[1280px] px-5 py-14 md:px-8 md:py-16">
        <p class="text-xs font-medium tracking-wide text-[#6E6A63]">Governance &amp; Academic Oversight</p>
        <h1 class="mt-2 font-serif text-4xl font-semibold text-[#18181B] md:text-5xl">
          Committees &amp; Leadership
        </h1>
        <p class="mt-4 max-w-[65ch] text-base leading-relaxed text-[#52525B]">
          Verified host university administration at Pandit Shambhu Nath Shukla University alongside
          conference committees synchronized from the connected backend API.
        </p>
      </div>
    </section>

    <section class="border-b border-[#E2DCD2] bg-white">
      <div class="mx-auto max-w-[1280px] px-5 py-14 md:px-8">
        <h2 class="font-serif text-3xl font-semibold text-[#18181B]">
          University Administration
        </h2>
        <p class="mt-2 text-sm text-[#6E6A63]">
          Official leadership directory of {{ api.university().name }}, Shahdol.
        </p>

        <div class="mt-7 grid gap-6 md:grid-cols-3">
          @for (leader of api.university().leadership; track leader.role) {
            <article class="border border-[#E2DCD2] bg-[#FBF9F5] p-6">
              <p class="text-xs text-[#7C4D1E]">{{ leader.role }}</p>
              <h3 class="mt-2 font-serif text-2xl font-semibold text-[#18181B]">
                {{ leader.name }}
              </h3>
              @if (leader.email) {
                <p class="mt-3 text-sm">
                  <a
                    [href]="'mailto:' + leader.email"
                    class="text-[#0F3D75] hover:underline"
                  >
                    {{ leader.email }}
                  </a>
                </p>
              }
              @if (leader.phone) {
                <p class="mt-1 font-mono text-xs tabular-nums text-[#52525B]">
                  {{ leader.phone }}
                </p>
              }
            </article>
          }
        </div>
      </div>
    </section>

    <section class="bg-[#FBF9F5]">
      <div class="mx-auto max-w-[1280px] px-5 py-14 md:px-8">
        <div class="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 class="font-serif text-3xl font-semibold text-[#18181B]">
              Conference Committees
            </h2>
            <p class="mt-1 text-sm text-[#6E6A63]">
              Patron, General Chair, Technical Program, Advisory, and Organizing members.
            </p>
          </div>

          <div
            class="flex flex-wrap gap-1 border border-[#E2DCD2] bg-white p-1"
            role="group"
            aria-label="Filter committee group"
          >
            @for (group of groups; track group) {
              <button
                type="button"
                (click)="selectedGroup.set(group)"
                [class]="
                  selectedGroup() === group
                    ? 'bg-[#0F3D75] px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 cursor-pointer'
                    : 'px-3 py-1.5 text-xs font-medium text-[#52525B] hover:text-[#18181B] whitespace-nowrap shrink-0 cursor-pointer'
                "
              >
                {{ group }}
              </button>
            }
          </div>
        </div>

        <div class="mt-7">
          @if (api.committees().length > 0) {
            @if (filteredMembers().length > 0) {
              <div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                @for (member of filteredMembers(); track member.id) {
                  <article class="border border-[#E2DCD2] bg-white p-6">
                    <p class="text-xs text-[#6E6A63]">
                      {{ member.group }} · {{ member.role }}
                    </p>
                    <h3 class="mt-2 font-serif text-xl font-semibold text-[#18181B]">
                      {{ member.name }}
                    </h3>
                    <p class="mt-1 text-sm text-[#52525B]">
                      {{ member.affiliation }}
                      @if (member.department) {
                        <span> — {{ member.department }}</span>
                      }
                    </p>
                  </article>
                }
              </div>
            } @else {
              <app-empty-state
                kicker="No Members in Role"
                heading="No committee members listed under this filter"
                message="Select another committee group or choose All to view all published members."
                [showRetry]="false"
              />
            }
          } @else {
            <app-empty-state
              heading="Conference committee roster pending"
              message="No committee members are fabricated. Connect your backend database to GET /api/committees to display verified Patron, TPC, Advisory, and Organizing members."
              (retry)="api.fetchCommittees()"
            />
          }
        </div>
      </div>
    </section>
  `,
})
export class CommitteesPage implements OnInit {
  protected readonly api = inject(ConferenceApi);
  protected readonly groups = COMMITTEE_GROUPS;
  protected readonly selectedGroup = signal<string>('All');

  protected readonly filteredMembers = computed(() =>
    filterCommitteeByRole(this.api.committees(), this.selectedGroup()),
  );

  ngOnInit(): void {
    void this.api.fetchCommittees();
  }
}
