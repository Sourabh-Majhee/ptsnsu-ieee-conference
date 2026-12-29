import {
  Announcement,
  CallForPapersTrack,
  CommitteeMember,
  ConferenceInfo,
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
} from '../app/shared/models';
import {
  UNCONFIGURED_CONFERENCE_INFO,
  VERIFIED_UNIVERSITY_PROFILE,
} from '../app/shared/university-data';
import {generateReferenceId} from '../app/shared/validation';

/**
 * Runtime repository contract.
 * Starts intentionally empty of any dummy/seed conference data.
 * Replace the method implementations or set CONFERENCE_API_BASE_URL in the environment
 * to connect your database (PostgreSQL, MongoDB, MySQL, Firebase, or external REST API).
 */

interface StoredSubmission {
  record: PaperSubmissionRecord;
  email: string;
  abstract: string;
  coAuthors?: string;
  manuscriptUrl?: string;
}

interface StoredRegistration {
  record: RegistrationRecord;
  email: string;
  phone: string;
  country: string;
}

interface StoredInquiry {
  record: InquiryRecord;
  email: string;
  message: string;
}

const submissionsStore = new Map<string, StoredSubmission>();
const registrationsStore = new Map<string, StoredRegistration>();
const inquiriesStore = new Map<string, StoredInquiry>();

let paperSeq = 1;
let regSeq = 1;
let inqSeq = 1;

function getExternalBaseUrl(): string | null {
  const raw = (process.env['CONFERENCE_API_BASE_URL'] || '').trim();
  if (!raw) {
    return null;
  }
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    const hostname = parsed.hostname.toLowerCase();
    // Block cloud metadata endpoint SSRF
    if (hostname === '169.254.169.254' || hostname === 'metadata.google.internal') {
      return null;
    }
    return parsed.origin + parsed.pathname.replace(/\/+$/, '');
  } catch {
    return null;
  }
}

function getProxyHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };
  const token = (process.env['CONFERENCE_API_TOKEN'] || '').trim();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

async function fetchExternalJson<T>(path: string, init?: RequestInit): Promise<T | null> {
  const base = getExternalBaseUrl();
  if (!base) {
    return null;
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(`${base}${path}`, {
      ...init,
      headers: {...getProxyHeaders(), ...(init?.headers ?? {})},
      signal: controller.signal,
    });
    if (!response.ok) {
      return null;
    }
    return (await response.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function getConferenceOverview(): Promise<{
  university: typeof VERIFIED_UNIVERSITY_PROFILE;
  conference: ConferenceInfo;
  dataSource: 'external-proxy' | 'unconnected';
}> {
  const remote = await fetchExternalJson<Partial<ConferenceInfo>>('/conference');
  if (remote && typeof remote === 'object') {
    return {
      university: VERIFIED_UNIVERSITY_PROFILE,
      conference: {...UNCONFIGURED_CONFERENCE_INFO, ...remote},
      dataSource: 'external-proxy',
    };
  }
  return {
    university: VERIFIED_UNIVERSITY_PROFILE,
    conference: UNCONFIGURED_CONFERENCE_INFO,
    dataSource: 'unconnected',
  };
}

export async function getListResource<T>(
  endpointPath: string,
): Promise<{items: T[]; dataSource: 'external-proxy' | 'unconnected'}> {
  const remote = await fetchExternalJson<T[] | {items: T[]}>(endpointPath);
  if (Array.isArray(remote)) {
    return {items: remote, dataSource: 'external-proxy'};
  }
  if (remote && Array.isArray(remote.items)) {
    return {items: remote.items, dataSource: 'external-proxy'};
  }
  return {items: [], dataSource: 'unconnected'};
}

export const getTracks = () => getListResource<CallForPapersTrack>('/tracks');
export const getDates = () => getListResource<ImportantDate>('/dates');
export const getSpeakers = () => getListResource<Speaker>('/speakers');
export const getCommittees = () => getListResource<CommitteeMember>('/committees');
export const getSchedule = () => getListResource<ScheduleSession>('/schedule');
export const getFees = () => getListResource<FeeTier>('/fees');
export const getAnnouncements = () => getListResource<Announcement>('/announcements');
export const getSponsors = () => getListResource<Sponsor>('/sponsors');
export const getDownloads = () => getListResource<DownloadItem>('/downloads');
export const getFaqs = () => getListResource<FaqItem>('/faqs');

export async function createSubmission(payload: SubmissionPayload): Promise<PaperSubmissionRecord> {
  const remote = await fetchExternalJson<PaperSubmissionRecord>('/submissions', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  if (remote && remote.id) {
    return remote;
  }

  const now = new Date();
  const id = generateReferenceId('PAP', paperSeq++, now.getUTCFullYear());
  const record: PaperSubmissionRecord = {
    id,
    title: payload.title,
    correspondingAuthor: payload.correspondingAuthor,
    affiliation: payload.affiliation,
    track: payload.track,
    status: 'Received',
    submittedAt: now.toISOString(),
    keywords: payload.keywords,
  };
  submissionsStore.set(id.toUpperCase(), {
    record,
    email: payload.email,
    abstract: payload.abstract,
    coAuthors: payload.coAuthors,
    manuscriptUrl: payload.manuscriptUrl,
  });
  return record;
}

export async function getSubmissionById(paperId: string): Promise<PaperSubmissionRecord | null> {
  const normalized = paperId.trim().toUpperCase();
  if (!normalized || normalized.length > 64) {
    return null;
  }
  const remote = await fetchExternalJson<PaperSubmissionRecord>(
    `/submissions/${encodeURIComponent(normalized)}`,
  );
  if (remote && remote.id) {
    return remote;
  }
  return submissionsStore.get(normalized)?.record ?? null;
}

export async function createRegistration(payload: RegistrationPayload): Promise<RegistrationRecord> {
  const remote = await fetchExternalJson<RegistrationRecord>('/registrations', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  if (remote && remote.id) {
    return remote;
  }

  const now = new Date();
  const id = generateReferenceId('REG', regSeq++, now.getUTCFullYear());
  const record: RegistrationRecord = {
    id,
    fullName: payload.fullName,
    affiliation: payload.affiliation,
    category: payload.category,
    attendanceMode: payload.attendanceMode,
    paperId: payload.paperId,
    status: 'Pending Verification',
    registeredAt: now.toISOString(),
  };
  registrationsStore.set(id.toUpperCase(), {
    record,
    email: payload.email,
    phone: payload.phone,
    country: payload.country,
  });
  return record;
}

export async function getRegistrationById(refId: string): Promise<RegistrationRecord | null> {
  const normalized = refId.trim().toUpperCase();
  if (!normalized || normalized.length > 64) {
    return null;
  }
  const remote = await fetchExternalJson<RegistrationRecord>(
    `/registrations/${encodeURIComponent(normalized)}`,
  );
  if (remote && remote.id) {
    return remote;
  }
  return registrationsStore.get(normalized)?.record ?? null;
}

export async function createInquiry(payload: InquiryPayload): Promise<InquiryRecord> {
  const remote = await fetchExternalJson<InquiryRecord>('/inquiries', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  if (remote && remote.id) {
    return remote;
  }

  const now = new Date();
  const id = generateReferenceId('INQ', inqSeq++, now.getUTCFullYear());
  const record: InquiryRecord = {
    id,
    name: payload.name,
    subject: payload.subject,
    receivedAt: now.toISOString(),
  };
  inquiriesStore.set(id.toUpperCase(), {
    record,
    email: payload.email,
    message: payload.message,
  });
  return record;
}

export function isExternalApiConfigured(): boolean {
  return getExternalBaseUrl() !== null;
}
