import {ChangeDetectionStrategy, Component, inject, OnInit} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {RouterLink} from '@angular/router';
import {EmptyState} from '../components/empty-state';
import {ConferenceApi} from '../services/conference-api';
import {isSafeHttpUrl} from '../shared/validation';

@Component({
  selector: 'app-call-for-papers-page',
  imports: [RouterLink, MatIconModule, EmptyState],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="border-b border-[#E2DCD2] bg-[#F2EEE7]">
      <div class="mx-auto max-w-[1280px] px-5 py-14 md:px-8 md:py-16">
        <p class="text-xs font-medium tracking-wide text-[#6E6A63]">Author Guidelines &amp; Scope</p>
        <h1 class="mt-2 font-serif text-4xl font-semibold text-[#18181B] md:text-5xl">
          Call for Papers
        </h1>
        <p class="mt-4 max-w-[65ch] text-base leading-relaxed text-[#52525B]">
          Prospective authors are invited to submit original, unpublished research manuscripts
          formatted according to IEEE double-column conference guidelines. Tracks, deadlines,
          templates, and FAQs synchronize directly from the conference backend.
        </p>
        <div class="mt-7">
          <a
            routerLink="/submit"
            class="inline-flex items-center gap-2 bg-[#0F3D75] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B2E59] whitespace-nowrap shrink-0"
          >
            <span>Submit Manuscript</span>
            <mat-icon class="!text-[17px]">arrow_forward</mat-icon>
          </a>
        </div>
      </div>
    </section>

    <section class="border-b border-[#E2DCD2] bg-[#FBF9F5]">
      <div class="mx-auto max-w-[1280px] px-5 py-14 md:px-8">
        <h2 class="font-serif text-3xl font-semibold text-[#18181B]">
          Submission Tracks
        </h2>
        <div class="mt-7">
          @if (api.tracks().length > 0) {
            <div class="grid gap-6 md:grid-cols-2">
              @for (track of api.tracks(); track track.id) {
                <article class="border border-[#E2DCD2] bg-white p-6 md:p-7">
                  <p class="font-mono text-xs tabular-nums text-[#7C4D1E]">
                    Track {{ track.number }}@if (track.chair) { · Chair: {{ track.chair }} }
                  </p>
                  <h3 class="mt-2 font-serif text-2xl font-semibold text-[#18181B]">
                    {{ track.title }}
                  </h3>
                  <p class="mt-2 text-sm leading-relaxed text-[#52525B]">
                    {{ track.description }}
                  </p>
                  @if (track.topics.length > 0) {
                    <ul class="mt-4 grid gap-1.5 border-t border-[#E2DCD2] pt-4 text-sm text-[#18181B] sm:grid-cols-2">
                      @for (topic of track.topics; track topic) {
                        <li class="text-xs text-[#52525B]">— {{ topic }}</li>
                      }
                    </ul>
                  }
                </article>
              }
            </div>
          } @else {
            <app-empty-state
              heading="No conference tracks loaded"
              message="Return records from GET /api/tracks to publish official subject tracks, topic bullets, and track chairs."
              (retry)="api.fetchTracks()"
            />
          }
        </div>
      </div>
    </section>

    <section class="border-b border-[#E2DCD2] bg-white">
      <div class="mx-auto grid max-w-[1280px] gap-12 px-5 py-14 md:px-8 lg:grid-cols-12">
        <div class="lg:col-span-6">
          <h2 class="font-serif text-3xl font-semibold text-[#18181B]">
            Manuscript Standards
          </h2>
          <ol class="mt-6 space-y-5 text-sm leading-relaxed text-[#52525B]">
            <li class="border-b border-[#E2DCD2] pb-4">
              <strong class="block font-sans text-sm font-semibold text-[#18181B]">
                01. Originality &amp; Plagiarism Policy
              </strong>
              <span class="mt-1 block">
                Submitted manuscripts must not be under simultaneous review elsewhere and must
                satisfy IEEE similarity screening criteria prior to peer review.
              </span>
            </li>
            <li class="border-b border-[#E2DCD2] pb-4">
              <strong class="block font-sans text-sm font-semibold text-[#18181B]">
                02. IEEE Double-Column Format
              </strong>
              <span class="mt-1 block">
                Prepare PDF manuscripts using the official IEEE conference LaTeX or Microsoft Word
                template with embedded fonts and clear figures.
              </span>
            </li>
            <li class="border-b border-[#E2DCD2] pb-4">
              <strong class="block font-sans text-sm font-semibold text-[#18181B]">
                03. Peer Review &amp; Presentation
              </strong>
              <span class="mt-1 block">
                Accepted papers undergo peer review coordinated by the Technical Program Committee.
                At least one registered author must present each accepted manuscript.
              </span>
            </li>
          </ol>
        </div>

        <div class="lg:col-span-6">
          <h2 class="font-serif text-3xl font-semibold text-[#18181B]">
            Important Dates
          </h2>
          <div class="mt-6">
            @if (api.dates().length > 0) {
              <dl class="divide-y divide-[#E2DCD2] border-y border-[#E2DCD2]">
                @for (item of api.dates(); track item.id) {
                  <div class="py-4">
                    <div class="flex items-baseline justify-between gap-4">
                      <dt class="text-sm font-medium text-[#18181B]">{{ item.milestone }}</dt>
                      <dd class="font-mono text-sm tabular-nums text-[#0F3D75] shrink-0">
                        {{ item.extendedDate || item.date }}
                      </dd>
                    </div>
                    @if (item.notes) {
                      <p class="mt-1 text-xs text-[#6E6A63]">{{ item.notes }}</p>
                    }
                  </div>
                }
              </dl>
            } @else {
              <app-empty-state
                heading="Deadlines not yet configured"
                message="Official submission, review notification, camera-ready, and registration dates will appear from /api/dates."
                (retry)="api.fetchDates()"
              />
            }
          </div>
        </div>
      </div>
    </section>

    <section class="bg-[#FBF9F5]">
      <div class="mx-auto grid max-w-[1280px] gap-12 px-5 py-14 md:px-8 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="font-serif text-3xl font-semibold text-[#18181B]">
            Downloads &amp; Templates
          </h2>
          <div class="mt-6">
            @if (api.downloads().length > 0) {
              <ul class="divide-y divide-[#E2DCD2] border-y border-[#E2DCD2] bg-white">
                @for (doc of api.downloads(); track doc.id) {
                  <li class="flex items-center justify-between gap-4 p-5">
                    <div>
                      <h3 class="text-sm font-semibold text-[#18181B]">{{ doc.title }}</h3>
                      <p class="mt-1 text-xs text-[#6E6A63]">
                        {{ doc.format }} · {{ doc.description }}
                      </p>
                    </div>
                    @if (isSafeUrl(doc.fileUrl)) {
                      <a
                        [href]="doc.fileUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center gap-1 border border-[#E2DCD2] px-3 py-1.5 text-xs font-medium text-[#0F3D75] hover:border-[#0F3D75] whitespace-nowrap shrink-0"
                      >
                        <mat-icon class="!text-[15px]">download</mat-icon>
                        <span>Download</span>
                      </a>
                    }
                  </li>
                }
              </ul>
            } @else {
              <app-empty-state
                heading="No templates uploaded"
                message="Brochures, Word/LaTeX templates, and copyright forms will appear from /api/downloads."
                (retry)="api.fetchDownloads()"
              />
            }
          </div>
        </div>

        <div class="lg:col-span-7">
          <h2 class="font-serif text-3xl font-semibold text-[#18181B]">
            Frequently Asked Questions
          </h2>
          <div class="mt-6">
            @if (api.faqs().length > 0) {
              <div class="divide-y divide-[#E2DCD2] border-y border-[#E2DCD2]">
                @for (faq of api.faqs(); track faq.id) {
                  <details class="group py-4">
                    <summary class="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#18181B]">
                      <span>{{ faq.question }}</span>
                      <mat-icon class="!text-[18px] text-[#6E6A63] transition-transform group-open:rotate-180">
                        expand_more
                      </mat-icon>
                    </summary>
                    <p class="mt-3 max-w-[65ch] text-sm leading-relaxed text-[#52525B]">
                      {{ faq.answer }}
                    </p>
                  </details>
                }
              </div>
            } @else {
              <app-empty-state
                heading="No author FAQs published"
                message="Frequently asked questions regarding review, camera-ready upload, and presentations populate from /api/faqs."
                (retry)="api.fetchFaqs()"
              />
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class CallForPapersPage implements OnInit {
  protected readonly api = inject(ConferenceApi);

  ngOnInit(): void {
    void Promise.all([
      this.api.fetchTracks(),
      this.api.fetchDates(),
      this.api.fetchDownloads(),
      this.api.fetchFaqs(),
    ]);
  }

  protected isSafeUrl(url: string): boolean {
    return isSafeHttpUrl(url);
  }
}
