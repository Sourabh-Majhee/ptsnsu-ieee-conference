import {isPlatformBrowser} from '@angular/common';
import {HttpClient} from '@angular/common/http';
import {Injectable, PLATFORM_ID, inject, signal} from '@angular/core';
import {firstValueFrom} from 'rxjs';
import {
  Announcement,
  ApiListResponse,
  CallForPapersTrack,
  CommitteeMember,
  ConferenceInfo,
  ConferenceOverviewResponse,
  DownloadItem,
  FaqItem,
  FeeTier,
  ImportantDate,
  InquiryPayload,
  InquiryRecord,
  PaperSubmissionRecord,
  RegistrationPayload,
  RegistrationRecord,
  ScheduleSession,
  Speaker,
  Sponsor,
  SubmissionPayload,
  UniversityProfile,
} from '../shared/models';
import {
  UNCONFIGURED_CONFERENCE_INFO,
  VERIFIED_UNIVERSITY_PROFILE,
} from '../shared/university-data';

@Injectable({providedIn: 'root'})
export class ConferenceApi {
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);

  readonly university = signal<UniversityProfile>(VERIFIED_UNIVERSITY_PROFILE);
  readonly conference = signal<ConferenceInfo>(UNCONFIGURED_CONFERENCE_INFO);
  readonly tracks = signal<CallForPapersTrack[]>([]);
  readonly dates = signal<ImportantDate[]>([]);
  readonly speakers = signal<Speaker[]>([]);
  readonly committees = signal<CommitteeMember[]>([]);
  readonly schedule = signal<ScheduleSession[]>([]);
  readonly fees = signal<FeeTier[]>([]);
  readonly announcements = signal<Announcement[]>([]);
  readonly sponsors = signal<Sponsor[]>([]);
  readonly downloads = signal<DownloadItem[]>([]);
  readonly faqs = signal<FaqItem[]>([]);

  readonly loadingOverview = signal(false);
  readonly loadingTracks = signal(false);
  readonly loadingDates = signal(false);
  readonly loadingSpeakers = signal(false);
  readonly loadingCommittees = signal(false);
  readonly loadingSchedule = signal(false);
  readonly loadingFees = signal(false);
  readonly loadingAnnouncements = signal(false);
  readonly loadingSponsors = signal(false);
  readonly loadingDownloads = signal(false);
  readonly loadingFaqs = signal(false);

  readonly loadError = signal<string | null>(null);
  private initialized = false;

  async ensureOverviewLoaded(): Promise<void> {
    if (!isPlatformBrowser(this.platformId) || this.initialized) {
      return;
    }
    this.initialized = true;
    await Promise.all([
      this.fetchOverview(),
      this.fetchTracks(),
      this.fetchDates(),
      this.fetchSpeakers(),
      this.fetchAnnouncements(),
      this.fetchSponsors(),
    ]);
  }

  async fetchOverview(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    this.loadingOverview.set(true);
    this.loadError.set(null);
    try {
      const res = await firstValueFrom(this.http.get<ConferenceOverviewResponse>('/api/conference'));
      if (res?.university) this.university.set(res.university);
      if (res?.conference) this.conference.set(res.conference);
    } catch {
      this.loadError.set('Unable to reach the conference API right now.');
    } finally {
      this.loadingOverview.set(false);
    }
  }

  async fetchTracks(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    this.loadingTracks.set(true);
    try {
      const res = await firstValueFrom(this.http.get<ApiListResponse<CallForPapersTrack>>('/api/tracks'));
      this.tracks.set(Array.isArray(res?.items) ? res.items : []);
    } catch {
      this.tracks.set([]);
    } finally {
      this.loadingTracks.set(false);
    }
  }

  async fetchDates(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    this.loadingDates.set(true);
    try {
      const res = await firstValueFrom(this.http.get<ApiListResponse<ImportantDate>>('/api/dates'));
      this.dates.set(Array.isArray(res?.items) ? res.items : []);
    } catch {
      this.dates.set([]);
    } finally {
      this.loadingDates.set(false);
    }
  }

  async fetchSpeakers(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    this.loadingSpeakers.set(true);
    try {
      const res = await firstValueFrom(this.http.get<ApiListResponse<Speaker>>('/api/speakers'));
      this.speakers.set(Array.isArray(res?.items) ? res.items : []);
    } catch {
      this.speakers.set([]);
    } finally {
      this.loadingSpeakers.set(false);
    }
  }

  async fetchCommittees(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    this.loadingCommittees.set(true);
    try {
      const res = await firstValueFrom(this.http.get<ApiListResponse<CommitteeMember>>('/api/committees'));
      this.committees.set(Array.isArray(res?.items) ? res.items : []);
    } catch {
      this.committees.set([]);
    } finally {
      this.loadingCommittees.set(false);
    }
  }

  async fetchSchedule(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    this.loadingSchedule.set(true);
    try {
      const res = await firstValueFrom(this.http.get<ApiListResponse<ScheduleSession>>('/api/schedule'));
      this.schedule.set(Array.isArray(res?.items) ? res.items : []);
    } catch {
      this.schedule.set([]);
    } finally {
      this.loadingSchedule.set(false);
    }
  }

  async fetchFees(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    this.loadingFees.set(true);
    try {
      const res = await firstValueFrom(this.http.get<ApiListResponse<FeeTier>>('/api/fees'));
      this.fees.set(Array.isArray(res?.items) ? res.items : []);
    } catch {
      this.fees.set([]);
    } finally {
      this.loadingFees.set(false);
    }
  }

  async fetchAnnouncements(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    this.loadingAnnouncements.set(true);
    try {
      const res = await firstValueFrom(this.http.get<ApiListResponse<Announcement>>('/api/announcements'));
      this.announcements.set(Array.isArray(res?.items) ? res.items : []);
    } catch {
      this.announcements.set([]);
    } finally {
      this.loadingAnnouncements.set(false);
    }
  }

  async fetchSponsors(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    this.loadingSponsors.set(true);
    try {
      const res = await firstValueFrom(this.http.get<ApiListResponse<Sponsor>>('/api/sponsors'));
      this.sponsors.set(Array.isArray(res?.items) ? res.items : []);
    } catch {
      this.sponsors.set([]);
    } finally {
      this.loadingSponsors.set(false);
    }
  }

  async fetchDownloads(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    this.loadingDownloads.set(true);
    try {
      const res = await firstValueFrom(this.http.get<ApiListResponse<DownloadItem>>('/api/downloads'));
      this.downloads.set(Array.isArray(res?.items) ? res.items : []);
    } catch {
      this.downloads.set([]);
    } finally {
      this.loadingDownloads.set(false);
    }
  }

  async fetchFaqs(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    this.loadingFaqs.set(true);
    try {
      const res = await firstValueFrom(this.http.get<ApiListResponse<FaqItem>>('/api/faqs'));
      this.faqs.set(Array.isArray(res?.items) ? res.items : []);
    } catch {
      this.faqs.set([]);
    } finally {
      this.loadingFaqs.set(false);
    }
  }

  async submitPaper(payload: SubmissionPayload): Promise<PaperSubmissionRecord> {
    return firstValueFrom(this.http.post<PaperSubmissionRecord>('/api/submissions', payload));
  }

  async lookupSubmission(paperId: string): Promise<PaperSubmissionRecord> {
    return firstValueFrom(
      this.http.get<PaperSubmissionRecord>(`/api/submissions/${encodeURIComponent(paperId.trim())}`),
    );
  }

  async registerAttendee(payload: RegistrationPayload): Promise<RegistrationRecord> {
    return firstValueFrom(this.http.post<RegistrationRecord>('/api/registrations', payload));
  }

  async lookupRegistration(refId: string): Promise<RegistrationRecord> {
    return firstValueFrom(
      this.http.get<RegistrationRecord>(`/api/registrations/${encodeURIComponent(refId.trim())}`),
    );
  }

  async sendInquiry(payload: InquiryPayload): Promise<InquiryRecord> {
    return firstValueFrom(this.http.post<InquiryRecord>('/api/inquiries', payload));
  }
}
