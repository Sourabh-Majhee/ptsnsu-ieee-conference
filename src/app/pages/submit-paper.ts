import {HttpErrorResponse} from '@angular/common/http';
import {ChangeDetectionStrategy, Component, computed, inject, OnInit, signal} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {ConferenceApi} from '../services/conference-api';
import {PaperSubmissionRecord} from '../shared/models';
import {countWords} from '../shared/validation';

@Component({
  selector: 'app-submit-paper-page',
  imports: [ReactiveFormsModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="border-b border-[#E2DCD2] bg-[#F2EEE7]">
      <div class="mx-auto max-w-[1280px] px-5 py-14 md:px-8 md:py-16">
        <p class="text-xs font-medium tracking-wide text-[#6E6A63]">Author Submission Portal</p>
        <h1 class="mt-2 font-serif text-4xl font-semibold text-[#18181B] md:text-5xl">
          Submit Paper
        </h1>
        <p class="mt-4 max-w-[65ch] text-base leading-relaxed text-[#52525B]">
          Register manuscript metadata through the conference API and receive a tracking Paper ID.
          All submissions are validated server-side before recording.
        </p>
      </div>
    </section>

    <section class="bg-[#FBF9F5]">
      <div class="mx-auto grid max-w-[1280px] gap-12 px-5 py-14 md:px-8 lg:grid-cols-12">
        <!-- Submission Form -->
        <div class="lg:col-span-8">
          @if (submittedRecord(); as rec) {
            <div class="border border-[#0F3D75]/30 bg-white p-7 md:p-9" role="status">
              <p class="text-xs font-medium tracking-wide text-[#0F3D75]">Submission Recorded</p>
              <h2 class="mt-2 font-serif text-3xl font-semibold text-[#18181B]">
                Manuscript Received
              </h2>
              <p class="mt-3 text-sm leading-relaxed text-[#52525B]">
                Save your tracking Paper ID below to check review status later.
              </p>

              <dl class="mt-6 grid gap-4 border-y border-[#E2DCD2] py-5 text-sm sm:grid-cols-2">
                <div>
                  <dt class="text-xs text-[#6E6A63]">Paper ID</dt>
                  <dd class="mt-1 font-mono text-base font-medium tabular-nums text-[#0F3D75]">
                    {{ rec.id }}
                  </dd>
                </div>
                <div>
                  <dt class="text-xs text-[#6E6A63]">Current Status</dt>
                  <dd class="mt-1 font-medium text-[#18181B]">{{ rec.status }}</dd>
                </div>
                <div class="sm:col-span-2">
                  <dt class="text-xs text-[#6E6A63]">Manuscript Title</dt>
                  <dd class="mt-1 font-medium text-[#18181B]">{{ rec.title }}</dd>
                </div>
                <div>
                  <dt class="text-xs text-[#6E6A63]">Corresponding Author</dt>
                  <dd class="mt-1 text-[#18181B]">{{ rec.correspondingAuthor }}</dd>
                </div>
                <div>
                  <dt class="text-xs text-[#6E6A63]">Track</dt>
                  <dd class="mt-1 text-[#18181B]">{{ rec.track }}</dd>
                </div>
              </dl>

              <button
                type="button"
                (click)="resetSubmission()"
                class="mt-6 inline-flex items-center gap-2 border border-[#E2DCD2] px-5 py-2.5 text-xs font-semibold text-[#18181B] hover:border-[#0F3D75] hover:text-[#0F3D75] cursor-pointer"
              >
                <mat-icon class="!text-[16px]">add</mat-icon>
                <span>Submit Another Manuscript</span>
              </button>
            </div>
          } @else {
            <form
              [formGroup]="form"
              (ngSubmit)="onSubmit()"
              novalidate
              class="border border-[#E2DCD2] bg-white p-6 md:p-9"
            >
              <h2 class="font-serif text-2xl font-semibold text-[#18181B]">
                Manuscript Details
              </h2>
              <p class="mt-1 text-xs text-[#6E6A63]">
                All fields marked with * are required for submission validation.
              </p>

              @if (serverError()) {
                <div
                  class="mt-5 border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
                  role="alert"
                >
                  {{ serverError() }}
                </div>
              }

              <div class="mt-7 grid gap-5 sm:grid-cols-2">
                <div class="sm:col-span-2">
                  <label for="paper-title" class="block text-xs font-semibold text-[#18181B]">
                    Manuscript Title *
                  </label>
                  <input
                    id="paper-title"
                    type="text"
                    formControlName="title"
                    placeholder="Enter the full research paper title"
                    class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                  />
                  @if (fieldError('title')) {
                    <p class="mt-1 text-xs text-red-700">{{ fieldError('title') }}</p>
                  }
                </div>

                <div>
                  <label for="author-name" class="block text-xs font-semibold text-[#18181B]">
                    Corresponding Author *
                  </label>
                  <input
                    id="author-name"
                    type="text"
                    formControlName="correspondingAuthor"
                    placeholder="Full name"
                    class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                  />
                  @if (fieldError('correspondingAuthor')) {
                    <p class="mt-1 text-xs text-red-700">{{ fieldError('correspondingAuthor') }}</p>
                  }
                </div>

                <div>
                  <label for="author-email" class="block text-xs font-semibold text-[#18181B]">
                    Email Address *
                  </label>
                  <input
                    id="author-email"
                    type="email"
                    formControlName="email"
                    placeholder="author@institution.edu"
                    class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                  />
                  @if (fieldError('email')) {
                    <p class="mt-1 text-xs text-red-700">{{ fieldError('email') }}</p>
                  }
                </div>

                <div>
                  <label for="author-affiliation" class="block text-xs font-semibold text-[#18181B]">
                    Institution / Affiliation *
                  </label>
                  <input
                    id="author-affiliation"
                    type="text"
                    formControlName="affiliation"
                    placeholder="University or organization name"
                    class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                  />
                  @if (fieldError('affiliation')) {
                    <p class="mt-1 text-xs text-red-700">{{ fieldError('affiliation') }}</p>
                  }
                </div>

                <div>
                  <label for="paper-track" class="block text-xs font-semibold text-[#18181B]">
                    Conference Track *
                  </label>
                  @if (api.tracks().length > 0) {
                    <select
                      id="paper-track"
                      formControlName="track"
                      class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                    >
                      <option value="">Select a track</option>
                      @for (track of api.tracks(); track track.id) {
                        <option [value]="track.title">Track {{ track.number }}: {{ track.title }}</option>
                      }
                    </select>
                  } @else {
                    <input
                      id="paper-track"
                      type="text"
                      formControlName="track"
                      placeholder="Specify subject area / track"
                      class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                    />
                  }
                  @if (fieldError('track')) {
                    <p class="mt-1 text-xs text-red-700">{{ fieldError('track') }}</p>
                  }
                </div>

                <div class="sm:col-span-2">
                  <label for="co-authors" class="block text-xs font-semibold text-[#18181B]">
                    Co-Authors (Optional)
                  </label>
                  <input
                    id="co-authors"
                    type="text"
                    formControlName="coAuthors"
                    placeholder="Comma-separated co-author names"
                    class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                  />
                </div>

                <div class="sm:col-span-2">
                  <div class="flex items-baseline justify-between gap-2">
                    <label for="paper-abstract" class="block text-xs font-semibold text-[#18181B]">
                      Abstract (minimum 25 words) *
                    </label>
                    <span class="font-mono text-xs tabular-nums text-[#6E6A63]">
                      {{ abstractWordCount() }} words
                    </span>
                  </div>
                  <textarea
                    id="paper-abstract"
                    rows="5"
                    formControlName="abstract"
                    placeholder="Summarize the research problem, methodology, and principal findings."
                    class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                  ></textarea>
                  @if (fieldError('abstract')) {
                    <p class="mt-1 text-xs text-red-700">{{ fieldError('abstract') }}</p>
                  }
                </div>

                <div>
                  <label for="paper-keywords" class="block text-xs font-semibold text-[#18181B]">
                    Keywords *
                  </label>
                  <input
                    id="paper-keywords"
                    type="text"
                    formControlName="keywords"
                    placeholder="e.g. signal processing, edge AI"
                    class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                  />
                  @if (fieldError('keywords')) {
                    <p class="mt-1 text-xs text-red-700">{{ fieldError('keywords') }}</p>
                  }
                </div>

                <div>
                  <label for="manuscript-url" class="block text-xs font-semibold text-[#18181B]">
                    Manuscript PDF Link (Optional)
                  </label>
                  <input
                    id="manuscript-url"
                    type="url"
                    formControlName="manuscriptUrl"
                    placeholder="https://..."
                    class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                  />
                  @if (fieldError('manuscriptUrl')) {
                    <p class="mt-1 text-xs text-red-700">{{ fieldError('manuscriptUrl') }}</p>
                  }
                </div>

                <div class="sm:col-span-2">
                  <label class="flex items-start gap-3 text-xs leading-relaxed text-[#52525B] cursor-pointer">
                    <input
                      type="checkbox"
                      formControlName="originalityConfirmed"
                      class="mt-0.5 h-4 w-4 accent-[#0F3D75]"
                    />
                    <span>
                      I confirm this manuscript is original, unpublished, not currently under review
                      elsewhere, and prepared in compliance with IEEE publication ethics. *
                    </span>
                  </label>
                  @if (fieldError('originalityConfirmed')) {
                    <p class="mt-1 text-xs text-red-700">{{ fieldError('originalityConfirmed') }}</p>
                  }
                </div>
              </div>

              <div class="mt-8 flex items-center justify-between gap-4 border-t border-[#E2DCD2] pt-6">
                <button
                  type="submit"
                  [disabled]="submitting()"
                  class="inline-flex items-center gap-2 bg-[#0F3D75] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B2E59] disabled:opacity-60 cursor-pointer"
                >
                  <mat-icon class="!text-[17px]">upload_file</mat-icon>
                  <span>{{ submitting() ? 'Submitting...' : 'Submit Manuscript' }}</span>
                </button>
              </div>
            </form>
          }
        </div>

        <!-- Status Lookup Sidebar -->
        <aside class="space-y-6 lg:col-span-4">
          <div class="border border-[#E2DCD2] bg-white p-6">
            <h2 class="font-serif text-2xl font-semibold text-[#18181B]">
              Check Paper Status
            </h2>
            <p class="mt-1.5 text-xs leading-relaxed text-[#52525B]">
              Look up a submitted manuscript using the exact Paper ID returned upon submission.
            </p>

            <form [formGroup]="lookupForm" (ngSubmit)="onLookup()" class="mt-4 space-y-3">
              <div>
                <label for="lookup-paper-id" class="block text-xs font-semibold text-[#18181B]">
                  Paper ID
                </label>
                <input
                  id="lookup-paper-id"
                  type="text"
                  formControlName="paperId"
                  placeholder="PTSNSU-PAP-2026-0001"
                  class="mt-1 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3 py-2 font-mono text-xs text-[#18181B]"
                />
              </div>
              <button
                type="submit"
                [disabled]="lookingUp()"
                class="inline-flex w-full items-center justify-center gap-2 border border-[#18181B] px-4 py-2 text-xs font-semibold text-[#18181B] transition-colors hover:bg-[#18181B] hover:text-white cursor-pointer"
              >
                <mat-icon class="!text-[16px]">search</mat-icon>
                <span>{{ lookingUp() ? 'Checking...' : 'Look Up Status' }}</span>
              </button>
            </form>

            @if (lookupError()) {
              <p class="mt-4 border-t border-[#E2DCD2] pt-3 text-xs text-red-700" role="alert">
                {{ lookupError() }}
              </p>
            }

            @if (lookupResult(); as found) {
              <dl class="mt-4 space-y-2 border-t border-[#E2DCD2] pt-4 text-xs">
                <div class="flex justify-between gap-2">
                  <dt class="text-[#6E6A63]">ID</dt>
                  <dd class="font-mono text-[#0F3D75]">{{ found.id }}</dd>
                </div>
                <div class="flex justify-between gap-2">
                  <dt class="text-[#6E6A63]">Status</dt>
                  <dd class="font-semibold text-[#18181B]">{{ found.status }}</dd>
                </div>
                <div>
                  <dt class="text-[#6E6A63]">Title</dt>
                  <dd class="mt-0.5 text-[#18181B]">{{ found.title }}</dd>
                </div>
                <div>
                  <dt class="text-[#6E6A63]">Author</dt>
                  <dd class="mt-0.5 text-[#18181B]">{{ found.correspondingAuthor }}</dd>
                </div>
              </dl>
            }
          </div>

          <div class="border border-[#E2DCD2] bg-[#F2EEE7] p-6 text-xs leading-relaxed text-[#52525B]">
            <h3 class="font-sans text-xs font-semibold text-[#18181B]">
              API Connection Note
            </h3>
            <p class="mt-2">
              Submissions post to <span class="font-mono text-[#18181B]">POST /api/submissions</span>
              and status lookups query
              <span class="font-mono text-[#18181B]">GET /api/submissions/:id</span>. Configure
              <span class="font-mono text-[#18181B]">CONFERENCE_API_BASE_URL</span> on the server
              to persist directly to your database backend.
            </p>
          </div>
        </aside>
      </div>
    </section>
  `,
})
export class SubmitPaperPage implements OnInit {
  protected readonly api = inject(ConferenceApi);
  protected readonly submitting = signal(false);
  protected readonly lookingUp = signal(false);
  protected readonly serverError = signal<string | null>(null);
  protected readonly serverFieldErrors = signal<Record<string, string>>({});
  protected readonly submittedRecord = signal<PaperSubmissionRecord | null>(null);
  protected readonly lookupResult = signal<PaperSubmissionRecord | null>(null);
  protected readonly lookupError = signal<string | null>(null);
  private readonly abstractText = signal('');

  protected readonly abstractWordCount = computed(() => countWords(this.abstractText()));

  protected readonly form = new FormGroup({
    title: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.minLength(10)]}),
    correspondingAuthor: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.minLength(2)]}),
    email: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.email]}),
    affiliation: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.minLength(2)]}),
    track: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.minLength(2)]}),
    coAuthors: new FormControl('', {nonNullable: true}),
    abstract: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    keywords: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.minLength(3)]}),
    manuscriptUrl: new FormControl('', {nonNullable: true}),
    originalityConfirmed: new FormControl(false, {nonNullable: true, validators: [Validators.requiredTrue]}),
  });

  protected readonly lookupForm = new FormGroup({
    paperId: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
  });

  constructor() {
    this.form.controls.abstract.valueChanges.subscribe((value) => {
      this.abstractText.set(value);
    });
  }

  ngOnInit(): void {
    void this.api.fetchTracks();
  }

  protected fieldError(field: keyof typeof this.form.controls): string | null {
    const serverMsg = this.serverFieldErrors()[field];
    if (serverMsg) {
      return serverMsg;
    }
    const control = this.form.controls[field];
    if (!control.touched || !control.invalid) {
      return null;
    }
    if (control.hasError('required') || control.hasError('requiredTrue')) {
      return 'This field is required.';
    }
    if (control.hasError('email')) {
      return 'Enter a valid email address.';
    }
    if (control.hasError('minlength')) {
      return 'Input is too short.';
    }
    return 'Please verify this field.';
  }

  protected async onSubmit(): Promise<void> {
    this.serverError.set(null);
    this.serverFieldErrors.set({});
    this.form.markAllAsTouched();

    if (this.abstractWordCount() < 25) {
      this.serverFieldErrors.set({
        abstract: 'Provide a manuscript abstract of at least 25 words.',
      });
      return;
    }
    if (this.form.invalid) {
      this.serverError.set('Please complete all required fields before submitting.');
      return;
    }

    this.submitting.set(true);
    try {
      const value = this.form.getRawValue();
      const record = await this.api.submitPaper({
        ...value,
        coAuthors: value.coAuthors || undefined,
        manuscriptUrl: value.manuscriptUrl || undefined,
      });
      this.submittedRecord.set(record);
      this.lookupForm.controls.paperId.setValue(record.id);
    } catch (err) {
      if (err instanceof HttpErrorResponse && err.error?.errors) {
        this.serverFieldErrors.set(err.error.errors as Record<string, string>);
        this.serverError.set('Please fix the highlighted validation errors.');
      } else {
        this.serverError.set('Unable to submit manuscript. Please try again.');
      }
    } finally {
      this.submitting.set(false);
    }
  }

  protected resetSubmission(): void {
    this.submittedRecord.set(null);
    this.serverError.set(null);
    this.serverFieldErrors.set({});
    this.form.reset({originalityConfirmed: false});
    this.abstractText.set('');
  }

  protected async onLookup(): Promise<void> {
    const id = this.lookupForm.controls.paperId.value.trim();
    this.lookupError.set(null);
    this.lookupResult.set(null);
    if (!id) {
      this.lookupError.set('Enter a valid Paper ID.');
      return;
    }

    this.lookingUp.set(true);
    try {
      const result = await this.api.lookupSubmission(id);
      this.lookupResult.set(result);
    } catch {
      this.lookupError.set('No submission found for that Paper ID.');
    } finally {
      this.lookingUp.set(false);
    }
  }
}
