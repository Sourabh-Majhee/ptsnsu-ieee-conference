import {HttpErrorResponse} from '@angular/common/http';
import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {ConferenceApi} from '../services/conference-api';
import {InquiryRecord} from '../shared/models';

@Component({
  selector: 'app-venue-page',
  imports: [ReactiveFormsModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="border-b border-[#E2DCD2] bg-[#F2EEE7]">
      <div class="mx-auto max-w-[1280px] px-5 py-14 md:px-8 md:py-16">
        <p class="text-xs font-medium tracking-wide text-[#6E6A63]">Shahdol, Madhya Pradesh — 484001</p>
        <h1 class="mt-2 font-serif text-4xl font-semibold text-[#18181B] md:text-5xl">
          Venue, Travel &amp; Contact
        </h1>
        <p class="mt-4 max-w-[65ch] text-base leading-relaxed text-[#52525B]">
          Verified campus addresses, rail/air connectivity, official university directory, and
          delegate inquiry form for Pandit Shambhu Nath Shukla University.
        </p>
      </div>
    </section>

    <!-- Campuses & Visual -->
    <section class="border-b border-[#E2DCD2] bg-white">
      <div class="mx-auto max-w-[1280px] px-5 py-14 md:px-8">
        <div class="overflow-hidden border border-[#E2DCD2] bg-[#EAE4DA]">
          @if (!regionImgFailed()) {
            <img
              src="/assets/images/venue_shahdol_plateau_1798557413763.jpg"
              alt="Scenic forested hills, reservoir waters, and heritage temple architecture of the Shahdol and Maikal region in Madhya Pradesh"
              referrerpolicy="no-referrer"
              (error)="regionImgFailed.set(true)"
              class="aspect-[21/9] w-full object-cover"
            />
          } @else {
            <div class="flex aspect-[21/9] items-center justify-center bg-[#E8E2D7] p-8 text-center">
              <p class="font-serif text-2xl text-[#18181B]">Shahdol &amp; Maikal Hills Region, Madhya Pradesh</p>
            </div>
          }
        </div>

        <div class="mt-10 grid gap-6 md:grid-cols-2">
          @for (campus of api.university().campuses; track campus.id) {
            <article class="flex flex-col justify-between border border-[#E2DCD2] bg-[#FBF9F5] p-6 md:p-8">
              <div>
                <p class="font-mono text-xs tabular-nums text-[#7C4D1E]">
                  {{ campus.areaAcres }} Acres
                </p>
                <h2 class="mt-2 font-serif text-2xl font-semibold text-[#18181B]">
                  {{ campus.name }}
                </h2>
                <p class="mt-2 text-sm leading-relaxed text-[#18181B]">
                  {{ campus.address }}
                </p>
                <p class="mt-3 text-sm leading-relaxed text-[#52525B]">
                  {{ campus.notes }}
                </p>
                <dl class="mt-5 space-y-1.5 border-t border-[#E2DCD2] pt-4 text-xs text-[#52525B]">
                  <div>
                    <dt class="inline font-semibold text-[#18181B]">Rail: </dt>
                    <dd class="inline">{{ campus.distanceFromRailwayKm }}</dd>
                  </div>
                  <div>
                    <dt class="inline font-semibold text-[#18181B]">Road: </dt>
                    <dd class="inline">{{ campus.distanceFromBusStandKm }}</dd>
                  </div>
                </dl>
              </div>
              <div class="mt-6">
                <a
                  [href]="campus.mapUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F3D75] underline-offset-4 hover:underline"
                >
                  <mat-icon class="!text-[16px]">map</mat-icon>
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- How to Reach -->
    <section class="border-b border-[#E2DCD2] bg-[#FBF9F5]">
      <div class="mx-auto max-w-[1280px] px-5 py-14 md:px-8">
        <h2 class="font-serif text-3xl font-semibold text-[#18181B]">
          How to Reach Shahdol
        </h2>
        <div class="mt-7 grid gap-6 md:grid-cols-3">
          @for (item of api.university().travel; track item.mode) {
            <article class="border border-[#E2DCD2] bg-white p-6">
              <p class="text-xs font-medium text-[#7C4D1E]">
                By {{ item.mode }}@if (item.code) { · {{ item.code }} }
              </p>
              <h3 class="mt-2 font-serif text-2xl font-semibold text-[#18181B]">
                {{ item.hubName }}
              </h3>
              <p class="mt-2 font-mono text-xs tabular-nums text-[#0F3D75]">
                {{ item.distance }}
              </p>
              <p class="mt-1 text-xs text-[#6E6A63]">{{ item.duration }}</p>
              <p class="mt-4 border-t border-[#E2DCD2] pt-3 text-sm leading-relaxed text-[#52525B]">
                {{ item.details }}
              </p>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- Regional Heritage -->
    <section class="border-b border-[#E2DCD2] bg-white">
      <div class="mx-auto max-w-[1280px] px-5 py-14 md:px-8">
        <h2 class="font-serif text-3xl font-semibold text-[#18181B]">
          Around Shahdol
        </h2>
        <p class="mt-2 text-sm text-[#6E6A63]">
          Notable regional landmarks and heritage destinations within driving distance.
        </p>
        <div class="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          @for (place of api.university().nearbyPlaces; track place.name) {
            <article class="border-t border-[#E2DCD2] pt-4">
              <p class="font-mono text-xs tabular-nums text-[#6E6A63]">{{ place.distance }}</p>
              <h3 class="mt-1.5 font-serif text-xl font-semibold text-[#18181B]">
                {{ place.name }}
              </h3>
              <p class="mt-1 text-xs text-[#7C4D1E]">{{ place.travelTime }}</p>
              <p class="mt-2 text-sm leading-relaxed text-[#52525B]">
                {{ place.description }}
              </p>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- Official Directory & Inquiry Form -->
    <section class="bg-[#FBF9F5]">
      <div class="mx-auto grid max-w-[1280px] gap-12 px-5 py-14 md:px-8 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="font-serif text-3xl font-semibold text-[#18181B]">
            Official University Contacts
          </h2>
          <dl class="mt-6 divide-y divide-[#E2DCD2] border-y border-[#E2DCD2] text-sm">
            <div class="py-4">
              <dt class="text-xs text-[#6E6A63]">General Office Landlines</dt>
              <dd class="mt-1 font-mono tabular-nums text-[#18181B]">
                {{ api.university().contacts.generalPhones.join(' · ') }}
              </dd>
            </div>
            <div class="py-4">
              <dt class="text-xs text-[#6E6A63]">Registrar Office</dt>
              <dd class="mt-1 font-mono tabular-nums text-[#18181B]">
                {{ api.university().contacts.registrarPhone }}
              </dd>
              <dd class="mt-0.5">
                <a
                  [href]="'mailto:' + api.university().contacts.registrarEmail"
                  class="text-[#0F3D75] hover:underline"
                >
                  {{ api.university().contacts.registrarEmail }}
                </a>
              </dd>
            </div>
            <div class="py-4">
              <dt class="text-xs text-[#6E6A63]">Vice-Chancellor Office</dt>
              <dd class="mt-1">
                <a
                  [href]="'mailto:' + api.university().contacts.vcEmail"
                  class="text-[#0F3D75] hover:underline"
                >
                  {{ api.university().contacts.vcEmail }}
                </a>
              </dd>
            </div>
            <div class="py-4">
              <dt class="text-xs text-[#6E6A63]">General Enquiries</dt>
              @for (email of api.university().contacts.generalEmails; track email) {
                <dd class="mt-0.5">
                  <a [href]="'mailto:' + email" class="text-[#0F3D75] hover:underline">
                    {{ email }}
                  </a>
                </dd>
              }
            </div>
            <div class="py-4">
              <dt class="text-xs text-[#6E6A63]">
                Admission Helpline ({{ api.university().contacts.admissionHelplineHours }})
              </dt>
              <dd class="mt-1 font-mono tabular-nums text-[#18181B]">
                {{ api.university().contacts.admissionHelpline.join(' · ') }}
              </dd>
            </div>
            <div class="py-4">
              <dt class="text-xs text-[#6E6A63]">Official Website</dt>
              <dd class="mt-1">
                <a
                  [href]="api.university().contacts.officialWebsite"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-[#0F3D75] hover:underline"
                >
                  {{ api.university().contacts.officialWebsite }}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div class="lg:col-span-7">
          @if (inquiryReceipt(); as rec) {
            <div class="border border-[#0F3D75]/30 bg-white p-7 md:p-9" role="status">
              <p class="text-xs font-medium text-[#0F3D75]">Message Received</p>
              <h2 class="mt-2 font-serif text-3xl font-semibold text-[#18181B]">
                Inquiry Submitted
              </h2>
              <p class="mt-3 text-sm text-[#52525B]">
                Reference ID:
                <span class="font-mono font-medium text-[#0F3D75]">{{ rec.id }}</span>
              </p>
              <p class="mt-1 text-sm text-[#52525B]">Subject: {{ rec.subject }}</p>
              <button
                type="button"
                (click)="resetInquiry()"
                class="mt-6 border border-[#E2DCD2] px-5 py-2.5 text-xs font-semibold text-[#18181B] hover:border-[#0F3D75] cursor-pointer"
              >
                Send Another Message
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
                Send an Inquiry
              </h2>
              <p class="mt-1 text-xs text-[#6E6A63]">
                Questions regarding accommodation, local transit, or paper logistics.
              </p>

              @if (serverError()) {
                <div class="mt-4 border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900" role="alert">
                  {{ serverError() }}
                </div>
              }

              <div class="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label for="inq-name" class="block text-xs font-semibold text-[#18181B]">
                    Your Name *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    formControlName="name"
                    placeholder="Full name"
                    class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                  />
                  @if (fieldError('name')) {
                    <p class="mt-1 text-xs text-red-700">{{ fieldError('name') }}</p>
                  }
                </div>

                <div>
                  <label for="inq-email" class="block text-xs font-semibold text-[#18181B]">
                    Email Address *
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    formControlName="email"
                    placeholder="you@institution.edu"
                    class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                  />
                  @if (fieldError('email')) {
                    <p class="mt-1 text-xs text-red-700">{{ fieldError('email') }}</p>
                  }
                </div>

                <div class="sm:col-span-2">
                  <label for="inq-subject" class="block text-xs font-semibold text-[#18181B]">
                    Subject *
                  </label>
                  <input
                    id="inq-subject"
                    type="text"
                    formControlName="subject"
                    placeholder="Brief inquiry topic"
                    class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                  />
                  @if (fieldError('subject')) {
                    <p class="mt-1 text-xs text-red-700">{{ fieldError('subject') }}</p>
                  }
                </div>

                <div class="sm:col-span-2">
                  <label for="inq-message" class="block text-xs font-semibold text-[#18181B]">
                    Message *
                  </label>
                  <textarea
                    id="inq-message"
                    rows="5"
                    formControlName="message"
                    placeholder="Write your message for the conference secretariat."
                    class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                  ></textarea>
                  @if (fieldError('message')) {
                    <p class="mt-1 text-xs text-red-700">{{ fieldError('message') }}</p>
                  }
                </div>
              </div>

              <div class="mt-7 border-t border-[#E2DCD2] pt-6">
                <button
                  type="submit"
                  [disabled]="submitting()"
                  class="inline-flex items-center gap-2 bg-[#0F3D75] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B2E59] disabled:opacity-60 cursor-pointer"
                >
                  <mat-icon class="!text-[17px]">mail</mat-icon>
                  <span>{{ submitting() ? 'Sending...' : 'Send Message' }}</span>
                </button>
              </div>
            </form>
          }
        </div>
      </div>
    </section>
  `,
})
export class VenuePage {
  protected readonly api = inject(ConferenceApi);
  protected readonly regionImgFailed = signal(false);
  protected readonly submitting = signal(false);
  protected readonly serverError = signal<string | null>(null);
  protected readonly serverFieldErrors = signal<Record<string, string>>({});
  protected readonly inquiryReceipt = signal<InquiryRecord | null>(null);

  protected readonly form = new FormGroup({
    name: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.minLength(2)]}),
    email: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.email]}),
    subject: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.minLength(3)]}),
    message: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.minLength(10)]}),
  });

  protected fieldError(field: keyof typeof this.form.controls): string | null {
    const serverMsg = this.serverFieldErrors()[field];
    if (serverMsg) return serverMsg;
    const control = this.form.controls[field];
    if (!control.touched || !control.invalid) return null;
    if (control.hasError('required')) return 'This field is required.';
    if (control.hasError('email')) return 'Enter a valid email address.';
    return 'Input is too short.';
  }

  protected async onSubmit(): Promise<void> {
    this.serverError.set(null);
    this.serverFieldErrors.set({});
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.serverError.set('Please complete all required fields.');
      return;
    }
    this.submitting.set(true);
    try {
      const record = await this.api.sendInquiry(this.form.getRawValue());
      this.inquiryReceipt.set(record);
    } catch (err) {
      if (err instanceof HttpErrorResponse && err.error?.errors) {
        this.serverFieldErrors.set(err.error.errors as Record<string, string>);
        this.serverError.set('Please fix the highlighted errors.');
      } else {
        this.serverError.set('Unable to send inquiry right now.');
      }
    } finally {
      this.submitting.set(false);
    }
  }

  protected resetInquiry(): void {
    this.inquiryReceipt.set(null);
    this.form.reset();
  }
}
