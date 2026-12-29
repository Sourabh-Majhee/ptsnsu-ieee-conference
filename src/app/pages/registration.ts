import {HttpErrorResponse} from '@angular/common/http';
import {ChangeDetectionStrategy, Component, inject, OnInit, signal} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {EmptyState} from '../components/empty-state';
import {ConferenceApi} from '../services/conference-api';
import {RegistrationRecord} from '../shared/models';
import {formatFeeAmount} from '../shared/validation';

@Component({
  selector: 'app-registration-page',
  imports: [ReactiveFormsModule, MatIconModule, EmptyState],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="border-b border-[#E2DCD2] bg-[#F2EEE7]">
      <div class="mx-auto max-w-[1280px] px-5 py-14 md:px-8 md:py-16">
        <p class="text-xs font-medium tracking-wide text-[#6E6A63]">Delegate &amp; Author Registration</p>
        <h1 class="mt-2 font-serif text-4xl font-semibold text-[#18181B] md:text-5xl">
          Registration
        </h1>
        <p class="mt-4 max-w-[65ch] text-base leading-relaxed text-[#52525B]">
          Review fee categories retrieved from the conference API and submit your delegate or
          presenting-author registration request.
        </p>
      </div>
    </section>

    <section class="border-b border-[#E2DCD2] bg-white">
      <div class="mx-auto max-w-[1280px] px-5 py-14 md:px-8">
        <h2 class="font-serif text-3xl font-semibold text-[#18181B]">
          Registration Fee Matrix
        </h2>
        <div class="mt-6">
          @if (api.fees().length > 0) {
            <div class="overflow-x-auto border border-[#E2DCD2]">
              <table class="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead class="border-b border-[#E2DCD2] bg-[#F2EEE7] text-xs font-semibold text-[#52525B]">
                  <tr>
                    <th class="px-5 py-3.5">Category</th>
                    <th class="px-5 py-3.5 text-right">Early Bird (INR)</th>
                    <th class="px-5 py-3.5 text-right">Regular (INR)</th>
                    <th class="px-5 py-3.5 text-right">Early Bird (USD)</th>
                    <th class="px-5 py-3.5 text-right">Regular (USD)</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-[#E2DCD2]">
                  @for (tier of api.fees(); track tier.id) {
                    <tr>
                      <td class="px-5 py-4">
                        <p class="font-medium text-[#18181B]">{{ tier.category }}</p>
                        @if (tier.includes) {
                          <p class="mt-0.5 text-xs text-[#6E6A63]">{{ tier.includes }}</p>
                        }
                      </td>
                      <td class="px-5 py-4 text-right font-mono tabular-nums text-[#18181B]">
                        {{ formatFee(tier.earlyBirdInr, 'INR') }}
                      </td>
                      <td class="px-5 py-4 text-right font-mono tabular-nums text-[#18181B]">
                        {{ formatFee(tier.regularInr, 'INR') }}
                      </td>
                      <td class="px-5 py-4 text-right font-mono tabular-nums text-[#18181B]">
                        {{ formatFee(tier.earlyBirdUsd, 'USD') }}
                      </td>
                      <td class="px-5 py-4 text-right font-mono tabular-nums text-[#18181B]">
                        {{ formatFee(tier.regularUsd, 'USD') }}
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          } @else {
            <app-empty-state
              heading="Fee schedule not yet published"
              message="No registration amounts are fabricated. Approved IEEE member, non-member, student, and industry tiers load directly from GET /api/fees."
              (retry)="api.fetchFees()"
            />
          }
        </div>
      </div>
    </section>

    <section class="bg-[#FBF9F5]">
      <div class="mx-auto grid max-w-[1280px] gap-12 px-5 py-14 md:px-8 lg:grid-cols-12">
        <div class="lg:col-span-8">
          @if (receipt(); as rec) {
            <div class="border border-[#0F3D75]/30 bg-white p-7 md:p-9" role="status">
              <p class="text-xs font-medium tracking-wide text-[#0F3D75]">Registration Logged</p>
              <h2 class="mt-2 font-serif text-3xl font-semibold text-[#18181B]">
                Request Received
              </h2>
              <dl class="mt-6 grid gap-4 border-y border-[#E2DCD2] py-5 text-sm sm:grid-cols-2">
                <div>
                  <dt class="text-xs text-[#6E6A63]">Reference ID</dt>
                  <dd class="mt-1 font-mono text-base font-medium tabular-nums text-[#0F3D75]">
                    {{ rec.id }}
                  </dd>
                </div>
                <div>
                  <dt class="text-xs text-[#6E6A63]">Status</dt>
                  <dd class="mt-1 font-medium text-[#18181B]">{{ rec.status }}</dd>
                </div>
                <div>
                  <dt class="text-xs text-[#6E6A63]">Delegate</dt>
                  <dd class="mt-1 text-[#18181B]">{{ rec.fullName }}</dd>
                </div>
                <div>
                  <dt class="text-xs text-[#6E6A63]">Mode</dt>
                  <dd class="mt-1 text-[#18181B]">{{ rec.attendanceMode }}</dd>
                </div>
              </dl>
              <button
                type="button"
                (click)="resetForm()"
                class="mt-6 inline-flex items-center gap-2 border border-[#E2DCD2] px-5 py-2.5 text-xs font-semibold text-[#18181B] hover:border-[#0F3D75] hover:text-[#0F3D75] cursor-pointer"
              >
                <mat-icon class="!text-[16px]">add</mat-icon>
                <span>Register Another Attendee</span>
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
                Delegate Registration Form
              </h2>
              <p class="mt-1 text-xs text-[#6E6A63]">
                Payment verification links and receipts are issued through your connected backend.
              </p>

              @if (serverError()) {
                <div class="mt-5 border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900" role="alert">
                  {{ serverError() }}
                </div>
              }

              <div class="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label for="reg-name" class="block text-xs font-semibold text-[#18181B]">
                    Full Name *
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    formControlName="fullName"
                    placeholder="As printed on certificate"
                    class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                  />
                  @if (fieldError('fullName')) {
                    <p class="mt-1 text-xs text-red-700">{{ fieldError('fullName') }}</p>
                  }
                </div>

                <div>
                  <label for="reg-email" class="block text-xs font-semibold text-[#18181B]">
                    Email Address *
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    formControlName="email"
                    placeholder="name@institution.edu"
                    class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                  />
                  @if (fieldError('email')) {
                    <p class="mt-1 text-xs text-red-700">{{ fieldError('email') }}</p>
                  }
                </div>

                <div>
                  <label for="reg-phone" class="block text-xs font-semibold text-[#18181B]">
                    Phone Number *
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    formControlName="phone"
                    placeholder="+91 ..."
                    class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 font-mono text-sm text-[#18181B]"
                  />
                  @if (fieldError('phone')) {
                    <p class="mt-1 text-xs text-red-700">{{ fieldError('phone') }}</p>
                  }
                </div>

                <div>
                  <label for="reg-country" class="block text-xs font-semibold text-[#18181B]">
                    Country *
                  </label>
                  <input
                    id="reg-country"
                    type="text"
                    formControlName="country"
                    placeholder="India"
                    class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                  />
                  @if (fieldError('country')) {
                    <p class="mt-1 text-xs text-red-700">{{ fieldError('country') }}</p>
                  }
                </div>

                <div class="sm:col-span-2">
                  <label for="reg-affiliation" class="block text-xs font-semibold text-[#18181B]">
                    Institution / Organization *
                  </label>
                  <input
                    id="reg-affiliation"
                    type="text"
                    formControlName="affiliation"
                    placeholder="University, institute, or company"
                    class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                  />
                  @if (fieldError('affiliation')) {
                    <p class="mt-1 text-xs text-red-700">{{ fieldError('affiliation') }}</p>
                  }
                </div>

                <div>
                  <label for="reg-category" class="block text-xs font-semibold text-[#18181B]">
                    Registration Category *
                  </label>
                  @if (api.fees().length > 0) {
                    <select
                      id="reg-category"
                      formControlName="category"
                      class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                    >
                      <option value="">Select category</option>
                      @for (tier of api.fees(); track tier.id) {
                        <option [value]="tier.category">{{ tier.category }}</option>
                      }
                    </select>
                  } @else {
                    <select
                      id="reg-category"
                      formControlName="category"
                      class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                    >
                      <option value="">Select category</option>
                      <option value="Student / Research Scholar">Student / Research Scholar</option>
                      <option value="Academic / Faculty">Academic / Faculty</option>
                      <option value="Industry Delegate">Industry Delegate</option>
                      <option value="Attendee / Listener">Attendee / Listener</option>
                    </select>
                  }
                  @if (fieldError('category')) {
                    <p class="mt-1 text-xs text-red-700">{{ fieldError('category') }}</p>
                  }
                </div>

                <div>
                  <label for="reg-mode" class="block text-xs font-semibold text-[#18181B]">
                    Attendance Mode *
                  </label>
                  <select
                    id="reg-mode"
                    formControlName="attendanceMode"
                    class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#18181B]"
                  >
                    <option value="In-Person (Shahdol)">In-Person (Shahdol)</option>
                    <option value="Online Presentation">Online Presentation</option>
                  </select>
                </div>

                <div class="sm:col-span-2">
                  <label for="reg-paper-id" class="block text-xs font-semibold text-[#18181B]">
                    Accepted Paper ID (Optional)
                  </label>
                  <input
                    id="reg-paper-id"
                    type="text"
                    formControlName="paperId"
                    placeholder="PTSNSU-PAP-2026-0001"
                    class="mt-1.5 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3.5 py-2.5 font-mono text-sm text-[#18181B]"
                  />
                </div>
              </div>

              <div class="mt-8 border-t border-[#E2DCD2] pt-6">
                <button
                  type="submit"
                  [disabled]="submitting()"
                  class="inline-flex items-center gap-2 bg-[#0F3D75] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B2E59] disabled:opacity-60 cursor-pointer"
                >
                  <mat-icon class="!text-[17px]">how_to_reg</mat-icon>
                  <span>{{ submitting() ? 'Submitting...' : 'Submit Registration' }}</span>
                </button>
              </div>
            </form>
          }
        </div>

        <aside class="lg:col-span-4">
          <div class="border border-[#E2DCD2] bg-white p-6">
            <h2 class="font-serif text-2xl font-semibold text-[#18181B]">
              Verify Registration
            </h2>
            <p class="mt-1.5 text-xs leading-relaxed text-[#52525B]">
              Enter your exact Registration Reference ID to check confirmation status.
            </p>
            <form [formGroup]="lookupForm" (ngSubmit)="onLookup()" class="mt-4 space-y-3">
              <div>
                <label for="lookup-reg-id" class="block text-xs font-semibold text-[#18181B]">
                  Reference ID
                </label>
                <input
                  id="lookup-reg-id"
                  type="text"
                  formControlName="refId"
                  placeholder="PTSNSU-REG-2026-0001"
                  class="mt-1 w-full border border-[#E2DCD2] bg-[#FBF9F5] px-3 py-2 font-mono text-xs text-[#18181B]"
                />
              </div>
              <button
                type="submit"
                [disabled]="lookingUp()"
                class="inline-flex w-full items-center justify-center gap-2 border border-[#18181B] px-4 py-2 text-xs font-semibold text-[#18181B] hover:bg-[#18181B] hover:text-white cursor-pointer"
              >
                <mat-icon class="!text-[16px]">search</mat-icon>
                <span>{{ lookingUp() ? 'Checking...' : 'Check Status' }}</span>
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
                  <dt class="text-[#6E6A63]">Attendee</dt>
                  <dd class="mt-0.5 text-[#18181B]">{{ found.fullName }}</dd>
                </div>
              </dl>
            }
          </div>
        </aside>
      </div>
    </section>
  `,
})
export class RegistrationPage implements OnInit {
  protected readonly api = inject(ConferenceApi);
  protected readonly submitting = signal(false);
  protected readonly lookingUp = signal(false);
  protected readonly serverError = signal<string | null>(null);
  protected readonly serverFieldErrors = signal<Record<string, string>>({});
  protected readonly receipt = signal<RegistrationRecord | null>(null);
  protected readonly lookupResult = signal<RegistrationRecord | null>(null);
  protected readonly lookupError = signal<string | null>(null);

  protected readonly form = new FormGroup({
    fullName: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.minLength(2)]}),
    email: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.email]}),
    phone: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.minLength(7)]}),
    country: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.minLength(2)]}),
    affiliation: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.minLength(2)]}),
    category: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    attendanceMode: new FormControl<'In-Person (Shahdol)' | 'Online Presentation'>('In-Person (Shahdol)', {
      nonNullable: true,
    }),
    paperId: new FormControl('', {nonNullable: true}),
  });

  protected readonly lookupForm = new FormGroup({
    refId: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
  });

  ngOnInit(): void {
    void this.api.fetchFees();
  }

  protected formatFee(amount: number | null, currency: 'INR' | 'USD'): string {
    return formatFeeAmount(amount, currency);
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
    if (control.hasError('required')) return 'This field is required.';
    if (control.hasError('email')) return 'Enter a valid email address.';
    return 'Please verify this field.';
  }

  protected async onSubmit(): Promise<void> {
    this.serverError.set(null);
    this.serverFieldErrors.set({});
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.serverError.set('Please complete all required registration fields.');
      return;
    }
    this.submitting.set(true);
    try {
      const value = this.form.getRawValue();
      const record = await this.api.registerAttendee({
        ...value,
        paperId: value.paperId || undefined,
      });
      this.receipt.set(record);
      this.lookupForm.controls.refId.setValue(record.id);
    } catch (err) {
      if (err instanceof HttpErrorResponse && err.error?.errors) {
        this.serverFieldErrors.set(err.error.errors as Record<string, string>);
        this.serverError.set('Please fix the highlighted validation errors.');
      } else {
        this.serverError.set('Unable to submit registration right now.');
      }
    } finally {
      this.submitting.set(false);
    }
  }

  protected resetForm(): void {
    this.receipt.set(null);
    this.form.reset({attendanceMode: 'In-Person (Shahdol)'});
  }

  protected async onLookup(): Promise<void> {
    const refId = this.lookupForm.controls.refId.value.trim();
    this.lookupError.set(null);
    this.lookupResult.set(null);
    if (!refId) {
      this.lookupError.set('Enter a valid Reference ID.');
      return;
    }
    this.lookingUp.set(true);
    try {
      const record = await this.api.lookupRegistration(refId);
      this.lookupResult.set(record);
    } catch {
      this.lookupError.set('No registration found for that Reference ID.');
    } finally {
      this.lookingUp.set(false);
    }
  }
}
